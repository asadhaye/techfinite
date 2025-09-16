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

// Navigation functionality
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
    
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
}

// Initialize Hero 3D Scene
function initHero3D() {
    const container = document.getElementById('three-container');
    if (!container) return;
    
    // Scene setup
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    
    // Create floating geometric shapes representing products
    createFloatingShapes();
    
    // Camera position
    camera.position.z = 5;
    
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

// Create floating shapes for hero section
function createFloatingShapes() {
    const shapes = [];
    
    // Robot (Cube)
    const robotGeometry = new THREE.BoxGeometry(0.8, 0.8, 0.8);
    const robotMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x3b82f6,
        wireframe: true,
        transparent: true,
        opacity: 0.8
    });
    const robot = new THREE.Mesh(robotGeometry, robotMaterial);
    robot.position.set(-2, 1, 0);
    robot.userData = { type: 'robot', speed: 0.01 };
    scene.add(robot);
    shapes.push(robot);
    
    // Display (Plane)
    const displayGeometry = new THREE.PlaneGeometry(1.2, 0.8);
    const displayMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x60a5fa,
        wireframe: true,
        transparent: true,
        opacity: 0.8
    });
    const display = new THREE.Mesh(displayGeometry, displayMaterial);
    display.position.set(2, -1, 0);
    display.userData = { type: 'display', speed: 0.008 };
    scene.add(display);
    shapes.push(display);
    
    // Security (Octahedron)
    const securityGeometry = new THREE.OctahedronGeometry(0.6);
    const securityMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x22c55e,
        wireframe: true,
        transparent: true,
        opacity: 0.8
    });
    const security = new THREE.Mesh(securityGeometry, securityMaterial);
    security.position.set(0, 1.5, -1);
    security.userData = { type: 'security', speed: 0.012 };
    scene.add(security);
    shapes.push(security);
    
    // POS (Cylinder)
    const posGeometry = new THREE.CylinderGeometry(0.4, 0.6, 0.8, 8);
    const posMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xf59e0b,
        wireframe: true,
        transparent: true,
        opacity: 0.8
    });
    const pos = new THREE.Mesh(posGeometry, posMaterial);
    pos.position.set(-1, -1.5, 1);
    pos.userData = { type: 'pos', speed: 0.009 };
    scene.add(pos);
    shapes.push(pos);
    
    // Store shapes for animation
    scene.userData.shapes = shapes;
}

// Animate hero 3D scene
function animateHero() {
    requestAnimationFrame(animateHero);
    
    if (scene.userData.shapes) {
        scene.userData.shapes.forEach((shape, index) => {
            shape.rotation.x += shape.userData.speed;
            shape.rotation.y += shape.userData.speed * 1.5;
            
            // Floating motion
            shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.002;
        });
    }
    
    renderer.render(scene, camera);
}

// Initialize Demo 3D Scene
function initDemo3D() {
    const container = document.getElementById('demo-3d-container');
    if (!container) return;
    
    // Scene setup
    demoScene = new THREE.Scene();
    demoCamera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    demoRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    demoRenderer.setSize(container.clientWidth, container.clientHeight);
    demoRenderer.setClearColor(0x1e3a8a, 1);
    container.appendChild(demoRenderer.domElement);
    
    // Create demo product
    createDemoProduct(currentProduct);
    
    // Camera position
    demoCamera.position.z = 3;
    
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

// Create demo product 3D model
function createDemoProduct(productType) {
    // Clear existing objects
    while(demoScene.children.length > 0) {
        demoScene.remove(demoScene.children[0]);
    }
    
    let geometry, material, mesh;
    
    switch(productType) {
        case 'ai-robots':
            // Robot representation
            geometry = new THREE.BoxGeometry(1, 1.5, 0.5);
            material = new THREE.MeshBasicMaterial({ 
                color: 0x60a5fa,
                transparent: true,
                opacity: 0.9
            });
            mesh = new THREE.Mesh(geometry, material);
            
            // Add robot "head"
            const headGeometry = new THREE.SphereGeometry(0.3);
            const headMaterial = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
            const head = new THREE.Mesh(headGeometry, headMaterial);
            head.position.y = 1;
            mesh.add(head);
            
            // Add robot "eyes"
            const eyeGeometry = new THREE.SphereGeometry(0.05);
            const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
            const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
            const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
            leftEye.position.set(-0.1, 0.1, 0.25);
            rightEye.position.set(0.1, 0.1, 0.25);
            head.add(leftEye);
            head.add(rightEye);
            break;
            
        case 'digital-displays':
            // Display screen
            geometry = new THREE.PlaneGeometry(2, 1.2);
            material = new THREE.MeshBasicMaterial({ 
                color: 0x000000,
                transparent: true,
                opacity: 0.9
            });
            mesh = new THREE.Mesh(geometry, material);
            
            // Add frame
            const frameGeometry = new THREE.PlaneGeometry(2.2, 1.4);
            const frameMaterial = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
            const frame = new THREE.Mesh(frameGeometry, frameMaterial);
            frame.position.z = -0.01;
            mesh.add(frame);
            
            // Add screen content (rectangles)
            for(let i = 0; i < 4; i++) {
                const contentGeometry = new THREE.PlaneGeometry(0.3, 0.2);
                const contentMaterial = new THREE.MeshBasicMaterial({ 
                    color: Math.random() * 0xffffff
                });
                const content = new THREE.Mesh(contentGeometry, contentMaterial);
                content.position.set(
                    (i % 2 - 0.5) * 0.8,
                    (Math.floor(i / 2) - 0.5) * 0.4,
                    0.01
                );
                mesh.add(content);
            }
            break;
            
        case 'security':
            // Security camera
            geometry = new THREE.CylinderGeometry(0.2, 0.3, 0.8);
            material = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
            mesh = new THREE.Mesh(geometry, material);
            mesh.rotation.z = Math.PI / 2;
            
            // Add lens
            const lensGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.1);
            const lensMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            const lens = new THREE.Mesh(lensGeometry, lensMaterial);
            lens.position.x = 0.45;
            lens.rotation.z = Math.PI / 2;
            mesh.add(lens);
            
            // Add mount
            const mountGeometry = new THREE.BoxGeometry(0.3, 0.3, 0.3);
            const mountMaterial = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
            const mount = new THREE.Mesh(mountGeometry, mountMaterial);
            mount.position.x = -0.3;
            mesh.add(mount);
            break;
            
        case 'pos':
            // POS terminal
            geometry = new THREE.BoxGeometry(0.8, 1, 0.6);
            material = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
            mesh = new THREE.Mesh(geometry, material);
            
            // Add screen
            const screenGeometry = new THREE.PlaneGeometry(0.6, 0.4);
            const screenMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
            const screen = new THREE.Mesh(screenGeometry, screenMaterial);
            screen.position.set(0, 0.2, 0.31);
            mesh.add(screen);
            
            // Add keypad
            const keypadGeometry = new THREE.PlaneGeometry(0.4, 0.3);
            const keypadMaterial = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
            const keypad = new THREE.Mesh(keypadGeometry, keypadMaterial);
            keypad.position.set(0, -0.2, 0.31);
            mesh.add(keypad);
            break;
            
        default:
            geometry = new THREE.BoxGeometry(1, 1, 1);
            material = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
            mesh = new THREE.Mesh(geometry, material);
    }
    
    mesh.userData = { type: productType };
    demoScene.add(mesh);
    demoScene.userData.mainObject = mesh;
}

// Animate demo 3D scene
function animateDemo() {
    requestAnimationFrame(animateDemo);
    
    if (demoScene.userData.mainObject) {
        demoScene.userData.mainObject.rotation.y += 0.01;
    }
    
    demoRenderer.render(demoScene, demoCamera);
}

// Product demonstration functions
function showProductDemo(category) {
    // Scroll to demo section
    document.getElementById('demo').scrollIntoView({ 
        behavior: 'smooth' 
    });
    
    // Update product selector
    document.getElementById('product-selector').value = category;
    currentProduct = category;
    
    // Change the demo
    changeProduct();
}

// Change product in demo
function changeProduct() {
    const selector = document.getElementById('product-selector');
    const title = document.getElementById('demo-title');
    const description = document.getElementById('demo-description');
    
    currentProduct = selector.value;
    
    // Update 3D model
    createDemoProduct(currentProduct);
    
    // Update info
    const productInfo = {
        'ai-robots': {
            title: 'AI Security Robot',
            description: 'Advanced AI-powered security robot with facial recognition, autonomous patrol capabilities, and real-time threat detection.'
        },
        'digital-displays': {
            title: 'Interactive Digital Display',
            description: 'High-resolution LED display with touch capabilities, perfect for digital signage, advertisements, and interactive presentations.'
        },
        'security': {
            title: 'Smart Security Camera',
            description: 'AI-enhanced security camera with facial recognition, motion detection, and cloud-based monitoring capabilities.'
        },
        'pos': {
            title: 'Modern POS Terminal',
            description: 'Complete point-of-sale solution with payment processing, inventory management, and customer analytics.'
        }
    };
    
    if (productInfo[currentProduct]) {
        title.textContent = productInfo[currentProduct].title;
        description.textContent = productInfo[currentProduct].description;
    }
}

// Change environment in demo
function changeEnvironment() {
    const selector = document.getElementById('environment-selector');
    const environment = selector.value;
    
    // Change background color based on environment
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

// Scroll animations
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
    
    // Observe all product cards and solution cards
    document.querySelectorAll('.product-card, .solution-card').forEach(card => {
        card.classList.add('fade-in');
        observer.observe(card);
    });
}

// Form handlers
function initFormHandlers() {
    const form = document.getElementById('quote-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleQuoteSubmission(this);
        });
    }
}

// Handle quote form submission
function handleQuoteSubmission(form) {
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.innerHTML = '<span class="loading"></span> Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual endpoint)
    setTimeout(() => {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Show success message
        showNotification('Quote request submitted successfully! We will contact you soon.', 'success');
        
        // Reset form
        form.reset();
    }, 2000);
}

// Utility functions
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function requestQuote() {
    document.getElementById('contact').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function requestProductQuote() {
    // Pre-fill the contact form with current product
    const productSelect = document.querySelector('#contact select');
    if (productSelect) {
        productSelect.value = currentProduct;
    }
    
    requestQuote();
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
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
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for notifications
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

// Performance optimization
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Console welcome message
console.log('%c🚀 Techfinite MVP Loaded Successfully!', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with Three.js, Modern CSS, and Vanilla JavaScript', 'color: #6b7280; font-size: 12px;');