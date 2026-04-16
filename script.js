document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Unobserve after animating once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Animate the first section immediately if it's already in view
    setTimeout(() => {
        const firstSec = document.querySelector('.first-section');
        if (firstSec && firstSec.getBoundingClientRect().top < window.innerHeight) {
            firstSec.classList.add('visible');
        }
    }, 100);

    // Wave Animation
    initWaveAnimation();

    // Lightbox Logic
    initLightbox();

    // Draggable Application Grid
    initDraggableGrid();

    // Generate Dynamic Wave Posts for Gallery
    initDynamicWave('dynamic-wave-post', 'radial', 'Design\nIntelligence');
    initDynamicWave('dynamic-wave-post-2', 'alien', 'Cognitive\nSynergy');
    initDynamicWave('dynamic-wave-post-3', 'grid-glitch', 'System\nOrchestrator');
    initDynamicWave('dynamic-wave-post-4', 'shatter', 'Generative\nAI');
    initDynamicWave('dynamic-wave-post-5', 'brain', 'Pedagogy of\nAmbiguity');
    initDynamicWave('dynamic-wave-post-6', 'lava', 'Algorithmic\nLiteracy');
    initDynamicWave('dynamic-wave-post-7', 'terrain-noise', 'Ethical\nDimensions');
    initDynamicWave('dynamic-wave-post-8', 'dunes', 'Digital\nCuration');
    initDynamicWave('dynamic-wave-post-9', 'hypercube', 'Human-Centric\nSkills');
    initDynamicWave('dynamic-wave-post-10', 'matrix', 'Collaborative\nEcosystem');
});

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxVideo = document.getElementById('lightbox-video');
    const closeBtn = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item img, .gallery-item canvas, .app-item video, .app-item img');

    if (!lightbox || !galleryItems) return;

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            lightbox.classList.add('active');
            
            // hide all first
            if(lightboxImg) lightboxImg.style.display = 'none';
            const cvs = document.getElementById('lightbox-canvas');
            if(cvs) cvs.style.display = 'none';
            if(lightboxVideo) {
                lightboxVideo.style.display = 'none';
                lightboxVideo.pause();
                lightboxVideo.removeAttribute('src');
            }

            if (item.tagName === 'IMG') {
                if(lightboxImg) {
                    lightboxImg.src = item.src;
                    lightboxImg.style.display = 'block';
                }
            } else if (item.tagName === 'CANVAS') {
                if (cvs) {
                    cvs.style.display = 'block';
                    cvs.setAttribute('data-target-id', item.id);
                }
            } else if (item.tagName === 'VIDEO') {
                if (lightboxVideo) {
                    lightboxVideo.src = item.src;
                    lightboxVideo.style.display = 'block';
                    lightboxVideo.play().catch(e => console.log('play error', e));
                }
            }
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        const cvs = document.getElementById('lightbox-canvas');
        if (cvs) cvs.removeAttribute('data-target-id');
        if (lightboxVideo) {
            lightboxVideo.pause();
            lightboxVideo.removeAttribute('src');
        }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg && e.target !== document.getElementById('lightbox-canvas') && e.target !== lightboxVideo) {
            closeLightbox();
        }
    });
}

function initWaveAnimation() {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    
    function resize() {
        width = canvas.parentElement.clientWidth;
        height = canvas.parentElement.clientHeight;
        canvas.width = width * window.devicePixelRatio;
        canvas.height = height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    
    window.addEventListener('resize', resize);
    resize();

    let time = 0;
    const size = 60;
    
    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.lineWidth = 1;
        
        time += 0.03;
        
        const points = [];
        const angleX = Math.PI / 2.8; // Camera angle
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        
        for (let z = -size/2; z <= size/2; z++) {
            const row = [];
            for (let x = -size/2; x <= size/2; x++) {
                const dist = Math.sqrt(x*x + z*z);
                
                // creating the ripple effect
                let y = 0;
                let damping = Math.max(0, 1 - dist / (size/2));
                y = Math.sin(dist * 0.8 - time * 2.5) * 4 * damping;
                
                // rotate around X axis for perspective
                const rz = z * cosX - y * sinX;
                const ry = z * sinX + y * cosX;
                
                const scale = 800 / (800 + rz * 20);
                const px = width / 2 + x * 20 * scale;
                const py = height / 2 + ry * 20 * scale + 30;
                
                row.push({px, py});
            }
            points.push(row);
        }
        
        ctx.beginPath();
        // Horizontal lines
        for (let i = 0; i < points.length; i++) {
            for (let j = 0; j < points[i].length - 1; j++) {
                ctx.moveTo(points[i][j].px, points[i][j].py);
                ctx.lineTo(points[i][j+1].px, points[i][j+1].py);
            }
        }
        // Vertical lines
        for (let j = 0; j < points[0].length; j++) {
            for (let i = 0; i < points.length - 1; i++) {
                ctx.moveTo(points[i][j].px, points[i][j].py);
                ctx.lineTo(points[i+1][j].px, points[i+1][j].py);
            }
        }
        ctx.stroke();
        
        requestAnimationFrame(draw);
    }
    draw();
}

function initDynamicWave(canvasId, waveType, textOverlay = 'school of design intelligence') {
    const wavePostCvs = document.getElementById(canvasId);
    if (!wavePostCvs) return;

    const size = 1080;
    wavePostCvs.width = size;
    wavePostCvs.height = size;
    
    let time = 0;
    // For varieties, let's offset initial time so they don't sync too perfectly if they use time
    if (waveType === 'diagonal') time = 10;
    if (waveType === 'interference') time = 20;
    if (waveType === 'spiral') time = 30;

    const gridSize = 44; // Reduced from 60 to vastly improve performance
    const angleX = Math.PI / 2.8;
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);

    function drawFrame(ctx) {
        // Background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);

        // Wave parameters
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.40)'; // Slighly darker than previous 0.25
        ctx.lineWidth = 1.5;

        const points = [];
        for (let z = -gridSize / 2; z <= gridSize / 2; z++) {
            const row = [];
            for (let x = -gridSize / 2; x <= gridSize / 2; x++) {
                
                let y = 0;
                let damping = Math.max(0, 1 - Math.sqrt(x*x + z*z) / (gridSize / 2));
                
                if (waveType === 'radial') {
                    const dist = Math.sqrt(x * x + z * z);
                    y = Math.sin(dist * 0.8 - time * 2.5) * 4 * damping;
                } else if (waveType === 'grid-glitch') {
                    // discrete steps
                    const steppedX = Math.floor(x / 4) * 4;
                    const steppedZ = Math.floor(z / 4) * 4;
                    const dist = Math.sqrt(steppedX*steppedX + steppedZ*steppedZ);
                    y = Math.sin(dist * 0.5 - time * 3) * 5 * damping;
                } else if (waveType === 'hypercube') {
                    let sx = x * 9.0;
                    let sz = z * 9.0;
                    y = Math.max(Math.sin(sx*0.05 - time*3), Math.cos(sz*0.05 + time*3)) * 12 * damping;
                } else if (waveType === 'alien') {
                    let sx = x * 9.0;
                    let sz = z * 9.0;
                    let sDistSq = sx*sx + sz*sz;
                    y = (Math.sin(sDistSq*0.001 - time*0.8) * 12 * damping) + Math.sin(sx*0.1 + time*0.6)*2;
                } else if (waveType === 'brain') {
                    let sx = x * 9.0;
                    let sz = z * 9.0;
                    y = Math.sin(sx*0.05 + Math.sin(sz*0.05 + time*2)) * Math.sin(sz*0.05 + Math.sin(sx*0.05 - time*2)) * 14 * damping;
                } else if (waveType === 'lava') {
                    let sx = x * 9.0;
                    let sz = z * 9.0;
                    y = (Math.sin(sx*0.02 + time*2) + Math.sin(sz*0.03 - time*2) + Math.sin((sx+sz)*0.01 + time*3)) * 6 * damping;
                } else if (waveType === 'terrain-noise') {
                    let sx = x * 9.0;
                    let sz = z * 9.0;
                    y = Math.sin(sx*0.03 + time*2) * Math.cos(sz*0.03 - time*2) * Math.sin((sx+sz)*0.02) * 12 * damping;
                } else if (waveType === 'dunes') {
                    let sx = x * 9.0;
                    let sz = z * 9.0;
                    y = (Math.abs(Math.sin(sx*0.05 + time*2)) + Math.abs(Math.sin(sz*0.05 - time*2))) * 6 * damping;
                } else if (waveType === 'shatter') {
                    let sx = x * 9.0;
                    let sz = z * 9.0;
                    let shX = Math.round(sx*0.1 + time*0.8);
                    let shY = Math.round(sz*0.1 - time*0.8);
                    y = (shX % 2 === shY % 2) ? (12 * damping) : (-2.4 * damping);
                } else if (waveType === 'matrix') {
                    let sx = x * 9.0;
                    let sz = z * 9.0;
                    y = (Math.round(Math.sin(sx*0.05 + time*2)*Math.sin(sz*0.05 + time*2)*3)/3) * 12 * damping;
                } else {
                    // default radial
                    const dist = Math.sqrt(x * x + z * z);
                    y = Math.sin(dist * 0.8 - time * 2.5) * 4 * damping;
                }

                const rz = z * cosX - y * sinX;
                const ry = z * sinX + y * cosX;

                const scale = 1200 / (1200 + rz * 20); 
                const px = size / 2 + x * 35 * scale;
                const py = size / 2 + ry * 35 * scale + 50; 
                row.push({ px, py });
            }
            points.push(row);
        }

        ctx.beginPath();
        for (let i = 0; i < points.length; i++) {
            for (let j = 0; j < points[i].length - 1; j++) {
                ctx.moveTo(points[i][j].px, points[i][j].py);
                ctx.lineTo(points[i][j + 1].px, points[i][j + 1].py);
            }
        }
        for (let j = 0; j < points[0].length; j++) {
            for (let i = 0; i < points.length - 1; i++) {
                ctx.moveTo(points[i][j].px, points[i][j].py);
                ctx.lineTo(points[i + 1][j].px, points[i + 1][j].py);
            }
        }
        ctx.stroke();

        // Overlay text in center
        ctx.fillStyle = '#111111';
        ctx.font = '500 64px "Helvetica Now Display Medium", "Helvetica Neue", Helvetica, Arial, sans-serif'; 
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const lines = textOverlay.split('\n');
        const lineHeight = 76;
        lines.forEach((line, index) => {
            const yOffset = (index - (lines.length - 1) / 2) * lineHeight;
            ctx.fillText(line, size / 2, size / 2 + yOffset);
        });
    }

    let isVisible = false;
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            isVisible = true;
        } else {
            isVisible = false;
        }
    }, { threshold: 0.01 });
    observer.observe(wavePostCvs);

    function animate() {
        const lightboxCvs = document.getElementById('lightbox-canvas');
        const isLightboxActive = lightboxCvs && lightboxCvs.getAttribute('data-target-id') === canvasId;

        // Skip heavy drawing if not visible and modal not active
        if (!isVisible && !isLightboxActive) {
            requestAnimationFrame(animate);
            return;
        }

        // Reduce speed by 30% from 0.04 to 0.028 as requested
        time += 0.028;
        // Draw to gallery thumbnail canvas
        if (isVisible) {
            const ctxThumb = wavePostCvs.getContext('2d');
            drawFrame(ctxThumb);
        }

        // Draw to lightbox canvas if active for THIS canvasId
        if (isLightboxActive) {
            const ctxModal = lightboxCvs.getContext('2d');
            drawFrame(ctxModal);
        }

        requestAnimationFrame(animate);
    }

    animate();
}

// Drag and Drop Grid Sorting
function initDraggableGrid() {
    const grids = document.querySelectorAll('.app-grid');
    if (!grids || grids.length === 0) return;

    grids.forEach(grid => {
        const items = grid.querySelectorAll('.app-item');
        let draggedItem = null;

        items.forEach(item => {
            item.setAttribute('draggable', true);

            // Prevent native media dragging to ensure wrapper handles the drag
            const mediaList = item.querySelectorAll('img, video');
            mediaList.forEach(media => {
                media.setAttribute('draggable', false);
            });

            item.addEventListener('dragstart', (e) => {
                draggedItem = item;
                setTimeout(() => item.classList.add('dragging'), 0);
                e.dataTransfer.effectAllowed = 'move';
            });

            item.addEventListener('dragend', () => {
                draggedItem = null;
                item.classList.remove('dragging');
                grid.querySelectorAll('.app-item').forEach(el => el.classList.remove('drag-over-top', 'drag-over-bottom'));
            });

            item.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                if (draggedItem !== item) {
                    const bounding = item.getBoundingClientRect();
                    const offset = bounding.y + (bounding.height / 2);
                    
                    item.classList.remove('drag-over-top', 'drag-over-bottom');
                    if (e.clientY - offset > 0) {
                        item.classList.add('drag-over-bottom');
                    } else {
                        item.classList.add('drag-over-top');
                    }
                }
            });

            item.addEventListener('dragleave', () => {
                item.classList.remove('drag-over-top', 'drag-over-bottom');
            });

            item.addEventListener('drop', (e) => {
                e.preventDefault();
                item.classList.remove('drag-over-top', 'drag-over-bottom');
                
                if (draggedItem !== item && draggedItem) {
                    const bounding = item.getBoundingClientRect();
                    const offset = bounding.y + (bounding.height / 2);
                    
                    if (e.clientY - offset > 0) {
                        item.after(draggedItem);
                    } else {
                        item.before(draggedItem);
                    }
                }
            });
        });
    });
}
