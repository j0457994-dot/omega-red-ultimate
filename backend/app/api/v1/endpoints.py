from fastapi import APIRouter, Depends, BackgroundTasks, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.database import get_db
from app.models import schemas
from app.tasks.worker import run_campaign, enrich_target_async
from app.services.osint_service import OSINTService
from app.services.analytics_service import AnalyticsService
from app.core.security import require_api_key, generate_api_key

router = APIRouter()

class LoginRequest(BaseModel):
    username: str
    password: str

class EnrichRequest(BaseModel):
    target_id: int
    deep_scan: bool = False
    include_darkweb: bool = False

class CampaignLaunchRequest(BaseModel):
    test_mode: bool = False

@router.post("/auth/login")
async def login(request: LoginRequest):
    if request.username == "admin" and request.password == "redteam2024":
        api_key = generate_api_key(request.username)
        return {"api_key": api_key, "message": "Login successful"}
    raise HTTPException(status_code=401, detail="Invalid credentials")

@router.post("/targets/enrich")
async def start_enrichment(
    request: EnrichRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    user: dict = Depends(require_api_key)
):
    target = db.query(schemas.Target).filter(schemas.Target.id == request.target_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="Target not found")
    
    enrich_target_async.delay(request.target_id, request.deep_scan, request.include_darkweb)
    
    return {
        "status": "enrichment_started",
        "target_id": request.target_id,
        "estimated_completion": "30-60 seconds"
    }

@router.post("/campaigns/launch/{campaign_id}")
async def launch_campaign(
    campaign_id: int,
    request: Optional[CampaignLaunchRequest] = None,
    db: Session = Depends(get_db),
    user: dict = Depends(require_api_key)
):
    campaign = db.query(schemas.Campaign).filter(schemas.Campaign.id == campaign_id).first()
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
    
    if campaign.status not in ["draft", "paused"]:
        raise HTTPException(status_code=400, detail=f"Cannot launch campaign in {campaign.status} status")
    
    campaign.status = "scheduled"
    campaign.started_at = datetime.utcnow()
    db.commit()
    
    test_mode = request.test_mode if request else False
    task = run_campaign.delay(campaign_id, test_mode=test_mode)
    
    return {
        "status": "campaign_deployed",
        "campaign_id": campaign_id,
        "task_id": task.id
    }

@router.get("/campaigns/{campaign_id}/metrics")
async def get_campaign_metrics(
    campaign_id: int,
    db: Session = Depends(get_db),
    user: dict = Depends(require_api_key)
):
    analytics = AnalyticsService(db)
    metrics = analytics.get_campaign_metrics(campaign_id)
    return {"campaign_id": campaign_id, "metrics": metrics}

@router.get("/targets/{target_id}/intelligence")
async def get_target_intelligence(
    target_id: int,
    db: Session = Depends(get_db),
    user: dict = Depends(require_api_key)
):
    target = db.query(schemas.Target).filter(schemas.Target.id == target_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="Target not found")
    
    osint_service = OSINTService(db)
    intelligence = await osint_service.get_complete_dossier(target)
    return intelligence

@router.get("/targets")
async def list_targets(
    db: Session = Depends(get_db),
    user: dict = Depends(require_api_key)
):
    targets = db.query(schemas.Target).all()
    return {"targets": [{"id": t.id, "company_name": t.company_name, "domain": t.domain} for t in targets]}

@router.post("/targets")
async def create_target(
    target_data: dict,
    db: Session = Depends(get_db),
    user: dict = Depends(require_api_key)
):
    target = schemas.Target(**target_data)
    db.add(target)
    db.commit()
    db.refresh(target)
    return {"id": target.id, "message": "Target created"}

@router.get("/campaigns")
async def list_campaigns(
    db: Session = Depends(get_db),
    user: dict = Depends(require_api_key)
):
    campaigns = db.query(schemas.Campaign).all()
    return {"campaigns": [{"id": c.id, "status": c.status, "target_id": c.target_id} for c in campaigns]}
