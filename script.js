// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initUploadFunctionality();
});

// Animation Functions
function initAnimations() {
    // Hero section animations
    gsap.from('.hero-title', {
        duration: 1.5,
        y: 100,
        opacity: 0,
        ease: 'power3.out'
    });

    gsap.from('.hero-subtitle', {
        duration: 1.5,
        y: 50,
        opacity: 0,
        delay: 0.3,
        ease: 'power3.out'
    });
    
    // Animate hero stats
    gsap.from('.hero-stats', {
        duration: 1.5,
        y: 30,
        opacity: 0,
        delay: 0.5,
        ease: 'power3.out',
        onComplete: animateCounters
    });

    gsap.from('.cta-btn', {
        duration: 1.5,
        y: 30,
        opacity: 0,
        delay: 0.6,
        ease: 'power3.out'
    });

    // Floating orbs animation
    gsap.to('.orb-1', {
        duration: 8,
        x: 50,
        y: -30,
        rotation: 360,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.orb-2', {
        duration: 6,
        x: -40,
        y: 40,
        rotation: -360,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.orb-3', {
        duration: 10,
        x: 30,
        y: -50,
        rotation: 180,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Scroll-triggered animations
    gsap.from('.upload-card', {
        scrollTrigger: {
            trigger: '.upload-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 100,
        opacity: 0,
        ease: 'power3.out'
    });


}

// Upload Functionality
function initUploadFunctionality() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const uploadContent = uploadArea.querySelector('.upload-content');

    // Click to upload
    uploadArea.addEventListener('click', () => {
        if (!imagePreview.style.display || imagePreview.style.display === 'none') {
            fileInput.click();
        }
    });

    // Drag and drop functionality
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    // Analyze button click
    analyzeBtn.addEventListener('click', () => {
        if (!analyzeBtn.disabled) {
            analyzeImage();
        }
    });
}

// Handle file selection
function handleFileSelect(file) {
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImg.src = e.target.result;
            showImagePreview();
        };
        reader.readAsDataURL(file);
    }
}

// Show image preview with animation
function showImagePreview() {
    const uploadContent = document.querySelector('.upload-content');
    const imagePreview = document.getElementById('imagePreview');
    const analyzeBtn = document.getElementById('analyzeBtn');

    // Hide upload content and show preview
    gsap.to(uploadContent, {
        duration: 0.3,
        opacity: 0,
        scale: 0.8,
        onComplete: () => {
            uploadContent.style.display = 'none';
            imagePreview.style.display = 'block';
            
            // Animate preview in
            gsap.fromTo(imagePreview, 
                { opacity: 0, scale: 0.8 },
                { duration: 0.5, opacity: 1, scale: 1, ease: 'back.out(1.7)' }
            );
            
            // Enable analyze button
            analyzeBtn.disabled = false;
            gsap.to(analyzeBtn, {
                duration: 0.3,
                opacity: 1,
                scale: 1.05,
                ease: 'back.out(1.7)'
            });
        }
    });
}

// Remove image
function removeImage() {
    const uploadContent = document.querySelector('.upload-content');
    const imagePreview = document.getElementById('imagePreview');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const fileInput = document.getElementById('fileInput');

    // Animate preview out
    gsap.to(imagePreview, {
        duration: 0.3,
        opacity: 0,
        scale: 0.8,
        onComplete: () => {
            imagePreview.style.display = 'none';
            uploadContent.style.display = 'block';
            
            // Animate upload content back in
            gsap.fromTo(uploadContent,
                { opacity: 0, scale: 0.8 },
                { duration: 0.5, opacity: 1, scale: 1, ease: 'back.out(1.7)' }
            );
            
            // Disable analyze button
            analyzeBtn.disabled = true;
            gsap.to(analyzeBtn, {
                duration: 0.3,
                opacity: 0.5,
                scale: 1
            });
        }
    });

    // Clear file input
    fileInput.value = '';
}

// Analyze image (mock function)
function analyzeImage() {
    const analyzeBtn = document.getElementById('analyzeBtn');
    const btnText = analyzeBtn.querySelector('.btn-text');
    const resultsSection = document.getElementById('results');

    // Button loading animation
    btnText.textContent = 'Analyzing...';
    
    // Add pulse animation to button
    gsap.to(analyzeBtn, {
        duration: 0.5,
        scale: 1.1,
        repeat: 3,
        yoyo: true,
        ease: 'power2.inOut'
    });

    // Simulate analysis delay
    setTimeout(() => {
        btnText.textContent = 'Analysis Complete';
        showResults();
    }, 3000);
}

// Show results with animation
function showResults() {
    const resultsSection = document.getElementById('results');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const resultTitle = document.getElementById('resultTitle');
    const resultDescription = document.getElementById('resultDescription');

    // Show results section
    resultsSection.style.display = 'block';

    // Animate results card in
    gsap.fromTo('.results-card',
        { y: 100, opacity: 0 },
        { duration: 1, y: 0, opacity: 1, ease: 'power3.out' }
    );

    // Animate progress bar
    setTimeout(() => {
        const riskLevel = Math.random() * 30 + 10; // Random risk between 10-40%
        
        gsap.to(progressBar, {
            duration: 2,
            width: `${riskLevel}%`,
            ease: 'power2.out'
        });

        // Animate progress text
        gsap.to({ value: 0 }, {
            duration: 2,
            value: riskLevel,
            ease: 'power2.out',
            onUpdate: function() {
                progressText.textContent = `${Math.round(this.targets()[0].value)}%`;
            }
        });

        // Update result based on risk level
        setTimeout(() => {
            if (riskLevel < 25) {
                resultTitle.textContent = 'Low Risk Detected';
                resultDescription.textContent = 'The analysis shows minimal risk indicators. Continue regular skin monitoring and maintain good skincare habits.';
                document.getElementById('statusIcon').textContent = '✓';
                document.getElementById('statusIcon').style.color = '#00ff88';
            } else {
                resultTitle.textContent = 'Moderate Risk Detected';
                resultDescription.textContent = 'The analysis shows some risk indicators. We recommend consulting with a dermatologist for professional evaluation.';
                document.getElementById('statusIcon').textContent = '⚠';
                document.getElementById('statusIcon').style.color = '#ffaa00';
            }

            // Animate text reveal
            gsap.from([resultTitle, resultDescription], {
                duration: 0.8,
                y: 20,
                opacity: 0,
                stagger: 0.2,
                ease: 'power3.out'
            });
            
            // Animate breakdown bars
            animateBreakdownBars();
        }, 1000);
    }, 500);

    // Scroll to results
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }, 1200);
}

// Smooth scroll to upload section
function scrollToUpload() {
    document.getElementById('upload').scrollIntoView({ behavior: 'smooth' });
}

// Smooth scroll to any section
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Animate breakdown bars in results
function animateBreakdownBars() {
    const breakdownFills = document.querySelectorAll('.breakdown-fill');
    breakdownFills.forEach(fill => {
        const value = fill.getAttribute('data-value');
        gsap.to(fill, {
            duration: 1.5,
            width: `${value}%`,
            delay: 0.5,
            ease: 'power2.out'
        });
    });
}

// Counter animation for hero stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = counter.textContent;
        const isPercentage = target.includes('%');
        const isTime = target.includes('s');
        const isNumber = target.includes('K') || target.includes('M');
        
        let endValue;
        if (isPercentage) {
            endValue = parseFloat(target);
        } else if (isTime) {
            endValue = parseInt(target);
        } else if (target.includes('K')) {
            endValue = parseInt(target) * 1000;
        } else {
            endValue = parseInt(target);
        }
        
        gsap.fromTo({ value: 0 }, {
            duration: 2,
            value: endValue,
            ease: 'power2.out',
            onUpdate: function() {
                let currentValue = Math.round(this.targets()[0].value);
                if (isPercentage) {
                    counter.textContent = currentValue + '%';
                } else if (isTime) {
                    counter.textContent = currentValue + 's';
                } else if (isNumber && currentValue >= 1000) {
                    counter.textContent = Math.round(currentValue / 1000) + 'K+';
                } else {
                    counter.textContent = currentValue;
                }
            }
        });
    });
}



// Sidebar functionality
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Theme toggle functionality
function toggleTheme() {
    const body = document.body;
    const themeBtn = document.querySelector('.theme-btn');
    
    if (body.classList.contains('light')) {
        body.classList.remove('light');
        body.classList.add('dark');
        themeBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark');
        body.classList.add('light');
        themeBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

// Load saved theme
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const themeBtn = document.querySelector('.theme-btn');
    
    if (savedTheme === 'light') {
        document.body.classList.add('light');
        themeBtn.textContent = '🌙';
    } else {
        document.body.classList.add('dark');
        themeBtn.textContent = '☀️';
    }
});

// Enhanced scroll animations for new sections
function initEnhancedAnimations() {
    gsap.from('.feature-card', {
        scrollTrigger: {
            trigger: '.features-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 80,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.disease-card', {
        scrollTrigger: {
            trigger: '.diseases-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 100,
        opacity: 0,
        stagger: 0.15,
        ease: 'power3.out'
    });
}

// Initialize enhanced animations
document.addEventListener('DOMContentLoaded', () => {
    initEnhancedAnimations();
});

// Smooth scroll behavior for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});