
        const CLIENT_PROJECTS = [
            {
                id: 1,
                title: "Vertical Growth Reel",
                description: "Clean pacing with fluid pop-up captions designed for maximum mobile retention.",
                category: "shorts",
                categoryName: "Shorts & Reels",
                metric: "1.2M Views",
                duration: "0:45 min",
                videoSrc: "assets/videos/shorts-reel.mp4"
            },
            {
                id: 2,
                title: "Premium Tech Product Ad",
                description: "Perfect frame alignment and beat-synced cuts showcasing fine aesthetic details.",
                category: "ads",
                categoryName: "eCommerce Ad",
                metric: "450K Views",
                duration: "0:30 min",
                videoSrc: "assets/videos/ecommerce-ad.mp4"
            },
            {
                id: 3,
                title: "Cyberpunk Gameplay Cut",
                description: "Frame-perfect action matching and spatial audio tuning matching background tracks.",
                category: "gaming",
                categoryName: "Gaming Edit",
                metric: "780K Views",
                duration: "1:15 min",
                videoSrc: "assets/videos/gaming-edit.mp4"
            },
            {
                id: 4,
                title: "Extreme Speed Montage",
                description: "Smooth speed-ramping and frame stabilization highlighting split-second movements.",
                category: "sports",
                categoryName: "Sports Highlight",
                metric: "2.1M Views",
                duration: "0:50 min",
                videoSrc: "assets/videos/sports-highlight.mp4"
            },
            {
                id: 5,
                title: "Creative Storytelling Edit",
                description: "Organic color grading and balanced ambient audio layering designed for longer documentaries.",
                category: "documentary",
                categoryName: "Documentary Style",
                metric: "320K Views",
                duration: "2:05 min",
                videoSrc: "assets/videos/documentary-style.mp4"
            }
        ];
 
        window.onload = function() {
            renderPortfolioCards(CLIENT_PROJECTS);
            markStaticRevealTargets();
            initScrollReveal();
        };
 
        // Render card content dynamically
        function renderPortfolioCards(dataArray) {
            const grid = document.getElementById('work-grid');
            const emptyNotice = document.getElementById('grid-empty');
 
            // Reset current catalog grid
            grid.innerHTML = '';
 
            if (dataArray.length === 0) {
                emptyNotice.classList.remove('hidden');
                return;
            } else {
                emptyNotice.classList.add('hidden');
            }
 
            dataArray.forEach((project, index) => {
                const card = document.createElement('div');
                // reveal + reveal-delay-N gives the grid a light stagger as it scrolls in
                const delayClass = 'reveal-delay-' + ((index % 5) + 1);
                card.className = `work-card reveal ${delayClass}`;
                card.setAttribute('onclick', `openVideoLightbox(${project.id})`);
 
                // Loops and mutes previews in line with modern browser accessibility rules.
                // Automatically calls fallback function if the network blocks video loading.
                card.innerHTML = `
                    <div class="card-media">
                        <video loop muted autoplay playsinline oncanplay="hideMediaFallback(this)" onerror="handleVideoLoadError(this)">
                            <source src="${project.videoSrc}" type="video/mp4">
                        </video>
                        <div class="offline-fallback" id="fallback-${project.id}">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--primary); margin-bottom: 6px;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                            <span style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Click to Play Stream</span>
                            <div class="fallback-timeline">
                                <div class="timeline-bar"></div>
                                <div class="timeline-bar"></div>
                                <div class="timeline-bar"></div>
                            </div>
                        </div>
                        <span class="card-tag">${project.categoryName}</span>
                        <div class="card-overlay">
                            <div class="play-indicator">▶</div>
                        </div>
                    </div>
                    <div class="card-info">
                        <h3 class="card-title">${project.title}</h3>
                        <p class="card-desc">${project.description}</p>
                        <div class="card-footer">
                            <span class="footer-metric">⚡ ${project.metric}</span>
                            <span>⏱ ${project.duration}</span>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
 
            // Newly injected cards need to be (re)observed by the scroll-reveal watcher
            observeRevealTargets(grid.querySelectorAll('.reveal'));
        }
 
        // Error detection function: if video file block is interrupted, showcase fallback timeline
        function handleVideoLoadError(videoElement) {
            videoElement.style.display = 'none';
        }
 
        // Hide fallback panel once loading of stream is fully confirmed
        function hideMediaFallback(videoElement) {
            const fallback = videoElement.nextElementSibling;
            if (fallback && fallback.classList.contains('offline-fallback')) {
                fallback.style.display = 'none';
            }
        }
 
        // Filter engine
        function applyPortfolioFilter(category) {
            // Remove active style classes from former button choice
            const allButtons = document.querySelectorAll('.filter-btn');
            allButtons.forEach(btn => btn.classList.remove('active'));
 
            // Toggle active state on currently selected button choice
            const clickedBtn = document.getElementById(`f-${category}`);
            if (clickedBtn) {
                clickedBtn.classList.add('active');
            }
 
            // Filter projects array
            const filtered = category === 'all' 
                ? CLIENT_PROJECTS 
                : CLIENT_PROJECTS.filter(item => item.category === category);
 
            // Redraw grid with smooth animation transition triggers
            const grid = document.getElementById('work-grid');
            grid.style.opacity = '0';
            grid.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                renderPortfolioCards(filtered);
                grid.style.opacity = '1';
                grid.style.transform = 'translateY(0)';
            }, 200);
        }
 
        // Open Lightbox stream modal
        function openVideoLightbox(id) {
            const item = CLIENT_PROJECTS.find(p => p.id === id);
            if (!item) return;
 
            const modal = document.getElementById('video-lightbox');
            const video = document.getElementById('lightbox-stream');
 
            document.getElementById('lightbox-title').innerText = item.title;
            document.getElementById('lightbox-desc').innerText = item.description;
 
            // Load new video stream source link
            video.src = item.videoSrc;
            modal.classList.add('active');
 
            // Force play instantly in lightbox 
            video.play().catch(() => {
                console.log("Audio block: user interaction is required.");
            });
        }
 
        // Close Lightbox stream modal
        function closeVideoLightbox(event) {
            const modal = document.getElementById('video-lightbox');
            const video = document.getElementById('lightbox-stream');
 
            video.pause();
            video.src = '';
            modal.classList.remove('active');
        }
 
        // Form submission helper
        function submitIntakeForm(event) {
            event.preventDefault();
 
            const form = document.getElementById('quote-form');
            const success = document.getElementById('form-success');
 
            form.classList.add('hidden');
            success.classList.remove('hidden');
 
            // Automatically reset simulator form layouts
            setTimeout(() => {
                form.reset();
                form.classList.remove('hidden');
                success.classList.add('hidden');
            }, 6000);
        }
 
        // =========================================================
        // SUBTLE SCROLL-REVEAL
        // One shared IntersectionObserver adds `.in-view` the first
        // time an element crosses ~15% into the viewport, which
        // triggers the opacity/translateY transition defined in
        // style.css. Elements only ever animate in once (they don't
        // reset when scrolled back past), which keeps things calm
        // instead of flickering on every scroll direction change.
        // =========================================================
        let revealObserver;
 
        function initScrollReveal() {
            if (!('IntersectionObserver' in window)) {
                // Fallback for very old browsers: just show everything
                document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
                return;
            }
 
            revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -40px 0px'
            });
 
            observeRevealTargets(document.querySelectorAll('.reveal'));
        }
 
        function observeRevealTargets(elements) {
            if (!revealObserver) return;
            elements.forEach(el => revealObserver.observe(el));
        }
 
        // Tags the sections that are present in the HTML from page-load
        // (process steps, section titles, the contact form) with the
        // reveal class + a light stagger, so they animate in the first
        // time the user scrolls to them.
        function markStaticRevealTargets() {
            document.querySelectorAll('.process-step').forEach((el, i) => {
                el.classList.add('reveal', `reveal-delay-${(i % 5) + 1}`);
            });
            document.querySelectorAll('.section-title').forEach(el => {
                el.classList.add('reveal');
            });
            const formWrap = document.querySelector('.form-wrap');
            if (formWrap) formWrap.classList.add('reveal');
        }
 
 
 