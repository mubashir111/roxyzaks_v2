
document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.mobile-menu-btn'); // Fixed selector
    const navCenter = document.querySelector('.nav-center');

    if (menuToggle && navCenter) {
        menuToggle.addEventListener('click', () => {
            navCenter.classList.toggle('active'); // CSS expects .nav-center.active
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navCenter.contains(e.target)) {
                navCenter.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });

        // Close menu when clicking a link
        const navLinks = navCenter.querySelector('.nav-links');
        if (navLinks) {
            navLinks.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navCenter.classList.remove('active');
                    menuToggle.classList.remove('active');
                });
            });
        }
    }

    // --- Navbar Scroll Effect (Restored) ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Walking Text Animation (Robust Implementation) ---
    // Ensure spans exist or create them
    // --- Walking Text Animation (Robust Implementation) ---
    // Ensure spans exist or create them
    const walkingTexts = document.querySelectorAll('.walking-text');
    walkingTexts.forEach(textElem => {
        if (!textElem.querySelector('span')) {
            const originalHTML = textElem.innerHTML;
            // Split by <br> tags to handle lines separately
            const lines = originalHTML.split(/<br\s*\/?>/i);

            let newHTML = '';
            let globalIndex = 0; // Track index across lines for continuous flow

            lines.forEach((line, index) => {
                // Strip existing tags from line content if any just to be safe for char splitting
                const cleanLine = line.replace(/<[^>]*>/g, '');
                const chars = cleanLine.split('');

                chars.forEach(char => {
                    if (char === ' ') {
                        newHTML += '&nbsp;';
                    } else {
                        // Add delay for wave effect
                        const delay = globalIndex * 0.03;
                        newHTML += `<span class="char-span" style="animation-delay: ${delay}s">${char}</span>`;
                        globalIndex++;
                    }
                });

                // Add <br> back if it's not the last line
                if (index < lines.length - 1) {
                    newHTML += '<br>';
                }
            });

            textElem.innerHTML = newHTML;
        }
    });

    // --- Intersection Observer for Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger walking text if inside this section
                const walkingText = entry.target.querySelector('.walking-text');
                if (walkingText) {
                    walkingText.classList.add('animate');
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up, .hero-content, .about-text, .section-header').forEach(el => {
        observer.observe(el);
    });

    // --- Booking Modal Logic ---
    const modal = document.getElementById('bookingModal');
    // Added .btn-navbar to selector
    const bookBtns = document.querySelectorAll('.btn-book, .btn-peach, .btn-gold, .btn-navbar');
    const closeBtn = document.querySelector('.close-modal');
    const bookingForm = document.getElementById('bookingForm');

    if (modal) {
        bookBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = 'flex'; // Use flex to ensure centering
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        if (bookingForm) {
            bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert("Thank you! Your request has been received. We will contact you shortly.");
                modal.style.display = "none";
            });
        }
    }

    // --- Testimonial Carousel Logic (3-Card Center Focus) ---
    const track = document.querySelector('.testimonials-track');
    if (track && track.children.length > 0) {
        let slides = Array.from(track.children);
        const nextBtn = document.querySelector('.next-btn');
        const prevBtn = document.querySelector('.prev-btn');
        let currentSlide = 0;

        const updateSlide = () => {
            // Recalculate width dynamically for responsiveness
            const slideWidth = slides[0].getBoundingClientRect().width;
            track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
            updateActiveClasses();
        };

        const updateActiveClasses = () => {
            slides.forEach(s => s.classList.remove('active'));

            const isDesktop = window.innerWidth >= 992;
            let centerIndex = currentSlide;

            // On Desktop (3 cards), the logical center is +1 from the left-most visible card
            if (isDesktop) {
                centerIndex = currentSlide + 1;
            }

            // Boundary check and apply class
            if (slides[centerIndex]) {
                slides[centerIndex].classList.add('active');
            }
        };

        // Handle Window Resize properly
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                // Reset to 0 or adjust? adjusting is complex, safe reset
                updateSlide();
            }, 100);
        });

        // Navigation Logic
        const nextSlide = () => {
            const isDesktop = window.innerWidth >= 992;
            // Stop scrolling 2 slots before end so we don't show empty space
            const maxIndex = isDesktop ? slides.length - 3 : slides.length - 1;

            if (currentSlide < maxIndex) {
                currentSlide++;
            } else {
                currentSlide = 0; // Infinite Loop effect: jump to start
            }
            updateSlide();
        };

        const prevSlide = () => {
            const isDesktop = window.innerWidth >= 992;
            const maxIndex = isDesktop ? slides.length - 3 : slides.length - 1;

            if (currentSlide > 0) {
                currentSlide--;
            } else {
                currentSlide = maxIndex; // Jump to end
            }
            updateSlide();
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoplay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoplay();
            });
        }

        // Auto Play
        let slideTimer = setInterval(nextSlide, 4000);

        function resetAutoplay() {
            clearInterval(slideTimer);
            slideTimer = setInterval(nextSlide, 4000);
        }

        // Initialize immediately
        updateSlide();
    }

    // --- Fullscreen Video Modal Logic ---
    const videoFrame = document.querySelector('.video-frame');
    const videoModal = document.getElementById('videoContainer');
    const fullScreenVideo = document.getElementById('fullScreenVideo');
    const closeVideoBtn = document.querySelector('.close-video');

    if (videoFrame && videoModal && fullScreenVideo) {
        // Open Modal
        videoFrame.addEventListener('click', () => {
            videoModal.style.display = 'flex';
            // Slight delay to allow display:flex to apply before transition
            setTimeout(() => {
                videoModal.classList.add('active');
                fullScreenVideo.play().catch(e => console.log('Autoplay blocked', e));
            }, 10);
        });

        // Close Modal Function
        const closeModal = () => {
            videoModal.classList.remove('active');
            setTimeout(() => {
                videoModal.style.display = 'none';
                fullScreenVideo.pause();
                fullScreenVideo.currentTime = 0; // Reset video
            }, 300); // Match transition duration
        };

        if (closeVideoBtn) {
            closeVideoBtn.addEventListener('click', closeModal);
        }

        // Close on background click
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeModal();
            }
        });

        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && videoModal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // --- Custom Cursor Interaction ---
    const cursor = document.querySelector('.cursor-dot');
    // Updated selectors to match actual HTML content
    const heroTitle = document.querySelector('.hero h1');
    const servicesHeroTitle = document.querySelector('.services-hero h1'); // Added for branch pages
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const hoverTargets = [heroTitle, servicesHeroTitle, heroSubtitle];

    if (cursor) {
        // Track Mouse
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Hover Effect on Hero Texts
        hoverTargets.forEach(target => {
            if (target) {
                target.addEventListener('mouseenter', () => {
                    cursor.classList.add('active');
                    target.style.cursor = 'none'; // Hide default cursor
                });

                target.addEventListener('mouseleave', () => {
                    cursor.classList.remove('active');
                    target.style.cursor = 'auto'; // Restore default cursor
                });
            }
        });

        // Optional: Add hover scale for other interactive elements (links, buttons)
        document.querySelectorAll('a, button, .video-card-3d, .service-card-modern, .btn').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
    }

    // --- Gallery View More Logic (Limit to 3) ---
    const galleryGrids = document.querySelectorAll('.branch-gallery-grid');
    galleryGrids.forEach(grid => {
        const items = grid.querySelectorAll('.gallery-item');
        const limit = 3;

        if (items.length > limit) {
            // Hide items beyond limit
            for (let i = limit; i < items.length; i++) {
                items[i].classList.add('hidden');
            }

            // Create View More Button Container
            const btnContainer = document.createElement('div');
            btnContainer.className = 'view-more-container';

            const btn = document.createElement('button');
            btn.className = 'btn-view-more';
            btn.textContent = 'View More Photos';

            btnContainer.appendChild(btn);
            grid.parentNode.appendChild(btnContainer); // Append after grid

            // Toggle Logic
            btn.addEventListener('click', () => {
                const isExpanded = btn.classList.contains('expanded');

                if (isExpanded) {
                    // Collapse
                    for (let i = limit; i < items.length; i++) {
                        items[i].classList.add('hidden');
                    }
                    btn.textContent = 'View More Photos';
                    btn.classList.remove('expanded');
                    // Scroll back to grid top smoothly
                    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    // Expand
                    for (let i = limit; i < items.length; i++) {
                        items[i].classList.remove('hidden');
                    }
                    btn.textContent = 'View Less';
                    btn.classList.add('expanded');
                }
            });
        }
    });

});
