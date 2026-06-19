document.addEventListener('DOMContentLoaded', () => {
  // --- MOBILE NAV TOGGLE ---
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = navToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });
  }

  // --- STICKY HEADER ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-active');
    } else {
      header.classList.remove('header-active');
    }
  });

  // --- TABS INTERACTION (SKILLS & CERTIFICATIONS) ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      // Update active button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update active pane
      tabPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === target) {
          pane.classList.add('active');
        }
      });

      // Re-trigger skill bar animation if tab changes
      if (target === 'clinical-skills' || target === 'academic-subjects') {
        animateSkillBars();
      }
    });
  });

  // --- ANIMATE SKILL BARS ON SCROLL ---
  const skillBars = document.querySelectorAll('.skill-bar-inner');
  
  const animateSkillBars = () => {
    skillBars.forEach(bar => {
      const targetWidth = bar.dataset.width;
      // Only animate if the parent container is visible
      const parentPane = bar.closest('.tab-pane');
      if (parentPane && parentPane.classList.contains('active')) {
        bar.style.width = targetWidth;
      }
    });
  };

  // Intersection Observer for Skills
  const skillsSection = document.getElementById('skills-section');
  if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkillBars();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    observer.observe(skillsSection);
  }

  // --- COUNTER STATS ANIMATION ---
  const stats = document.querySelectorAll('.stat-number');
  
  const animateCounters = () => {
    stats.forEach(stat => {
      const target = parseInt(stat.dataset.count, 10);
      const suffix = stat.dataset.suffix || '';
      let count = 0;
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16); // ~60fps
      
      const updateCount = () => {
        count += increment;
        if (count < target) {
          stat.innerText = Math.floor(count).toLocaleString() + suffix;
          requestAnimationFrame(updateCount);
        } else {
          stat.innerText = target.toLocaleString() + suffix;
        }
      };
      
      updateCount();
    });
  };

  const statsSection = document.getElementById('stats-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    
    observer.observe(statsSection);
  }

  // --- CONTACT FORM SUBMISSION ---
  const contactForm = document.getElementById('contact-form');
  const alertSuccess = document.getElementById('alert-success');
  const alertError = document.getElementById('alert-error');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Hide any existing alerts
      alertSuccess.style.display = 'none';
      alertError.style.display = 'none';
      
      // Get values
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();
      
      if (!name || !email || !subject || !message) {
        alertError.innerText = 'Please fill in all fields.';
        alertError.style.display = 'block';
        return;
      }
      
      // Mock submit
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        alertSuccess.innerText = 'Thank you, Animesh has received your message and will respond shortly!';
        alertSuccess.style.display = 'block';
        
        contactForm.reset();
      }, 1500);
    });
  }

  // --- ACTIVE LINK ON SCROLL ---
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
      
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });
});
