document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('nav');

    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Header scroll background effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // File input preview text update
    const fileInput = document.getElementById('reference');
    const fileSpan = document.querySelector('.file-upload span');
    
    if (fileInput && fileSpan) {
        fileInput.addEventListener('change', function() {
            if (this.files && this.files.length > 0) {
                fileSpan.textContent = this.files[0].name;
            } else {
                fileSpan.textContent = 'Choose a file';
            }
        });
    }

    // Form submission mock
    const cakeForm = document.getElementById('cakeForm');
    if (cakeForm) {
        cakeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Basic validation check
            const name = document.getElementById('name').value;
            const flavor = document.getElementById('flavor').value;
            
            if (name && flavor) {
                alert(`Thank you, ${name}! Your custom ${flavor} cake quote request has been received. We'll be in touch soon.`);
                cakeForm.reset();
                if (fileSpan) fileSpan.textContent = 'Choose a file';
            }
        });
    }
});
