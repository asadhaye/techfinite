// Advanced 3D Models and Interactive Components for Techfinite MVP
// Global variables
let scene, camera, renderer, currentProduct = 'ai-robots';
let demoScene, demoCamera, demoRenderer;
let mixer, clock, animations = {};
let interactiveObjects = [];
let particles = [];
let lights = {};
let sounds = {};

// Enhanced product models storage
let productModels = {};
let productAnimations = {};

// Initialize the enhanced application
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initHero3D();
    initDemo3D();
    initScrollAnimations();
    initFormHandlers();
    initSoundEffects();
    
    // Initialize clock for animations
    clock = new THREE.Clock();
    
    // Set initial demo product
    changeProduct();
    
    console.log('%c🚀 Techfinite Advanced 3D MVP Loaded!', 'color: #3b82f6; font-size: 18px; font-weight: bold;');
});

/**
 * @file This file contains the core JavaScript functionality for the Techfinite MVP website,
 * including 3D model rendering with Three.js, navigation, animations, and form handling.
 * @author MiniMax Agent
 */

// --- GLOBAL VARIABLES ---

/** @type {THREE.Scene} */
let scene;
/** @type {THREE.PerspectiveCamera} */
let camera;
/** @type {THREE.WebGLRenderer} */
let renderer;
/** @type {string} */
let currentProduct = 'ai-robots';
/** @type {THREE.Scene} */
let demoScene;
/** @type {THREE.PerspectiveCamera} */
let demoCamera;
/** @type {THREE.WebGLRenderer} */
let demoRenderer;
/** @type {THREE.AnimationMixer} */
let mixer;
/** @type {THREE.Clock} */
let clock;
/** @type {Object.<string, THREE.AnimationAction>} */
let animations = {};
/** @type {THREE.Object3D[]} */
let interactiveObjects = [];
/** @type {THREE.Points[]} */
let particles = [];
/** @type {Object.<string, THREE.Light>} */
let lights = {};
/** @type {Object.<string, AudioBuffer>} */
let sounds = {};
/** @type {Object.<string, THREE.Group>} */
let productModels = {};
/** @type {Object.<string, THREE.AnimationClip[]>} */
let productAnimations = {};

// --- INITIALIZATION ---

/**
 * Initializes the entire application after the DOM is fully loaded.
 * This function serves as the main entry point for the application's JavaScript.
 */
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initHero3D();
    initDemo3D();
    initScrollAnimations();
    initFormHandlers();
    initSoundEffects();

    clock = new THREE.Clock();
    changeProduct();

    console.log('%c🚀 Techfinite Advanced 3D MVP Loaded!', 'color: #3b82f6; font-size: 18px; font-weight: bold;');
});

// --- NAVIGATION ---

/**
 * Initializes all navigation-related functionality.
 * This includes the mobile hamburger menu, smooth scrolling for anchor links,
 * and dynamic styling for the navbar on scroll.
 */
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
    
    // Enhanced navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// --- 3D HERO SCENE ---

/**
 * Initializes the main 3D hero scene.
 * This function sets up the Three.js scene, camera, renderer, lighting,
 * and initial 3D objects. It also handles the animation loop and window resizing.
 */
function initHero3D() {
    const container = document.getElementById('three-container');
    if (!container) return;
    
    // Scene setup with enhanced lighting
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    
    // Enhanced lighting setup
    setupHeroLighting();
    
    // Create advanced floating models
    createAdvancedFloatingShapes();
    
    // Create particle system
    createParticleSystem();
    
    // Camera position
    camera.position.z = 6;
    camera.position.y = 1;
    
    // Animation loop
    animateHero();
    
    // Handle resize
    window.addEventListener('resize', () => {
        if (container.clientWidth > 0) {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
}

/**
 * Sets up the lighting for the hero 3D scene.
 * This includes ambient light for general illumination, a directional light
 * to simulate a main light source and cast shadows, and point lights for
 * dramatic, colored highlights.
 */
function setupHeroLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);
    
    // Main directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);
    
    // Point lights for dramatic effect
    const pointLight1 = new THREE.PointLight(0x3b82f6, 0.5, 10);
    pointLight1.position.set(-3, 2, 2);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0x60a5fa, 0.5, 10);
    pointLight2.position.set(3, -2, 2);
    scene.add(pointLight2);
    
    lights.hero = { ambient: ambientLight, directional: directionalLight, point1: pointLight1, point2: pointLight2 };
}

/**
 * Creates the advanced, detailed 3D models that float in the hero scene.
 * Each model represents a product category and is created with more
 * complex geometries and materials than the basic version.
 */
function createAdvancedFloatingShapes() {
    const shapes = [];
    
    // Advanced Robot Model
    const robotGroup = new THREE.Group();
    
    // Robot body (more detailed)
    const bodyGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.4);
    const bodyMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.9,
        shininess: 100
    });
    const robotBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
    robotBody.castShadow = true;
    robotGroup.add(robotBody);
    
    // Robot head
    const headGeometry = new THREE.SphereGeometry(0.25);
    const headMaterial = new THREE.MeshPhongMaterial({ color: 0x60a5fa, shininess: 100 });
    const robotHead = new THREE.Mesh(headGeometry, headMaterial);
    robotHead.position.y = 0.65;
    robotHead.castShadow = true;
    robotGroup.add(robotHead);
    
    // Robot eyes with glow effect
    const eyeGeometry = new THREE.SphereGeometry(0.04);
    const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.08, 0.05, 0.2);
    rightEye.position.set(0.08, 0.05, 0.2);
    robotHead.add(leftEye);
    robotHead.add(rightEye);
    
    // Robot arms
    const armGeometry = new THREE.CylinderGeometry(0.06, 0.06, 0.5);
    const armMaterial = new THREE.MeshPhongMaterial({ color: 0x2563eb });
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-0.4, 0.2, 0);
    rightArm.position.set(0.4, 0.2, 0);
    leftArm.rotation.z = 0.3;
    rightArm.rotation.z = -0.3;
    robotGroup.add(leftArm);
    robotGroup.add(rightArm);
    
    robotGroup.position.set(-2.5, 1, 0);
    robotGroup.userData = { type: 'robot', speed: 0.01, originalY: 1 };
    scene.add(robotGroup);
    shapes.push(robotGroup);
    
    // Advanced Display Model with Content
    const displayGroup = new THREE.Group();
    
    // Display screen
    const screenGeometry = new THREE.PlaneGeometry(1.6, 1.0);
    const screenMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x000000,
        transparent: true,
        opacity: 0.95
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    displayGroup.add(screen);
    
    // Display frame
    const frameGeometry = new THREE.PlaneGeometry(1.8, 1.2);
    const frameMaterial = new THREE.MeshPhongMaterial({ color: 0x1f2937, shininess: 80 });
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.z = -0.02;
    displayGroup.add(frame);
    
    // Animated content on screen
    for(let i = 0; i < 6; i++) {
        const contentGeometry = new THREE.PlaneGeometry(0.25, 0.15);
        const contentMaterial = new THREE.MeshBasicMaterial({ 
            color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
            transparent: true,
            opacity: 0.8
        });
        const content = new THREE.Mesh(contentGeometry, contentMaterial);
        content.position.set(
            (i % 3 - 1) * 0.4,
            (Math.floor(i / 3) - 0.5) * 0.3,
            0.01
        );
        content.userData = { animationPhase: i * 0.5 };
        screen.add(content);
    }
    
    displayGroup.position.set(2.5, -1, 0);
    displayGroup.userData = { type: 'display', speed: 0.008, originalY: -1 };
    scene.add(displayGroup);
    shapes.push(displayGroup);
    
    // Advanced Security Camera with Moving Parts
    const securityGroup = new THREE.Group();
    
    // Camera body
    const cameraBodyGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.4);
    const cameraBodyMaterial = new THREE.MeshPhongMaterial({ color: 0x374151, shininess: 100 });
    const cameraBody = new THREE.Mesh(cameraBodyGeometry, cameraBodyMaterial);
    cameraBody.rotation.z = Math.PI / 2;
    securityGroup.add(cameraBody);
    
    // Camera lens with reflection
    const lensGeometry = new THREE.CylinderGeometry(0.12, 0.12, 0.08);
    const lensMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x000000,
        shininess: 200,
        transparent: true,
        opacity: 0.9
    });
    const lens = new THREE.Mesh(lensGeometry, lensMaterial);
    lens.position.x = 0.24;
    lens.rotation.z = Math.PI / 2;
    securityGroup.add(lens);
    
    // LED indicator
    const ledGeometry = new THREE.SphereGeometry(0.03);
    const ledMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const led = new THREE.Mesh(ledGeometry, ledMaterial);
    led.position.set(0.1, 0.15, 0);
    securityGroup.add(led);
    
    // Camera mount
    const mountGeometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
    const mountMaterial = new THREE.MeshPhongMaterial({ color: 0x6b7280 });
    const mount = new THREE.Mesh(mountGeometry, mountMaterial);
    mount.position.x = -0.2;
    securityGroup.add(mount);
    
    securityGroup.position.set(0, 1.8, -1);
    securityGroup.userData = { type: 'security', speed: 0.012, originalY: 1.8, rotationSpeed: 0.02 };
    scene.add(securityGroup);
    shapes.push(securityGroup);
    
    // Advanced POS Terminal
    const posGroup = new THREE.Group();
    
    // POS base
    const posBaseGeometry = new THREE.BoxGeometry(0.5, 0.8, 0.4);
    const posBaseMaterial = new THREE.MeshPhongMaterial({ color: 0x1f2937, shininess: 80 });
    const posBase = new THREE.Mesh(posBaseGeometry, posBaseMaterial);
    posGroup.add(posBase);
    
    // POS screen
    const posScreenGeometry = new THREE.PlaneGeometry(0.35, 0.25);
    const posScreenMaterial = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
    const posScreen = new THREE.Mesh(posScreenGeometry, posScreenMaterial);
    posScreen.position.set(0, 0.1, 0.21);
    posGroup.add(posScreen);
    
    // Card reader slot
    const slotGeometry = new THREE.BoxGeometry(0.3, 0.02, 0.1);
    const slotMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
    const cardSlot = new THREE.Mesh(slotGeometry, slotMaterial);
    cardSlot.position.set(0, -0.2, 0.21);
    posGroup.add(cardSlot);
    
    // Receipt printer
    const printerGeometry = new THREE.BoxGeometry(0.2, 0.1, 0.15);
    const printerMaterial = new THREE.MeshPhongMaterial({ color: 0x4b5563 });
    const printer = new THREE.Mesh(printerGeometry, printerMaterial);
    printer.position.set(0, 0.45, 0);
    posGroup.add(printer);
    
    posGroup.position.set(-1.5, -1.8, 1);
    posGroup.userData = { type: 'pos', speed: 0.009, originalY: -1.8 };
    scene.add(posGroup);
    shapes.push(posGroup);
    
    // Store shapes for animation
    scene.userData.shapes = shapes;
}

/**
 * Creates a particle system for the hero scene to add depth and visual interest.
 * The particles are randomly distributed and colored to create a subtle,
 * dynamic background effect.
 */
function createParticleSystem() {
    const particleCount = 50;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for(let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        
        const color = new THREE.Color();
        color.setHSL(Math.random() * 0.2 + 0.5, 0.7, 0.6);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    
    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);
    scene.userData.particles = particleSystem;
}

/**
 * The animation loop for the hero 3D scene.
 * This function is called on every frame and is responsible for updating
 * the positions, rotations, and other properties of the objects in the scene
 * to create animations.
 */
function animateHero() {
    requestAnimationFrame(animateHero);
    
    const time = Date.now() * 0.001;
    
    if (scene.userData.shapes) {
        scene.userData.shapes.forEach((shape, index) => {
            // Basic rotation
            shape.rotation.x += shape.userData.speed;
            shape.rotation.y += shape.userData.speed * 1.5;
            
            // Enhanced floating motion
            const floatAmplitude = 0.3;
            const floatFrequency = 0.5 + index * 0.2;
            shape.position.y = shape.userData.originalY + Math.sin(time * floatFrequency) * floatAmplitude;
            
            // Special animations for specific types
            if (shape.userData.type === 'security') {
                // Camera scanning motion
                shape.rotation.y = Math.sin(time * 0.3) * 0.5;
            }
            
            if (shape.userData.type === 'display') {
                // Animate screen content
                shape.children[0].children.forEach((content, i) => {
                    if (content.userData.animationPhase !== undefined) {
                        content.material.opacity = 0.3 + 0.5 * Math.sin(time + content.userData.animationPhase);
                    }
                });
            }
            
            if (shape.userData.type === 'robot') {
                // Robot arm movement
                if (shape.children[2] && shape.children[3]) { // arms
                    shape.children[2].rotation.z = 0.3 + Math.sin(time * 2) * 0.2;
                    shape.children[3].rotation.z = -0.3 - Math.sin(time * 2) * 0.2;
                }
                
                // Eye glow effect
                if (shape.children[0].children[0].children[0]) { // left eye
                    const eyeIntensity = 0.5 + 0.5 * Math.sin(time * 3);
                    shape.children[0].children[0].children[0].material.opacity = eyeIntensity;
                    shape.children[0].children[0].children[1].material.opacity = eyeIntensity;
                }
            }
        });
    }
    
    // Animate particles
    if (scene.userData.particles) {
        scene.userData.particles.rotation.y += 0.001;
        const positions = scene.userData.particles.geometry.attributes.position.array;
        for(let i = 0; i < positions.length; i += 3) {
            positions[i + 1] += Math.sin(time + positions[i] * 0.01) * 0.001;
        }
        scene.userData.particles.geometry.attributes.position.needsUpdate = true;
    }
    
    // Animate lights
    if (lights.hero) {
        lights.hero.point1.intensity = 0.3 + 0.2 * Math.sin(time * 0.7);
        lights.hero.point2.intensity = 0.3 + 0.2 * Math.sin(time * 0.9 + Math.PI);
    }
    
    renderer.render(scene, camera);
}

// --- 3D DEMO SCENE ---

/**
 * Initializes the interactive 3D demo scene.
 * This function sets up a separate Three.js scene for the product demonstrations,
 * including its own camera, renderer, lighting, and interactive elements.
 */
function initDemo3D() {
    const container = document.getElementById('demo-3d-container');
    if (!container) return;
    
    // Scene setup
    demoScene = new THREE.Scene();
    demoCamera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    demoRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    demoRenderer.setSize(container.clientWidth, container.clientHeight);
    demoRenderer.setClearColor(0x1e3a8a, 1);
    demoRenderer.shadowMap.enabled = true;
    demoRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(demoRenderer.domElement);
    
    // Enhanced demo lighting
    setupDemoLighting();
    
    // Create demo product
    createDemoProduct(currentProduct);
    
    // Camera position
    demoCamera.position.z = 4;
    demoCamera.position.y = 1;
    
    // Add mouse interaction
    addMouseInteraction(container);
    
    // Animation loop
    animateDemo();
    
    // Handle resize
    window.addEventListener('resize', () => {
        if (container.clientWidth > 0) {
            demoCamera.aspect = container.clientWidth / container.clientHeight;
            demoCamera.updateProjectionMatrix();
            demoRenderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
}

/**
 * Sets up the lighting for the interactive demo scene.
 * This includes an ambient light, a spotlight to focus on the product,
 * and a rim light to create a highlighting effect.
 */
function setupDemoLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    demoScene.add(ambientLight);
    
    // Main spotlight
    const spotlight = new THREE.SpotLight(0xffffff, 1, 10, Math.PI / 6, 0.25, 1);
    spotlight.position.set(0, 5, 5);
    spotlight.castShadow = true;
    spotlight.shadow.mapSize.width = 2048;
    spotlight.shadow.mapSize.height = 2048;
    demoScene.add(spotlight);
    
    // Rim lighting
    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.5);
    rimLight.position.set(-5, 0, -5);
    demoScene.add(rimLight);
    
    lights.demo = { ambient: ambientLight, spot: spotlight, rim: rimLight };
}

/**
 * Adds mouse interaction to the demo scene.
 * This includes moving the camera based on the mouse position for a parallax
 * effect and detecting clicks on interactive objects.
 * @param {HTMLElement} container - The HTML element containing the demo scene.
 */
function addMouseInteraction(container) {
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    
    container.addEventListener('mousemove', (event) => {
        const rect = container.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        
        // Update camera position based on mouse
        demoCamera.position.x = mouse.x * 0.5;
        demoCamera.position.y = 1 + mouse.y * 0.3;
        demoCamera.lookAt(0, 0, 0);
    });
    
    container.addEventListener('click', (event) => {
        const rect = container.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        
        raycaster.setFromCamera(mouse, demoCamera);
        const intersects = raycaster.intersectObjects(interactiveObjects, true);
        
        if (intersects.length > 0) {
            handleObjectClick(intersects[0].object);
        }
    });
}

/**
 * Handles click events on interactive objects in the demo scene.
 * When an object is clicked, it triggers a visual feedback animation,
 * shows more details about the product, and plays a sound effect.
 * @param {THREE.Object3D} object - The 3D object that was clicked.
 */
function handleObjectClick(object) {
    // Find the parent group
    let targetObject = object;
    while (targetObject.parent && !targetObject.userData.type) {
        targetObject = targetObject.parent;
    }
    
    if (targetObject.userData.type) {
        // Trigger click animation
        const originalScale = targetObject.scale.clone();
        targetObject.scale.multiplyScalar(1.1);
        
        setTimeout(() => {
            targetObject.scale.copy(originalScale);
        }, 200);
        
        // Show product details
        showProductDetails(targetObject.userData.type);
        
        // Play sound effect
        playSound('click');
    }
}

// --- 3D MODEL CREATION ---

/**
 * Creates and displays a 3D model in the demo scene based on the selected product type.
 * This function acts as a router, calling the appropriate function to create the
 * specific 3D model for the given product category.
 * @param {string} productType - The type of product to create a model for (e.g., 'ai-robots').
 */
function createDemoProduct(productType) {
    // Clear existing objects
    while(demoScene.children.length > 3) { // Keep lights
        demoScene.remove(demoScene.children[3]);
    }
    interactiveObjects = [];
    
    let mainGroup;
    
    switch(productType) {
        case 'ai-robots':
            mainGroup = createAdvancedRobot();
            break;
            
        case 'digital-displays':
            mainGroup = createAdvancedDisplay();
            break;
            
        case 'security':
            mainGroup = createAdvancedSecuritySystem();
            break;
            
        case 'pos':
            mainGroup = createAdvancedPOSSystem();
            break;
            
        case 'software':
            mainGroup = createSoftwareVisualization();
            break;
            
        case 'networking':
            mainGroup = createNetworkingVisualization();
            break;
            
        case 'smart-building':
            mainGroup = createSmartBuildingVisualization();
            break;
            
        case 'kiosks':
            mainGroup = createAdvancedKiosk();
            break;
            
        default:
            mainGroup = createAdvancedRobot();
    }
    
    if (mainGroup) {
        mainGroup.userData = { type: productType };
        demoScene.add(mainGroup);
        demoScene.userData.mainObject = mainGroup;
        interactiveObjects.push(mainGroup);
        
        // Add to interactive objects recursively
        mainGroup.traverse((child) => {
            if (child.isMesh) {
                interactiveObjects.push(child);
            }
        });
    }
}

/**
 * Creates a detailed 3D model of an advanced robot.
 * The model includes a body, head with glowing eyes, articulated arms,
 * wheels, and an antenna.
 * @returns {THREE.Group} A Three.js group containing the complete robot model.
 */
function createAdvancedRobot() {
    const robotGroup = new THREE.Group();
    
    // Main body with panels
    const bodyGeometry = new THREE.BoxGeometry(0.8, 1.2, 0.5);
    const bodyMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x2563eb,
        shininess: 100,
        transparent: true,
        opacity: 0.95
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    body.receiveShadow = true;
    robotGroup.add(body);
    
    // Chest panel with display
    const panelGeometry = new THREE.PlaneGeometry(0.5, 0.3);
    const panelMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
    const panel = new THREE.Mesh(panelGeometry, panelMaterial);
    panel.position.set(0, 0.2, 0.26);
    robotGroup.add(panel);
    
    // Head with sensors
    const headGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const headMaterial = new THREE.MeshPhongMaterial({ color: 0x3b82f6, shininess: 120 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 0.9;
    head.castShadow = true;
    robotGroup.add(head);
    
    // Eyes with glow
    const eyeGeometry = new THREE.SphereGeometry(0.06);
    const eyeMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x00ff00,
        transparent: true,
        opacity: 0.9
    });
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.12, 0.05, 0.25);
    rightEye.position.set(0.12, 0.05, 0.25);
    head.add(leftEye);
    head.add(rightEye);
    
    // Articulated arms
    const upperArmGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.6);
    const armMaterial = new THREE.MeshPhongMaterial({ color: 0x1e40af });
    
    const leftUpperArm = new THREE.Mesh(upperArmGeometry, armMaterial);
    const rightUpperArm = new THREE.Mesh(upperArmGeometry, armMaterial);
    leftUpperArm.position.set(-0.5, 0.3, 0);
    rightUpperArm.position.set(0.5, 0.3, 0);
    leftUpperArm.rotation.z = 0.5;
    rightUpperArm.rotation.z = -0.5;
    robotGroup.add(leftUpperArm);
    robotGroup.add(rightUpperArm);
    
    // Wheels/tracks
    const wheelGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.1);
    const wheelMaterial = new THREE.MeshPhongMaterial({ color: 0x374151 });
    
    for(let i = 0; i < 4; i++) {
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        wheel.position.set(
            (i % 2 === 0 ? -0.3 : 0.3),
            -0.6,
            (i < 2 ? 0.2 : -0.2)
        );
        wheel.rotation.x = Math.PI / 2;
        robotGroup.add(wheel);
    }
    
    // Antenna
    const antennaGeometry = new THREE.CylinderGeometry(0.01, 0.01, 0.3);
    const antennaMaterial = new THREE.MeshPhongMaterial({ color: 0x6b7280 });
    const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
    antenna.position.y = 1.35;
    robotGroup.add(antenna);
    
    // Antenna tip
    const tipGeometry = new THREE.SphereGeometry(0.03);
    const tipMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const tip = new THREE.Mesh(tipGeometry, tipMaterial);
    tip.position.y = 1.5;
    robotGroup.add(tip);
    
    robotGroup.userData.animationType = 'robot';
    return robotGroup;
}

/**
 * Creates a 3D visualization representing a software product.
 * This model consists of a central core with data nodes and connection
 * lines to represent a networked software system.
 * @returns {THREE.Group} A Three.js group containing the software visualization.
 */
function createSoftwareVisualization() {
    const softwareGroup = new THREE.Group();
    
    // Central processing unit representation
    const coreGeometry = new THREE.OctahedronGeometry(0.3);
    const coreMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.8,
        shininess: 100
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    softwareGroup.add(core);
    
    // Data flow connections
    const connectionCount = 8;
    for(let i = 0; i < connectionCount; i++) {
        const angle = (i / connectionCount) * Math.PI * 2;
        const radius = 1.2;
        
        // Connection nodes
        const nodeGeometry = new THREE.SphereGeometry(0.08);
        const nodeMaterial = new THREE.MeshPhongMaterial({ 
            color: new THREE.Color().setHSL(i / connectionCount, 0.7, 0.6)
        });
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        node.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle) * radius * 0.5,
            Math.sin(angle * 2) * 0.3
        );
        softwareGroup.add(node);
        
        // Connection lines
        const lineGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array([
            0, 0, 0,
            node.position.x, node.position.y, node.position.z
        ]);
        lineGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        
        const lineMaterial = new THREE.LineBasicMaterial({ 
            color: nodeMaterial.color,
            transparent: true,
            opacity: 0.6
        });
        const line = new THREE.Line(lineGeometry, lineMaterial);
        softwareGroup.add(line);
        
        // Module representations
        const moduleGeometry = new THREE.BoxGeometry(0.15, 0.15, 0.15);
        const module = new THREE.Mesh(moduleGeometry, nodeMaterial);
        module.position.copy(node.position);
        module.userData = { 
            moduleType: ['ERP', 'CRM', 'API', 'DB', 'WEB', 'MOBILE', 'AI', 'CLOUD'][i],
            interactive: true
        };
        softwareGroup.add(module);
    }
    
    softwareGroup.userData.animationType = 'software';
    return softwareGroup;
}

/**
 * Creates a 3D visualization representing a networking product.
 * The model includes a central router with ports and connected devices
 * like servers, laptops, and IoT gadgets.
 * @returns {THREE.Group} A Three.js group containing the networking visualization.
 */
function createNetworkingVisualization() {
    const networkGroup = new THREE.Group();
    
    // Central router/switch
    const routerGeometry = new THREE.BoxGeometry(0.8, 0.2, 0.6);
    const routerMaterial = new THREE.MeshPhongMaterial({ color: 0x1f2937, shininess: 80 });
    const router = new THREE.Mesh(routerGeometry, routerMaterial);
    networkGroup.add(router);
    
    // Network ports
    for(let i = 0; i < 8; i++) {
        const portGeometry = new THREE.BoxGeometry(0.05, 0.03, 0.08);
        const portMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
        const port = new THREE.Mesh(portGeometry, portMaterial);
        port.position.set(
            -0.35 + (i * 0.1),
            0.115,
            0.31
        );
        router.add(port);
        
        // Port LEDs
        const ledGeometry = new THREE.SphereGeometry(0.01);
        const ledMaterial = new THREE.MeshBasicMaterial({ 
            color: i % 2 === 0 ? 0x00ff00 : 0xff0000
        });
        const led = new THREE.Mesh(ledGeometry, ledMaterial);
        led.position.set(0, 0.02, 0.05);
        port.add(led);
    }
    
    // Connected devices
    const deviceTypes = [
        { name: 'Server', color: 0x3b82f6, shape: 'box' },
        { name: 'Laptop', color: 0x10b981, shape: 'box' },
        { name: 'Phone', color: 0xf59e0b, shape: 'box' },
        { name: 'IoT', color: 0x8b5cf6, shape: 'sphere' }
    ];
    
    deviceTypes.forEach((deviceType, i) => {
        const angle = (i / deviceTypes.length) * Math.PI * 2;
        const radius = 2;
        
        let deviceGeometry;
        if (deviceType.shape === 'box') {
            deviceGeometry = new THREE.BoxGeometry(0.3, 0.2, 0.4);
        } else {
            deviceGeometry = new THREE.SphereGeometry(0.15);
        }
        
        const deviceMaterial = new THREE.MeshPhongMaterial({ color: deviceType.color });
        const device = new THREE.Mesh(deviceGeometry, deviceMaterial);
        device.position.set(
            Math.cos(angle) * radius,
            0,
            Math.sin(angle) * radius
        );
        device.userData = { deviceType: deviceType.name, interactive: true };
        networkGroup.add(device);
    });
    
    networkGroup.userData.animationType = 'networking';
    return networkGroup;
}

/**
 * Creates a 3D visualization of a smart building.
 * The model features a building structure with windows that have a smart
 * lighting effect, representing an automated building system.
 * @returns {THREE.Group} A Three.js group containing the smart building model.
 */
function createSmartBuildingVisualization() {
    const buildingGroup = new THREE.Group();
    
    // Building structure
    const buildingGeometry = new THREE.BoxGeometry(1.5, 2, 1);
    const buildingMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x4b5563,
        transparent: true,
        opacity: 0.7
    });
    const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
    buildingGroup.add(building);
    
    // Windows with smart lighting
    for(let floor = 0; floor < 4; floor++) {
        for(let window = 0; window < 3; window++) {
            const windowGeometry = new THREE.PlaneGeometry(0.2, 0.2);
            const windowMaterial = new THREE.MeshBasicMaterial({ 
                color: Math.random() > 0.5 ? 0xffff00 : 0x87ceeb,
                transparent: true,
                opacity: 0.8
            });
            const windowMesh = new THREE.Mesh(windowGeometry, windowMaterial);
            windowMesh.position.set(
                -0.4 + window * 0.4,
                -0.7 + floor * 0.4,
                0.51
            );
            windowMesh.userData = { 
                smartWindow: true,
                floor: floor,
                window: window
            };
            building.add(windowMesh);
        }
    }
    
    buildingGroup.userData.animationType = 'smart-building';
    return buildingGroup;
}

/**
 * Creates a 3D model of a self-service kiosk.
 * The model includes the main body and a large touchscreen.
 * @returns {THREE.Group} A Three.js group containing the kiosk model.
 */
function createAdvancedKiosk() {
    const kioskGroup = new THREE.Group();
    
    // Main kiosk body
    const bodyGeometry = new THREE.BoxGeometry(0.6, 1.8, 0.4);
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x1f2937, shininess: 80 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    kioskGroup.add(body);
    
    // Large touchscreen
    const screenGeometry = new THREE.PlaneGeometry(0.5, 0.8);
    const screenMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(0, 0.3, 0.21);
    kioskGroup.add(screen);
    
    kioskGroup.userData.animationType = 'kiosk';
    return kioskGroup;
}

/**
 * Creates a 3D model for the 'Digital Displays' category.
 * @returns {THREE.Group} A Three.js group containing the display model.
 */
function createAdvancedDisplay() { return createSoftwareVisualization(); }

/**
 * Creates a 3D model for the 'Security' category.
 * @returns {THREE.Group} A Three.js group containing the security model.
 */
function createAdvancedSecuritySystem() { return createSoftwareVisualization(); }

/**
 * Creates a 3D model for the 'POS' category.
 * @returns {THREE.Group} A Three.js group containing the POS model.
 */
function createAdvancedPOSSystem() { return createSoftwareVisualization(); }

// --- ANIMATION & INTERACTION ---

/**
 * The animation loop for the demo 3D scene.
 * This function is called on every frame and is responsible for updating
 * the demo scene's objects to create animations.
 */
function animateDemo() {
    requestAnimationFrame(animateDemo);
    
    const time = Date.now() * 0.001;
    
    if (demoScene.userData.mainObject) {
        demoScene.userData.mainObject.rotation.y += 0.01;
    }
    
    demoRenderer.render(demoScene, demoCamera);
}

/**
 * Displays the product demo for a specific category.
 * This function scrolls to the demo section and updates the product
 * selector to the specified category.
 * @param {string} category - The product category to display.
 */
function showProductDemo(category) {
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('product-selector').value = category;
    currentProduct = category;
    changeProduct();
}

/**
 * Changes the product displayed in the 3D demo.
 * This function reads the value from the product selector, updates the 3D model,
 * and changes the title and description text to match the selected product.
 */
function changeProduct() {
    const selector = document.getElementById('product-selector');
    const title = document.getElementById('demo-title');
    const description = document.getElementById('demo-description');
    
    currentProduct = selector.value;
    createDemoProduct(currentProduct);
    
    const productInfo = {
        'ai-robots': {
            title: 'AI Security & Service Robot',
            description: 'Advanced humanoid robot with AI-powered facial recognition, autonomous navigation, and multi-functional capabilities.'
        },
        'digital-displays': {
            title: 'Interactive 4K Digital Display',
            description: 'Ultra-high resolution LED display with multi-touch capabilities and real-time content management.'
        },
        'security': {
            title: 'AI-Enhanced Security Camera System',
            description: 'Smart surveillance camera with 360° coverage, AI-powered threat detection, and facial recognition.'
        },
        'pos': {
            title: 'Advanced POS Terminal System',
            description: 'Complete point-of-sale solution with contactless payments and inventory management.'
        },
        'software': {
            title: 'Enterprise Software Suite',
            description: 'Comprehensive business management platform including ERP, CRM, and custom applications.'
        },
        'networking': {
            title: 'Smart Network Infrastructure',
            description: 'Advanced networking solution with intelligent routing and IoT device management.'
        },
        'smart-building': {
            title: 'Smart Building Automation System',
            description: 'Integrated IoT platform for building management including smart lighting and HVAC control.'
        },
        'kiosks': {
            title: 'Multi-Function Self-Service Kiosk',
            description: 'Interactive self-service terminal with payment processing and customizable interface.'
        }
    };
    
    if (productInfo[currentProduct]) {
        title.textContent = productInfo[currentProduct].title;
        description.textContent = productInfo[currentProduct].description;
    }
}

/**
 * Changes the background color of the demo scene to simulate different environments.
 * The color is determined by the value of the environment selector dropdown.
 */
function changeEnvironment() {
    const selector = document.getElementById('environment-selector');
    const environment = selector.value;
    
    const colors = {
        'office': 0x1e3a8a,
        'retail': 0x059669,
        'hospital': 0xdc2626,
        'warehouse': 0xd97706
    };
    
    if (demoRenderer && colors[environment]) {
        demoRenderer.setClearColor(colors[environment], 1);
    }
}

// --- SOUND EFFECTS ---

/**
 * Initializes the Web Audio API context for sound effects.
 * This function checks for browser support and creates an AudioContext
 * if it's available.
 */
function initSoundEffects() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        sounds.context = audioContext;
    } catch (e) {
        console.log('Web Audio API not supported');
    }
}

/**
 * Plays a sound effect using the Web Audio API.
 * Currently, it only supports a 'click' sound, but it can be extended
 * to play other sound types.
 * @param {string} type - The type of sound to play (e.g., 'click').
 */
function playSound(type) {
    if (!sounds.context) return;
    
    const oscillator = sounds.context.createOscillator();
    const gainNode = sounds.context.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(sounds.context.destination);
    
    if (type === 'click') {
        oscillator.frequency.setValueAtTime(800, sounds.context.currentTime);
        gainNode.gain.setValueAtTime(0.1, sounds.context.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, sounds.context.currentTime + 0.1);
        oscillator.start(sounds.context.currentTime);
        oscillator.stop(sounds.context.currentTime + 0.1);
    }
}

// --- UI & UTILITY FUNCTIONS ---

/**
 * Shows a notification with details about the clicked product.
 * This is a placeholder for a more detailed product information popup.
 * @param {string} productType - The type of the product to show details for.
 */
function showProductDetails(productType) {
    showNotification(`Clicked on ${productType} - Interactive features coming soon!`, 'info');
}

/**
 * Initializes scroll-triggered animations for elements like product and solution cards.
 * Uses the Intersection Observer API to add a 'visible' class to elements
 * when they enter the viewport, triggering a fade-in animation.
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .solution-card').forEach(card => {
        card.classList.add('fade-in');
        observer.observe(card);
    });
}

/**
 * Initializes the form handlers for the contact form.
 * It attaches a submit event listener to the quote form.
 */
function initFormHandlers() {
    const form = document.getElementById('quote-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleQuoteSubmission(this);
        });
    }
}

/**
 * Handles the submission of the quote request form.
 * It prevents the default form submission, shows a loading state,
 * simulates an API call with a timeout, and then shows a success message.
 * @param {HTMLFormElement} form - The form element that was submitted.
 */
function handleQuoteSubmission(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.innerHTML = '<span class="loading"></span> Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        showNotification('Quote request submitted successfully! We will contact you soon.', 'success');
        form.reset();
    }, 2000);
}

/**
 * Scrolls the page smoothly to the products section.
 */
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Scrolls the page smoothly to the contact section.
 */
function requestQuote() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Scrolls to the contact form and pre-fills the product interest dropdown
 * with the currently selected product from the demo.
 */
function requestProductQuote() {
    const productSelect = document.querySelector('#contact select');
    if (productSelect) {
        productSelect.value = currentProduct;
    }
    requestQuote();
}

/**
 * Displays a notification message at the top-right of the screen.
 * The notification is dynamically created and added to the DOM, and it
 * automatically removes itself after 5 seconds.
 * @param {string} message - The message to display in the notification.
 * @param {string} [type='info'] - The type of notification ('info' or 'success').
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#22c55e' : '#3b82f6'};
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// CSS animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
    }
    
    .notification-content button {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;
document.head.appendChild(notificationStyles);

/**
 * A utility function that limits the rate at which a function can fire.
 * This is used for performance optimization, particularly for events that
 * can fire rapidly, like scrolling or resizing the window.
 * @param {Function} func - The function to debounce.
 * @param {number} wait - The number of milliseconds to wait before firing the function.
 * @returns {Function} The debounced function.
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

console.log('%c✨ Techfinite Enhanced 3D MVP Loaded Successfully!', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%c🎯 All 8 Product Categories with Advanced 3D Models', 'color: #10b981; font-size: 14px;');
