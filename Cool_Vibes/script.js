document.addEventListener('DOMContentLoaded', () => {
  console.log("Cool Vibes App loaded 🎧");
  
  // Navigation handling
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');
  
  // Function to navigate between pages
  function navigateToPage(pageId) {
    // Hide all pages
    pages.forEach(page => {
      page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.classList.add('active');
      
      // Update active nav link
      navLinks.forEach(link => {
        if (link.getAttribute('data-page') === pageId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
      
      // Update URL hash without scrolling
      history.pushState(null, null, `#${pageId}`);
    }
  }
  
  // Add click event listeners to all nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = link.getAttribute('data-page');
      navigateToPage(pageId);
    });
  });
  
  // Handle browser back/forward navigation
  window.addEventListener('popstate', () => {
    const hash = window.location.hash.substring(1) || 'home';
    navigateToPage(hash);
  });
  
  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('mobile-active');
    });
  }
  
  // Genre filtering functionality
  const genreButtons = document.querySelectorAll('.genre-btn');
  const musicCards = document.querySelectorAll('.music-card');
  
  if (genreButtons.length > 0) {
    genreButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons
        genreButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get selected genre
        const selectedGenre = button.getAttribute('data-genre');
        
        // Filter music cards
        musicCards.forEach(card => {
          if (selectedGenre === 'all' || card.getAttribute('data-genre') === selectedGenre) {
            card.style.display = 'block';
            // Add animation for appearing cards
            card.classList.add('fade-in');
            setTimeout(() => {
              card.classList.remove('fade-in');
            }, 500);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
  
  // Play buttons functionality
  const playButtons = document.querySelectorAll('.play-btn');
  playButtons.forEach(button => {
    button.addEventListener('click', function() {
      const wasPlaying = this.classList.contains('playing');
      
      // Reset all buttons
      playButtons.forEach(btn => {
        btn.classList.remove('playing');
        btn.textContent = btn.textContent.includes('Watch') ? '▶ Watch' : '▶ Play';
      });
      
      // If wasn't playing before, set to playing
      if (!wasPlaying) {
        this.classList.add('playing');
        this.textContent = this.textContent.includes('Watch') ? '⏸ Watching' : '⏸ Playing';
      }
    });
  });
  
  // Form submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const formValues = Object.fromEntries(formData.entries());
      
      // Simulate form submission
      console.log('Form submitted:', formValues);
      
      // Show success message
      contactForm.innerHTML = '<div class="success-message"><h3>Thanks for your message!</h3><p>We\'ll get back to you soon.</p></div>';
    });
  }
  
  // Check for URL hash on page load
  const initialHash = window.location.hash.substring(1) || 'home';
  navigateToPage(initialHash);
  
  // Register service worker for PWA functionality
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('Service Worker registered with scope:', registration.scope);
      })
      .catch(error => {
        console.error('Service Worker registration failed:', error);
      });
  }
});
