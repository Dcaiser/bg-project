        function openGalleryModal(src, alt) {
          const modal = document.getElementById('gallery-modal');
          const modalImg = document.getElementById('gallery-modal-img');
          const modalContent = document.getElementById('gallery-modal-content');
          modal.classList.remove('hidden');
          modalImg.src = src;
          modalImg.alt = alt;
          setTimeout(() => {
            modalContent.classList.add('opacity-100', 'scale-100');
            modalContent.classList.remove('opacity-0', 'scale-95');
          }, 10);
        }
        function closeGalleryModal() {
          const modal = document.getElementById('gallery-modal');
          const modalImg = document.getElementById('gallery-modal-img');
          const modalContent = document.getElementById('gallery-modal-content');
          modalContent.classList.remove('opacity-100', 'scale-100');
          modalContent.classList.add('opacity-0', 'scale-95');
          setTimeout(() => {
            modal.classList.add('hidden');
            modalImg.src = '';
          }, 300);
        }
        document.getElementById('gallery-modal-close').onclick = closeGalleryModal;
        document.getElementById('gallery-modal').onclick = function(e) {
          if (e.target === this) closeGalleryModal();
        };

////
         const contactForm = document.getElementById('contact-form');
        if (contactForm) {
          contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const successMsg = document.getElementById('contact-success');
            if (successMsg) {
              successMsg.classList.remove('hidden');
              setTimeout(() => successMsg.classList.add('hidden'), 3000);
            }
            contactForm.reset();
          });
        }
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburger = document.getElementById('hamburger');
    menuBtn.addEventListener('click', () => {
      if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        setTimeout(() => mobileMenu.classList.add('show'), 10);
      } else {
        mobileMenu.classList.remove('show');
        setTimeout(() => mobileMenu.classList.add('hidden'), 300);
      }
      hamburger.classList.toggle('open');
    });
    // Optional: Hide menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!menuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('show');
        setTimeout(() => mobileMenu.classList.add('hidden'), 300);
        hamburger.classList.remove('open');
      }
    });
    // Hamburger & dropdown animation
    const style = document.createElement('style');
    style.innerHTML = `
      #hamburger .bar { }
      #hamburger.open .bar:nth-child(1) {
        transform: translateY(10px) rotate(45deg);
      }
      #hamburger.open .bar:nth-child(2) {
        opacity: 0;
      }
      #hamburger.open .bar:nth-child(3) {
        transform: translateY(-10px) rotate(-45deg);
      }
      #mobile-menu {
        opacity: 0;
        transform: translateY(-10px) scale(0.98);
        pointer-events: none;
        transition: opacity 0.3s, transform 0.3s;
      }
      #mobile-menu.show {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }
      #mobile-menu.hidden {
        display: none;
      }
    `;
    document.head.appendChild(style);