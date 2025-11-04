(function () {
  'use strict';

  // Main site functionality
  document.addEventListener('DOMContentLoaded', function () {
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    const hiddenIframe = document.querySelector('iframe[name="hidden_iframe"]');
    if (contactForm && hiddenIframe) {
      // Listen for iframe load to detect successful submission
      hiddenIframe.addEventListener('load', function () {
        // Check if the iframe was loaded due to form submission
        // We can't access iframe content due to CORS, but we can detect the load event
        try {
          // Simple check to see if this is a real load event
          if (this.contentWindow) {
            const submitButton = contactForm.querySelector('.form-submit');

            // Only proceed if button is in loading state
            if (submitButton.textContent.includes('⏳')) {
              // Show success state
              submitButton.textContent = '✅ ¡Enviado exitosamente!';
              submitButton.style.backgroundColor = '#10b981';
              submitButton.style.borderColor = '#10b981';

              // Show success message
              showSuccessMessage();

              // Reset form
              contactForm.reset();

              // Reset button after a delay
              setTimeout(() => {
                submitButton.textContent = '🚀 Enviar solicitud y empezar';
                submitButton.style.backgroundColor = '';
                submitButton.style.borderColor = '';
                submitButton.disabled = false;
              }, 3000);
            }
          }
        } catch (error) {
          // If we can't access the iframe content due to CORS,
          // still show success message after a reasonable delay
          const submitButton = contactForm.querySelector('.form-submit');
          if (submitButton.textContent.includes('⏳')) {
            setTimeout(() => {
              // Show success state
              submitButton.textContent = '✅ ¡Enviado exitosamente!';
              submitButton.style.backgroundColor = '#10b981';
              submitButton.style.borderColor = '#10b981';

              // Show success message
              showSuccessMessage();

              // Reset form
              contactForm.reset();

              // Reset button after a delay
              setTimeout(() => {
                submitButton.textContent = '🚀 Enviar solicitud y empezar';
                submitButton.style.backgroundColor = '';
                submitButton.style.borderColor = '';
                submitButton.disabled = false;
              }, 3000);
            }, 1000);
          }
        }
      });
      contactForm.addEventListener('submit', function (e) {
        // Don't prevent default - let the form submit to iframe

        // Get form data for validation
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // Validate required fields
        const requiredFields = ['instagram', 'whatsapp', 'email', 'driveLink', 'plan'];
        const errors = [];
        requiredFields.forEach(field => {
          if (!data[field] || data[field].trim() === '') {
            errors.push(field);
          }
        });
        if (errors.length > 0) {
          e.preventDefault(); // Prevent submission if validation fails
          alert('Por favor completa todos los campos requeridos: ' + errors.join(', '));
          return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
          e.preventDefault();
          alert('Por favor ingresa un email válido');
          return;
        }

        // Google Drive link validation
        const driveRegex = /^https:\/\/drive\.google\.com\/drive\/folders\//;
        if (!driveRegex.test(data.driveLink)) {
          e.preventDefault();
          alert('Por favor ingresa un enlace válido de Google Drive que comience con: https://drive.google.com/drive/folders/');
          return;
        }

        // Show loading state
        const submitButton = this.querySelector('.form-submit');
        submitButton.textContent = '⏳ Enviando...';
        submitButton.disabled = true;
      });
    }
    function showSuccessMessage() {
      // Create success message element
      const successDiv = document.createElement('div');
      successDiv.style.cssText = `
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
      padding: 1.5rem;
      border-radius: 12px;
      text-align: center;
      margin: 1rem 0;
      box-shadow: 0 4px 20px rgba(16, 185, 129, 0.3);
      animation: slideDown 0.5s ease-out;
    `;
      successDiv.innerHTML = `
      <div style="font-size: 2rem; margin-bottom: 0.5rem;">🎉</div>
      <h3 style="margin: 0 0 0.5rem 0; font-size: 1.25rem; font-weight: 600;">¡Formulario enviado exitosamente!</h3>
      <p style="margin: 0; font-size: 1rem; opacity: 0.9;">
        Tu solicitud ha sido recibida. Apenas leamos tu correo te contactaremos para comenzar con tu LinkBio.
      </p>
      <p style="margin: 0.5rem 0 0 0; font-size: 1rem; font-weight: 600;">
        ¡Bienvenido a LinkBio y al mundo digital! 🚀
      </p>
    `;

      // Add animation styles
      if (!document.getElementById('success-animations')) {
        const style = document.createElement('style');
        style.id = 'success-animations';
        style.textContent = `
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `;
        document.head.appendChild(style);
      }

      // Insert success message before the form
      const formContainer = document.querySelector('.form-container');
      formContainer.insertBefore(successDiv, formContainer.firstChild);

      // Remove success message after 8 seconds
      setTimeout(() => {
        if (successDiv.parentNode) {
          successDiv.style.animation = 'slideDown 0.5s ease-out reverse';
          setTimeout(() => {
            if (successDiv.parentNode) {
              successDiv.parentNode.removeChild(successDiv);
            }
          }, 500);
        }
      }, 8000);
    }

    // Animation on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.animate-fade-in, .feature-item, .step-item, .pricing-card');
    animateElements.forEach(el => {
      observer.observe(el);
    });

    // Pricing plan auto-selection
    const planSelect = document.getElementById('plan');
    const pricingButtons = document.querySelectorAll('.pricing-card .btn-primary');
    pricingButtons.forEach(button => {
      button.addEventListener('click', function (e) {
        e.preventDefault();

        // Determine plan based on button text or parent card
        const card = this.closest('.pricing-card');
        let planValue = '';
        if (card.querySelector('.plan-name').textContent.includes('Gratuito')) {
          planValue = 'gratuito';
        } else if (card.querySelector('.plan-name').textContent.includes('Anual')) {
          planValue = 'anual';
        } else if (card.querySelector('.plan-name').textContent.includes('Vitalicio')) {
          planValue = 'vitalicio';
        }
        if (planSelect && planValue) {
          planSelect.value = planValue;
        }

        // Scroll to contact form
        const contactSection = document.getElementById('contacto');
        if (contactSection) {
          contactSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Phone number formatting
    const whatsappField = document.getElementById('whatsapp');
    if (whatsappField) {
      whatsappField.addEventListener('input', function () {
        let value = this.value.replace(/\D/g, ''); // Remove non-digits

        if (value.length > 0 && !value.startsWith('57')) {
          value = '57' + value;
        }

        // Format as +57 300 123 4567
        if (value.length > 2) {
          value = value.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, '+$1 $2 $3 $4');
        }
        this.value = value;
      });
    }

    // Instagram username formatting
    const instagramField = document.getElementById('instagram');
    if (instagramField) {
      instagramField.addEventListener('input', function () {
        let value = this.value.trim();

        // Ensure it starts with @
        if (value.length > 0 && !value.startsWith('@')) {
          value = '@' + value;
        }

        // Remove special characters except @
        value = value.replace(/[^@a-zA-Z0-9._]/g, '');
        this.value = value;
      });
    }
  });

})();
