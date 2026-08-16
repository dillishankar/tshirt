document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation Toggle ---
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('#mobileMenu a');

    if (hamburgerBtn && mobileMenu) {
        const toggleMenu = (forceClose = false) => {
            const isActive = forceClose ? false : !mobileMenu.classList.contains('active');
            hamburgerBtn.classList.toggle('active', isActive);
            mobileMenu.classList.toggle('active', isActive);
            document.body.style.overflow = isActive ? 'hidden' : '';
        };

        hamburgerBtn.addEventListener('click', () => toggleMenu());

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => toggleMenu(true));
        });
    }

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Testimonials Carousel ---
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentIndex = 0;

    function updateCarousel() {
        if (track && slides.length > 0) {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        }
    }

    if (nextBtn && prevBtn && track) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        });

        // Touch / Swipe support for carousel
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            if (touchStartX - touchEndX > 40) {
                currentIndex = (currentIndex + 1) % slides.length;
                updateCarousel();
            } else if (touchEndX - touchStartX > 40) {
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                updateCarousel();
            }
        });
    }

    // --- File Upload Label Feedback ---
    const fileInput = document.getElementById('rev-photo');
    const fileNameDisplay = document.getElementById('fileNameDisplay');
    if (fileInput && fileNameDisplay) {
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                fileNameDisplay.textContent = `Selected: ${e.target.files[0].name}`;
                fileNameDisplay.style.color = "var(--color-black)";
                fileNameDisplay.style.fontWeight = "600";
            }
        });
    }

    // --- Form Validation & Submission Handling ---
    // 1. Review Form
    const reviewForm = document.getElementById('reviewForm');
    const reviewSuccessMsg = document.getElementById('reviewSuccessMsg');

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const fields = [
                { input: document.getElementById('rev-name'), group: document.getElementById('group-name') },
                { input: document.getElementById('rev-city'), group: document.getElementById('group-city') },
                { input: document.getElementById('rev-rating'), group: document.getElementById('group-rating') },
                { input: document.getElementById('rev-product'), group: document.getElementById('group-product') },
                { input: document.getElementById('rev-text'), group: document.getElementById('group-review') }
            ];

            fields.forEach(field => {
                if (field.input && field.group) {
                    if (!field.input.value.trim()) {
                        field.group.classList.add('has-error');
                        field.input.classList.add('error');
                        isValid = false;
                    } else {
                        field.group.classList.remove('has-error');
                        field.input.classList.remove('error');
                    }
                }
            });

            if (isValid) {
                const submitBtn = document.getElementById('submitReviewBtn');
                if (submitBtn) {
                    submitBtn.textContent = 'Submitting...';
                    submitBtn.disabled = true;
                }

                setTimeout(() => {
                    reviewForm.style.display = 'none';
                    if (reviewSuccessMsg) reviewSuccessMsg.style.display = 'block';
                }, 1200);
            }
        });
    }

    // 2. Contact Form
    const contactForm = document.getElementById('contactForm');
    const contactSuccessMsg = document.getElementById('contactSuccessMsg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const nameInput = document.getElementById('c-name');
            const emailInput = document.getElementById('c-email');
            const msgInput = document.getElementById('c-msg');

            const nameGroup = document.getElementById('cgroup-name');
            const emailGroup = document.getElementById('cgroup-email');
            const msgGroup = document.getElementById('cgroup-message');

            if (nameInput && nameGroup) {
                if (!nameInput.value.trim()) {
                    nameGroup.classList.add('has-error');
                    nameInput.classList.add('error');
                    isValid = false;
                } else {
                    nameGroup.classList.remove('has-error');
                    nameInput.classList.remove('error');
                }
            }

            if (emailInput && emailGroup) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                    emailGroup.classList.add('has-error');
                    emailInput.classList.add('error');
                    isValid = false;
                } else {
                    emailGroup.classList.remove('has-error');
                    emailInput.classList.remove('error');
                }
            }

            if (msgInput && msgGroup) {
                if (!msgInput.value.trim()) {
                    msgGroup.classList.add('has-error');
                    msgInput.classList.add('error');
                    isValid = false;
                } else {
                    msgGroup.classList.remove('has-error');
                    msgInput.classList.remove('error');
                }
            }

            if (isValid) {
                const submitBtn = document.getElementById('contactSubmitBtn');
                if (submitBtn) {
                    submitBtn.textContent = 'Sending...';
                    submitBtn.disabled = true;
                }

                setTimeout(() => {
                    contactForm.style.display = 'none';
                    if (contactSuccessMsg) contactSuccessMsg.style.display = 'block';
                }, 1200);
            }
        });
    }

    // --- FAQ Accordion ---
    const faqButtons = document.querySelectorAll('.faq-button');

    faqButtons.forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.parentElement;
            const content = faqItem.querySelector('.faq-content');
            const isOpen = faqItem.classList.contains('active');

            // Close all open FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                const itemContent = item.querySelector('.faq-content');
                if (itemContent) itemContent.style.maxHeight = null;
            });

            // Toggle current
            if (!isOpen && content) {
                faqItem.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

});