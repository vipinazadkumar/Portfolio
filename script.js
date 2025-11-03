 document.addEventListener("DOMContentLoaded", () => {
            // --- 1. Intersection Observer for Scroll Animations ---
            const elementsToAnimate = document.querySelectorAll(
                ".reveal-on-scroll, .giant-text-reveal, .black-circle-reveal, .project-card-reveal"
            );

            if (elementsToAnimate.length) {
                const revealObserver = new IntersectionObserver((entries, observer) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            observer.unobserve(entry.target); // Animate only once
                        }
                    });
                }, {
                    threshold: 0.1 // Trigger when 10% is visible
                });

                elementsToAnimate.forEach((el, index) => {
                    // Apply a small stagger to all observed elements
                    const delay = (index % 10) * 50; // 0ms, 50ms, 100ms, ... 450ms, then repeat
                    el.style.transitionDelay = `${delay}ms`;
                    revealObserver.observe(el);
                });
            }

            // --- 2. Home Page 3D Tilt Effect ---
            const homeContent = document.getElementById('home-content');
            if (homeContent) {
                const homeSection = document.getElementById('home');

                homeSection.addEventListener('mousemove', (e) => {
                    // Get position relative to the center of the homeContent element
                    const rect = homeContent.getBoundingClientRect();
                    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2); // -1 to 1
                    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2); // -1 to 1

                    const maxRotate = 4; // max 4 degrees

                    homeContent.style.transform = `perspective(1000px) rotateY(${x * maxRotate * -1}deg) rotateX(${y * maxRotate}deg)`;
                    homeContent.style.transition = `transform 0.05s linear`; // Smooth it
                });

                homeSection.addEventListener('mouseleave', () => {
                    homeContent.style.transform = `perspective(1000px) rotateY(0) rotateX(0)`;
                    homeContent.style.transition = `transform 0.5s ease-out`; // Animate back
                });
            }

            // --- 3. Project Card 3D Tilt Effect ---
            const projectCards = document.querySelectorAll('.project-card-reveal');
            projectCards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
                    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

                    const maxRotate = 6; // A bit more tilt for cards

                    card.style.transform = `perspective(1000px) rotateY(${x * maxRotate * -1}deg) rotateX(${y * maxRotate}deg)`;
                    card.style.transition = `transform 0.05s linear`;
                });

                card.addEventListener('mouseleave', () => {
                    // Only reset if it's not being revealed
                    if (card.classList.contains('is-visible')) {
                        card.style.transform = `perspective(1000px) rotateY(0) rotateX(0) translateY(0)`; // Keep the is-visible transform
                    } else {
                        card.style.transform = `perspective(1000px) rotateY(0) rotateX(0)`;
                    }
                    card.style.transition = `transform 0.5s ease-out`;
                });
            });

            // --- 4. Draggable Scroll for Projects ---
            const slider = document.querySelector('.project-scroll');
            if (slider) {
                let isDown = false;
                let startX;
                let scrollLeft;

                slider.addEventListener('mousedown', (e) => {
                    isDown = true;
                    slider.classList.add('active');
                    startX = e.pageX - slider.offsetLeft;
                    scrollLeft = slider.scrollLeft;
                    e.preventDefault(); // Prevent default drag behavior
                });

                slider.addEventListener('mouseleave', () => {
                    isDown = false;
                    slider.classList.remove('active');
                });

                slider.addEventListener('mouseup', () => {
                    isDown = false;
                    slider.classList.remove('active');
                });

                slider.addEventListener('mousemove', (e) => {
                    if (!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - slider.offsetLeft;
                    const walk = (x - startX) * 2; // Multiply for a faster drag
                    slider.scrollLeft = scrollLeft - walk;
                });
            }
        });

        // --- 3. Parallax Effect for Giant Text --- (Renumbered to 5)
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const parallaxEls = document.querySelectorAll('.parallax-text');

            parallaxEls.forEach(el => {
                const section = el.closest('.section-wrapper');
                if (!section) return;

                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                // Only animate if the section is in view
                if (scrolled + window.innerHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
                    // Calculate scroll *within* the section
                    const relativeScroll = scrolled - sectionTop;
                    // Move at a slower rate (e.g., 20% of scroll speed)
                    el.style.transform = `translateY(${relativeScroll * 0.2}px)`;
                }
            });
        });