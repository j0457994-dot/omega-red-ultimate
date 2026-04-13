// ULTRA PREMIUM Three.js 3D Background with Anime/KPOP Aesthetic
import * as THREE from 'three';

// Initialize Three.js Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
scene.fog = new THREE.FogExp2(0x000000, 0.001);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Create Central Omega Symbol (3D Torus Knot)
const geometry = new THREE.TorusKnotGeometry(3, 0.8, 200, 32, 3, 4);
const material = new THREE.MeshStandardMaterial({
    color: 0x00f3ff,
    emissive: 0x00f3ff,
    emissiveIntensity: 0.5,
    metalness: 0.9,
    roughness: 0.1
});
const omegaKnot = new THREE.Mesh(geometry, material);
scene.add(omegaKnot);

// Create Particle System (KPOP Sparkles)
const particleCount = 3000;
const particlesGeometry = new THREE.BufferGeometry();
const particlesPositions = new Float32Array(particleCount * 3);
const particlesColors = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
    particlesPositions[i * 3] = (Math.random() - 0.5) * 200;
    particlesPositions[i * 3 + 1] = (Math.random() - 0.5) * 100;
    particlesPositions[i * 3 + 2] = (Math.random() - 0.5) * 100 - 50;
    
    // Anime/KPOP colors: neon pink, cyan, purple, gold
    const colors = [[0, 0.95, 1], [1, 0, 1], [0.61, 0, 1], [1, 0.84, 0]];
    const color = colors[Math.floor(Math.random() * colors.length)];
    particlesColors[i * 3] = color[0];
    particlesColors[i * 3 + 1] = color[1];
    particlesColors[i * 3 + 2] = color[2];
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlesPositions, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(particlesColors, 3));

const particlesMaterial = new THREE.PointsMaterial({ size: 0.2, vertexColors: true, transparent: true, opacity: 0.8 });
const particlesSystem = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesSystem);

// Create Neural Network Connections (Lines)
const lineCount = 500;
const linesGeometry = new THREE.BufferGeometry();
const lineVertices = [];

for (let i = 0; i < lineCount; i++) {
    const x1 = (Math.random() - 0.5) * 80;
    const y1 = (Math.random() - 0.5) * 60;
    const z1 = (Math.random() - 0.5) * 60;
    const x2 = (Math.random() - 0.5) * 80;
    const y2 = (Math.random() - 0.5) * 60;
    const z2 = (Math.random() - 0.5) * 60;
    lineVertices.push(x1, y1, z1, x2, y2, z2);
}

linesGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lineVertices), 3));
const linesMaterial = new THREE.LineBasicMaterial({ color: 0x00f3ff, transparent: true, opacity: 0.2 });
const linesSystem = new THREE.LineSegments(linesGeometry, linesMaterial);
scene.add(linesSystem);

// Create Floating Orbs (Anime Energy Balls)
const orbs = [];
const orbColors = [0xff00ff, 0x00f3ff, 0x9d00ff, 0xffd700];

for (let i = 0; i < 20; i++) {
    const orbGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const orbMaterial = new THREE.MeshStandardMaterial({
        color: orbColors[Math.floor(Math.random() * orbColors.length)],
        emissive: 0xff00ff,
        emissiveIntensity: 0.5,
        metalness: 0.8
    });
    const orb = new THREE.Mesh(orbGeometry, orbMaterial);
    orb.userData = {
        speedX: (Math.random() - 0.5) * 0.02,
        speedY: (Math.random() - 0.5) * 0.02,
        speedZ: (Math.random() - 0.5) * 0.02,
        rangeX: (Math.random() - 0.5) * 40,
        rangeY: (Math.random() - 0.5) * 30,
        rangeZ: (Math.random() - 0.5) * 30
    };
    orb.position.x = orb.userData.rangeX;
    orb.position.y = orb.userData.rangeY;
    orb.position.z = orb.userData.rangeZ;
    scene.add(orb);
    orbs.push(orb);
}

// Lights
const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0xff00ff, 1, 50);
pointLight1.position.set(5, 5, 5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x00f3ff, 1, 50);
pointLight2.position.set(-5, -5, 5);
scene.add(pointLight2);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);

// Animation Variables
let time = 0;

// Animation Loop
function animate() {
    requestAnimationFrame(animate);
    time += 0.01;
    
    // Rotate Omega Symbol
    omegaKnot.rotation.x = time * 0.5;
    omegaKnot.rotation.y = time * 0.8;
    omegaKnot.rotation.z = time * 0.3;
    
    // Rotate particles
    particlesSystem.rotation.y = time * 0.05;
    particlesSystem.rotation.x = Math.sin(time * 0.1) * 0.1;
    
    // Animate orbs
    orbs.forEach(orb => {
        orb.position.x += Math.sin(time) * orb.userData.speedX;
        orb.position.y += Math.cos(time) * orb.userData.speedY;
        orb.position.z += Math.sin(time * 0.5) * orb.userData.speedZ;
        
        // Pulsing effect
        const scale = 0.8 + Math.sin(time * 3) * 0.2;
        orb.scale.set(scale, scale, scale);
    });
    
    // Pulse lights
    pointLight1.intensity = 0.8 + Math.sin(time * 2) * 0.3;
    pointLight2.intensity = 0.8 + Math.cos(time * 2.3) * 0.3;
    
    // Camera movement
    camera.position.x = Math.sin(time * 0.1) * 2;
    camera.position.y = Math.cos(time * 0.15) * 1;
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
}

animate();

// Handle Window Resize
window.addEventListener('resize', onWindowResize, false);
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Mouse Interaction
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = (event.clientY / window.innerHeight) * 2 - 1;
    
    // Make particles follow mouse slightly
    particlesSystem.rotation.x = mouseY * 0.5;
    particlesSystem.rotation.y = mouseX * 0.5;
});

// API Integration (same as before)
const API_BASE_URL = window.location.origin.includes('localhost') ? 'http://localhost:8000/api/v1' : window.location.origin + '/api/v1';
let apiKey = localStorage.getItem('apiKey');

document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            apiKey = data.api_key;
            localStorage.setItem('apiKey', apiKey);
            document.getElementById('loginScreen').style.display = 'none';
            document.getElementById('appContent').style.display = 'block';
            document.getElementById('apiKeyDisplay').innerText = `API KEY: ${apiKey.substring(0, 20)}...`;
            loadDashboard();
        } else {
            alert('ACCESS DENIED: Invalid credentials');
        }
    } catch (error) {
        alert('CONNECTION ERROR: Unable to reach mainframe');
    }
});

async function apiRequest(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json', ...options.headers }
    });
    if (response.status === 401) { localStorage.removeItem('apiKey'); location.reload(); }
    return response.json();
}

function copyApiKey() { 
    navigator.clipboard.writeText(apiKey); 
    alert('API KEY COPIED TO CLIPBOARD'); 
}

async function loadDashboard() {
    const content = document.getElementById('pageContent');
    content.innerHTML = `
        <div class="dashboard-grid">
            <div class="stat-card">
                <h3>🎯 ACTIVE CAMPAIGNS</h3>
                <div class="stat-value" id="campaignCount">0</div>
            </div>
            <div class="stat-card">
                <h3>🎯 TARGETS ACQUIRED</h3>
                <div class="stat-value" id="targetCount">0</div>
            </div>
            <div class="stat-card">
                <h3>📈 SUCCESS RATE</h3>
                <div class="stat-value" id="successRate">0%</div>
            </div>
            <div class="stat-card">
                <h3>⚡ SYSTEM STATUS</h3>
                <div class="stat-value">🟢 ONLINE</div>
            </div>
        </div>
    `;
    
    // Fetch real data
    try {
        const targets = await apiRequest('/targets');
        document.getElementById('targetCount').innerText = targets.targets?.length || 0;
        
        const campaigns = await apiRequest('/campaigns');
        document.getElementById('campaignCount').innerText = campaigns.campaigns?.length || 0;
    } catch(e) {
        console.log('API not ready yet');
    }
}

document.getElementById('logoutBtn')?.addEventListener('click', () => { 
    localStorage.removeItem('apiKey'); 
    location.reload(); 
});

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        const page = item.dataset.page;
        if (page === 'dashboard') loadDashboard();
        else if (page === 'targets') loadTargets();
        else if (page === 'campaigns') loadCampaigns();
    });
});

async function loadTargets() {
    const content = document.getElementById('pageContent');
    content.innerHTML = `<div class="dashboard-grid"><div class="stat-card">🎯 Target Management Interface Loading...</div></div>`;
}

async function loadCampaigns() {
    const content = document.getElementById('pageContent');
    content.innerHTML = `<div class="dashboard-grid"><div class="stat-card">⚡ Campaign Control Panel Loading...</div></div>`;
}

if (apiKey) { 
    document.getElementById('loginScreen').style.display = 'none'; 
    document.getElementById('appContent').style.display = 'block'; 
    loadDashboard(); 
}
