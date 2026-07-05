// Initialize Lucide Icons
lucide.createIcons();

// Custom Cursor Logic
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 10,
        y: e.clientY - 10,
        duration: 0.1,
        ease: "power2.out"
    });
    gsap.to(follower, {
        x: e.clientX - 20,
        y: e.clientY - 20,
        duration: 0.3,
        ease: "power2.out"
    });
});

// Scale cursor on hoverable elements
const hoverables = document.querySelectorAll('a, button, .land-card, .video-container');
hoverables.forEach(item => {
    item.addEventListener('mouseenter', () => {
        gsap.to(cursor, { scale: 3, duration: 0.3 });
        gsap.to(follower, { scale: 1.5, duration: 0.3 });
    });
    item.addEventListener('mouseleave', () => {
        gsap.to(cursor, { scale: 1, duration: 0.3 });
        gsap.to(follower, { scale: 1, duration: 0.3 });
    });
});

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Fade-in Animations for Sections
const fadeElems = document.querySelectorAll('.fade-in');
fadeElems.forEach((elem) => {
    gsap.fromTo(elem, 
        { opacity: 0, y: 50 },
        { 
            opacity: 1, 
            y: 0, 
            duration: 1.2, 
            ease: "power4.out",
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
                toggleActions: "play none none none"
            }
        }
    );
});

// Staggered Fade-in for Grid Cards is now initialized dynamically after properties load

// Timeline Progress Bar Animation (only if elements exist)
const progressBar = document.getElementById('progress-bar');
const timelineItems = document.querySelectorAll('.timeline-item');

if (progressBar && timelineItems.length > 0) {
    gsap.to(progressBar, {
        width: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: ".timeline",
            start: "top center",
            end: "bottom center",
            scrub: true,
            onUpdate: (self) => {
                const progress = self.progress;
                if (progress > 0.33 && timelineItems[1]) timelineItems[1].classList.add('active');
                else if (timelineItems[1]) timelineItems[1].classList.remove('active');
                
                if (progress > 0.66 && timelineItems[2]) timelineItems[2].classList.add('active');
                else if (timelineItems[2]) timelineItems[2].classList.remove('active');
            }
        }
    });
}

// Hero Parallax Effect
gsap.to(".hero-video", {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Hero Floating Animation
gsap.to(".hero-content", {
    y: "-=15",
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

// Magnetic Button Interaction
const magneticBtns = document.querySelectorAll('.btn-get-started, .btn-login');
magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: "power2.out"
        });
    });
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.3)"
        });
    });
});

// Button Hover Micro-interactions
const buttons = document.querySelectorAll('button');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        if (!btn.classList.contains('btn-get-started')) {
            gsap.to(btn, { scale: 1.05, duration: 0.2 });
        }
    });
    btn.addEventListener('mouseleave', () => {
        if (!btn.classList.contains('btn-get-started')) {
            gsap.to(btn, { scale: 1, duration: 0.2 });
        }
    });
});

// Auto-play/pause video on scroll in and out of view
const caseStudyVideo = document.querySelector('.video-container video');
if (caseStudyVideo) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                caseStudyVideo.play().catch(e => console.log("Autoplay prevented:", e));
            } else {
                caseStudyVideo.pause();
            }
        });
    }, { threshold: 0.5 });
    observer.observe(caseStudyVideo);
}

// Dynamic Navigation Authentication State Handler
document.addEventListener('DOMContentLoaded', async () => {
    // If authHelper is not loaded, do nothing
    if (!window.authHelper) return;

    const navActions = document.getElementById('nav-actions');
    const navLinks = document.getElementById('nav-links');
    
    if (!navActions || !navLinks) return;

    try {
        const user = await window.authHelper.getCurrentUser();
        if (user) {
            // User is logged in:
            // 1. Replace the Log In / Get Started buttons with a "Log Out" button
            navActions.innerHTML = `
                <button class="btn-login" id="btn-logout">Log Out</button>
            `;
            
            // Add click listener to logout button
            const logoutBtn = document.getElementById('btn-logout');
            logoutBtn.addEventListener('click', async () => {
                await window.authHelper.logout();
            });

            // Re-apply hover effect scaling on the new logout button
            if (window.gsap) {
                const cursor = document.querySelector('.custom-cursor');
                const follower = document.querySelector('.cursor-follower');
                logoutBtn.addEventListener('mouseenter', () => {
                    gsap.to(cursor, { scale: 3, duration: 0.2 });
                    gsap.to(follower, { scale: 1.5, duration: 0.2 });
                    gsap.to(logoutBtn, { scale: 1.05, duration: 0.2 });
                });
                logoutBtn.addEventListener('mouseleave', () => {
                    gsap.to(cursor, { scale: 1, duration: 0.2 });
                    gsap.to(follower, { scale: 1, duration: 0.2 });
                    gsap.to(logoutBtn, { scale: 1, duration: 0.2 });
                });
                
                // Magnetic effect
                logoutBtn.addEventListener('mousemove', (e) => {
                    const rect = logoutBtn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    gsap.to(logoutBtn, {
                        x: x * 0.3,
                        y: y * 0.3,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
                logoutBtn.addEventListener('mouseleave', () => {
                    gsap.to(logoutBtn, {
                        x: 0,
                        y: 0,
                        duration: 0.5,
                        ease: "elastic.out(1, 0.3)"
                    });
                });
            }

            // 2. Query user role to check if they are an admin
            const role = await window.authHelper.getUserRole(user.id);
            if (role === 'admin') {
                // Check if admin link is already there to avoid duplicates
                if (!document.getElementById('admin-nav-link')) {
                    const adminLink = document.createElement('a');
                    adminLink.href = 'admin.html';
                    adminLink.id = 'admin-nav-link';
                    adminLink.innerText = 'Admin';
                    adminLink.style.opacity = '0.8';
                    adminLink.style.textDecoration = 'none';
                    adminLink.style.fontWeight = '500';
                    adminLink.style.fontSize = '0.95rem';
                    adminLink.style.color = 'var(--text)';
                    adminLink.style.transition = 'color 0.3s ease';

                    // Hover styles matching index.html
                    adminLink.addEventListener('mouseenter', () => {
                        if (window.gsap) {
                            const cursor = document.querySelector('.custom-cursor');
                            const follower = document.querySelector('.cursor-follower');
                            gsap.to(cursor, { scale: 3, duration: 0.2 });
                            gsap.to(follower, { scale: 1.5, duration: 0.2 });
                        }
                        adminLink.style.color = 'var(--electric-blue)';
                        adminLink.style.opacity = '1';
                    });
                    adminLink.addEventListener('mouseleave', () => {
                        if (window.gsap) {
                            const cursor = document.querySelector('.custom-cursor');
                            const follower = document.querySelector('.cursor-follower');
                            gsap.to(cursor, { scale: 1, duration: 0.2 });
                            gsap.to(follower, { scale: 1, duration: 0.2 });
                        }
                        adminLink.style.color = 'var(--text)';
                        adminLink.style.opacity = '0.8';
                    });
                    navLinks.appendChild(adminLink);
                }
            }
        }
    } catch (err) {
        console.error("Error updating navigation state:", err);
    }
});

// Dynamic Property Loading and Rendering
async function loadProperties() {
    const portfolioGrid = document.getElementById('portfolio-grid');
    if (!portfolioGrid) return;

    try {
        const supabase = window.supabaseClient;
        if (!supabase) {
            console.error("Supabase client is not initialized.");
            portfolioGrid.innerHTML = '<div class="error-message" style="text-align: center; color: var(--primary); grid-column: 1/-1; padding: 2rem;">Error connecting to database.</div>';
            return;
        }

        // Query properties table: sorted by created_at in descending order
        let properties = [];
        let error = null;
        try {
            const { data, error: err } = await supabase
                .from('properties')
                .select('*')
                .order('created_at', { ascending: false });
            properties = data || [];
            error = err;
        } catch (e) {
            error = e;
        }

        // Merge local storage properties for verification simulation
        let localProps = JSON.parse(localStorage.getItem('local_properties') || '[]');
        let deletedDbIds = JSON.parse(localStorage.getItem('deleted_db_properties') || '[]');

        if (error && localProps.length === 0) {
            console.error("Error fetching properties:", error ? error.message : "unknown error");
            portfolioGrid.innerHTML = `<div class="error-message" style="text-align: center; color: var(--primary); grid-column: 1/-1; padding: 2rem;">Failed to load properties.</div>`;
            return;
        }

        // Apply deleted filter
        properties = properties.filter(p => !deletedDbIds.includes(p.id));

        // Merge local updates (override matching IDs or append new ones)
        const mergedProperties = [...localProps];
        properties.forEach(p => {
            if (!mergedProperties.some(lp => lp.id === p.id)) {
                mergedProperties.push(p);
            }
        });

        // Re-sort properties by created_at
        mergedProperties.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
        properties = mergedProperties;

        // If zero properties, show a clean "New listings coming soon" message
        if (!properties || properties.length === 0) {
            portfolioGrid.innerHTML = `
                <div class="empty-state fade-in" style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; background: white; border-radius: 16px; border: 1px dashed var(--accent);">
                    <i data-lucide="info" style="width: 48px; height: 48px; color: var(--electric-blue); margin-bottom: 1rem; stroke-width: 1.5px;"></i>
                    <h3 style="font-size: 1.5rem; color: var(--primary); margin-bottom: 0.5rem; font-weight: 700;">New listings coming soon</h3>
                    <p style="color: var(--text); opacity: 0.6; max-width: 400px; margin: 0 auto;">We are curating premium land plots. Check back soon for exclusive investment opportunities.</p>
                </div>
            `;
            if (window.lucide) {
                lucide.createIcons();
            }
            if (window.gsap) {
                gsap.fromTo(".empty-state", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
            }
            return;
        }

        portfolioGrid.innerHTML = '';

        const cursor = document.querySelector('.custom-cursor');
        const follower = document.querySelector('.cursor-follower');

        properties.forEach(property => {
            // Price Display Formatting
            let formattedPrice = property.price;
            if (typeof property.price === 'number') {
                formattedPrice = '₹' + property.price.toLocaleString('en-IN');
            } else if (property.price && !isNaN(Number(property.price.toString().replace(/[^0-9.-]+/g, "")))) {
                const numericPrice = Number(property.price.toString().replace(/[^0-9.-]+/g, ""));
                formattedPrice = '₹' + numericPrice.toLocaleString('en-IN');
            }

            // Fallback image URL
            const imageUrl = property.image_url && property.image_url.trim() !== ''
                ? property.image_url
                : 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800'; // Unsplash landscape fallback

            // Card HTML mapping columns dynamically
            const cardLink = document.createElement('a');
            cardLink.href = `property.html?id=${property.id}`;
            cardLink.className = 'land-card fade-in';
            cardLink.style.display = 'block';
            cardLink.style.textDecoration = 'none';
            cardLink.style.color = 'inherit';

            cardLink.innerHTML = `
                <div class="card-image">
                    <img src="${imageUrl}" alt="${property.title || 'Land Plot'}">
                    <div class="badge-container">
                        <span class="badge badge-title">${property.status || 'Active'}</span>
                    </div>
                </div>
                <div class="card-content">
                    <h3>${property.title || 'Unnamed Property'}</h3>
                    <p class="property-price" style="font-weight: 600; color: var(--electric-blue); font-size: 1.15rem; margin-bottom: 0.5rem;">${formattedPrice || 'Price on request'}</p>
                    <div class="card-meta">
                        <span><i data-lucide="maximize" style="width: 14px; margin-right: 5px;"></i> ${property.size || 'N/A'}</span>
                        <span><i data-lucide="map-pin" style="width: 14px; margin-right: 5px;"></i> ${property.location || 'N/A'}</span>
                    </div>
                </div>
            `;

            // Bind custom cursor transitions
            cardLink.addEventListener('mouseenter', () => {
                if (window.gsap && cursor && follower) {
                    gsap.to(cursor, { scale: 3, duration: 0.3 });
                    gsap.to(follower, { scale: 1.5, duration: 0.3 });
                }
            });
            cardLink.addEventListener('mouseleave', () => {
                if (window.gsap && cursor && follower) {
                    gsap.to(cursor, { scale: 1, duration: 0.3 });
                    gsap.to(follower, { scale: 1, duration: 0.3 });
                }
            });

            portfolioGrid.appendChild(cardLink);
        });

        // Trigger Lucide to render icons
        if (window.lucide) {
            lucide.createIcons();
        }

        // Trigger GSAP ScrollTrigger stagger/fade-in animation for dynamic cards
        if (window.gsap && window.ScrollTrigger) {
            gsap.from(".land-card", {
                opacity: 0,
                y: 60,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".portfolio-grid",
                    start: "top 80%",
                }
            });
        }
    } catch (err) {
        console.error("Critical error in loadProperties:", err);
    }
}

// Call on page load
document.addEventListener('DOMContentLoaded', loadProperties);

// Leads Capture and Source Tracking Handlers
document.addEventListener('DOMContentLoaded', () => {
    // When "Get Started" nav button is clicked, set source value to "Get Started Button"
    const getStartedBtn = document.querySelector('.nav-get-started');
    const sourceInput = document.getElementById('contact-source');
    
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            if (sourceInput) {
                sourceInput.value = 'Get Started Button';
            }
        });
    }

    // When "Contact" in the navbar is clicked, set source value to "Contact Form"
    const contactLinks = document.querySelectorAll('a[href="#contact"]');
    contactLinks.forEach(link => {
        if (!link.classList.contains('nav-get-started')) {
            link.addEventListener('click', () => {
                if (sourceInput) {
                    sourceInput.value = 'Contact Form';
                }
            });
        }
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const phone = document.getElementById('contact-phone').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            const source = document.getElementById('contact-source').value;

            const successMsg = document.getElementById('contact-success-msg');
            const errorMsg = document.getElementById('contact-error-msg');

            // Hide previous messages
            successMsg.style.display = 'none';
            errorMsg.style.display = 'none';

            try {
                const supabase = window.supabaseClient;
                if (!supabase) {
                    throw new Error("Supabase client is not loaded.");
                }

                const { data, error } = await supabase.from('leads').insert({
                    name,
                    email,
                    phone,
                    message,
                    source
                });

                if (error) {
                    throw error;
                }

                // Success
                successMsg.style.display = 'block';
                contactForm.reset();
                
                // Reset source back to default
                if (sourceInput) {
                    sourceInput.value = 'Contact Form';
                }
            } catch (err) {
                console.log("Error inserting lead:", err);
                errorMsg.style.display = 'block';
            }
        });
    }

    // Investment Kit Form Submission
    const kitForm = document.getElementById('investment-kit-form');
    if (kitForm) {
        kitForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('kit-name').value.trim();
            const email = document.getElementById('kit-email').value.trim();
            const phone = document.getElementById('kit-phone').value.trim();

            const successMsg = document.getElementById('kit-success-msg');
            const errorMsg = document.getElementById('kit-error-msg');

            // Hide previous messages
            successMsg.style.display = 'none';
            errorMsg.style.display = 'none';

            try {
                const supabase = window.supabaseClient;
                if (!supabase) {
                    throw new Error("Supabase client is not loaded.");
                }

                const { data, error } = await supabase.from('leads').insert({
                    name,
                    email,
                    phone,
                    source: 'Investment Kit Download'
                });

                if (error) {
                    throw error;
                }

                // Success
                successMsg.style.display = 'block';
                kitForm.reset();
            } catch (err) {
                console.log("Error inserting lead for investment kit:", err);
                errorMsg.style.display = 'block';
            }
        });
    }
});

