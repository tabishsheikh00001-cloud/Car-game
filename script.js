document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu state on hamburger click
    hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scrolling when mobile menu is open
        if(navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // ==========================================
    // DYNAMIC NAV HIGHLIGHTING ON SCROLL
    // ==========================================
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset adjustment for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // FORM SUBMISSION HANDLING (SIMULATION)
    // ==========================================
    const contactForm = document.getElementById('constructionForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop standard page reload

        // Gather user input data
        const userName = document.getElementById('name').value;
        const userPhone = document.getElementById('phone').value;
        const workType = document.getElementById('work-type').value;
        const userMessage = document.getElementById('message').value;

        // In a real application, you would transmit this payload via an API or AJAX request
        console.log('Consultation Request Logged:', { userName, userPhone, workType, userMessage });

        // Display highly professional visual toast feedback
        alert(`Thank you, ${userName}! Your consultation request regarding "${workType}" has been received. Arbaz Sheikh will get back to you shortly.`);
        
        // Reset inputs perfectly
        contactForm.reset();
    });
});