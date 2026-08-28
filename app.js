/* ==========================================================================
   DEVELOPER PORTFOLIO & CV INTERACTION SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. NAVBAR SCROLL EFFECT
    // ----------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ----------------------------------------------------------------------
    // 2. MOBILE MENU TOGGLE
    // ----------------------------------------------------------------------
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // ----------------------------------------------------------------------
    // 3. TYPEWRITER EFFECT
    // ----------------------------------------------------------------------
    const typewriterEl = document.getElementById('typewriter');
    const words = [
        "high-performance mobile apps.",
        "modern Flutter architectures.",
        "seamless client-server systems.",
        "real-time experiences."
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40; // Faster deleting speed
        } else {
            typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 90; // Normal typing speed
        }

        // Determine transition states
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at the end of the word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Brief pause before typing next word
        }

        setTimeout(type, typingSpeed);
    };

    // Start typewriter loop if element exists
    if (typewriterEl) {
        setTimeout(type, 1000);
    }

    // ----------------------------------------------------------------------
    // 4. CV MODAL & PRINT ACTIONS
    // ----------------------------------------------------------------------
    const cvModal = document.getElementById('cv-modal');
    const btnViewCv = document.getElementById('btn-view-cv');
    const btnViewCvMobile = document.getElementById('btn-view-cv-mobile');
    const btnCloseCv = document.getElementById('btn-close-cv');
    const btnPrintCv = document.getElementById('btn-print-cv');

    const openCvModal = () => {
        cvModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent main page scrolling
        // Smooth transition helper
        setTimeout(() => {
            cvModal.style.opacity = '1';
        }, 10);
    };

    const closeCvModal = () => {
        cvModal.style.opacity = '0';
        // Wait for opacity transition to finish before hiding display
        setTimeout(() => {
            cvModal.classList.remove('active');
            document.body.style.overflow = ''; // Restore main page scrolling
        }, 300);
    };

    if (btnViewCv) btnViewCv.addEventListener('click', openCvModal);
    if (btnViewCvMobile) btnViewCvMobile.addEventListener('click', openCvModal);
    if (btnCloseCv) btnCloseCv.addEventListener('click', closeCvModal);

    // Print/PDF conversion handler
    if (btnPrintCv) {
        btnPrintCv.addEventListener('click', () => {
            window.print();
        });
    }

    // Close modal on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cvModal.classList.contains('active')) {
            closeCvModal();
        }
    });

    // Close menu when resizing screen to desktop width
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mobileMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
});
