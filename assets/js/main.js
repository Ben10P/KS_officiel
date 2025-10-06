// Récupère l'année actuelle et l'insère dans le span
  document.getElementById("year").textContent = new Date().getFullYear();
  
// Slider Hero
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    let currentSlide = 0;
    let slideInterval;
    
    // Fonction pour changer de slide
    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    // Slide suivant
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Slide précédent
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // Démarrage de l'auto-slide
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000); // Change toutes les 5 secondes
    }
    
    // Arrêt de l'auto-slide
    function stopSlideShow() {
        clearInterval(slideInterval);
    }
    
    // Événements
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopSlideShow();
            startSlideShow();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopSlideShow();
            startSlideShow();
        });
    }
    
    // Navigation par les dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            stopSlideShow();
            startSlideShow();
        });
    });
    
    // Pause au survol
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mouseenter', stopSlideShow);
        hero.addEventListener('mouseleave', startSlideShow);
    }
    
    // Démarrage initial
    startSlideShow();
}

// Appel de la fonction d'initialisation
document.addEventListener('DOMContentLoaded', function() {
    initHeroSlider();
});

// Slider Témoignages
function initTemoignagesSlider() {
    const slides = document.querySelectorAll('.temoignage-slide');
    const dots = document.querySelectorAll('.temoignage-dot');
    const prevBtn = document.querySelector('.temoignage-prev');
    const nextBtn = document.querySelector('.temoignage-next');
    
    if (!slides.length) return;
    
    let currentTemoignage = 0;
    let temoignageInterval;
    
    // Fonction pour changer de slide
    function goToTemoignage(n) {
        slides[currentTemoignage].classList.remove('active');
        dots[currentTemoignage].classList.remove('active');
        
        currentTemoignage = (n + slides.length) % slides.length;
        
        slides[currentTemoignage].classList.add('active');
        dots[currentTemoignage].classList.add('active');
    }
    
    // Slide suivant
    function nextTemoignage() {
        goToTemoignage(currentTemoignage + 1);
    }
    
    // Slide précédent
    function prevTemoignage() {
        goToTemoignage(currentTemoignage - 1);
    }
    
    // Démarrage de l'auto-slide
    function startTemoignageSlideShow() {
        temoignageInterval = setInterval(nextTemoignage, 6000); // Change toutes les 6 secondes
    }
    
    // Arrêt de l'auto-slide
    function stopTemoignageSlideShow() {
        clearInterval(temoignageInterval);
    }
    
    // Événements
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextTemoignage();
            stopTemoignageSlideShow();
            startTemoignageSlideShow();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevTemoignage();
            stopTemoignageSlideShow();
            startTemoignageSlideShow();
        });
    }
    
    // Navigation par les dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToTemoignage(index);
            stopTemoignageSlideShow();
            startTemoignageSlideShow();
        });
    });
    
    // Pause au survol
    const temoignagesSection = document.querySelector('.temoignages');
    if (temoignagesSection) {
        temoignagesSection.addEventListener('mouseenter', stopTemoignageSlideShow);
        temoignagesSection.addEventListener('mouseleave', startTemoignageSlideShow);
    }
    
    // Démarrage initial
    startTemoignageSlideShow();
}

// Appel de la fonction d'initialisation
document.addEventListener('DOMContentLoaded', function() {
    initTemoignagesSlider();
});


// Menu mobile
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav ul');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('show');
        });
    }
    
    // Fermer le menu en cliquant sur un lien
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            nav.classList.remove('show');
        });
    });
    
    // Animation au scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.presentation-card, .service-item, .valeur-card, .step');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementTop < screenPosition && elementBottom > 0) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initialisation des animations
    const animatedElements = document.querySelectorAll('.presentation-card, .service-item, .valeur-card, .step');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s, transform 0.6s';
    });
    
    // Déclencher l'animation au chargement
    setTimeout(animateOnScroll, 100);
    
    // Déclencher l'animation au scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Gestion des formulaires
    const contactForm = document.getElementById('contactForm');
    const devisForm = document.getElementById('devisForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this, 'contact');
        });
    }
    
    if (devisForm) {
        devisForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this, 'devis');
        });
    }
    
    // Fonction de gestion des formulaires
    function handleFormSubmit(form, type) {
        const formData = new FormData(form);
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Simulation d'envoi
        submitButton.textContent = 'Envoi en cours...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            // Ici, vous intégrerez votre service d'envoi d'email (Formspree, EmailJS, etc.)
            console.log('Données du formulaire:', Object.fromEntries(formData));
            
            // Message de succès
            showNotification('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.', 'success');
            
            // Réinitialisation du formulaire
            form.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    }
    
    // Fonction de notification
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Styles de la notification
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
            color: white;
            border-radius: 5px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            max-width: 400px;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Suppression automatique après 5 secondes
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
    
    // Ajout des styles d'animation pour les notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Amélioration de l'UX des formulaires
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        // Ajout de classes pour les champs valides/invalides
        input.addEventListener('blur', function() {
            if (this.value.trim() !== '' && this.checkValidity()) {
                this.classList.add('valid');
                this.classList.remove('invalid');
            } else if (this.hasAttribute('required') && this.value.trim() === '') {
                this.classList.add('invalid');
                this.classList.remove('valid');
            }
        });
        
        // Validation en temps réel pour les champs requis
        input.addEventListener('input', function() {
            if (this.hasAttribute('required')) {
                if (this.value.trim() === '') {
                    this.classList.add('invalid');
                    this.classList.remove('valid');
                } else {
                    this.classList.add('valid');
                    this.classList.remove('invalid');
                }
            }
        });
    });
    
    // Ajout des styles pour la validation
    const validationStyles = document.createElement('style');
    validationStyles.textContent = `
        input.valid, select.valid, textarea.valid {
            border-color: #27ae60 !important;
        }
        input.invalid, select.invalid, textarea.invalid {
            border-color: #e74c3c !important;
        }
    `;
    document.head.appendChild(validationStyles);
});