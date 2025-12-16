// ========================================
// TUGASAKHIR.JS - PORTFOLIO JAVASCRIPT
// ========================================

// ========================
// DOM ELEMENTS
// ========================
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-link');
const fadeElements = document.querySelectorAll('.fade-in');

// ========================
// MOBILE MENU TOGGLE
// ========================
function toggleMobileMenu() {
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('show');
  
  // Update aria-expanded for accessibility
  const isExpanded = navMenu.classList.contains('show');
  menuToggle.setAttribute('aria-expanded', isExpanded);
  
  // Prevent body scroll when menu is open
  if (isExpanded) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

// Event listener untuk hamburger menu
if (menuToggle) {
  menuToggle.addEventListener('click', toggleMobileMenu);
}

// ========================
// CLOSE MENU SAAT KLIK LINK
// ========================
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('show');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
});

// ========================
// ACTIVE MENU ON SCROLL
// ========================
function setActiveMenu() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      if (correspondingLink) {
        correspondingLink.classList.add('active');
      }
    }
  });
}

// ========================
// NAVBAR SCROLL EFFECT
// ========================
function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// ========================
// BACK TO TOP BUTTON
// ========================
function handleBackToTop() {
  if (window.scrollY > 300) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
}

// Event listener untuk back to top button
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ========================
// SCROLL ANIMATIONS
// ========================
function handleScrollAnimations() {
  fadeElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    // Elemen muncul saat 80% terlihat di viewport
    if (elementTop < windowHeight * 0.8 && elementBottom > 0) {
      element.classList.add('show');
    }
  });
}

// ========================
// MAIN SCROLL HANDLER
// ========================
function handleScroll() {
  setActiveMenu();
  handleNavbarScroll();
  handleBackToTop();
  handleScrollAnimations();
}

// Throttle scroll event untuk performa
let isScrolling = false;
window.addEventListener('scroll', () => {
  if (!isScrolling) {
    window.requestAnimationFrame(() => {
      handleScroll();
      isScrolling = false;
    });
    isScrolling = true;
  }
});

// ========================
// SAY HELLO FUNCTION
// ========================
function sayHello() {
  const greetings = [
    '👋 Halo! Senang bertemu denganmu!',
    '🎉 Hai! Terima kasih sudah berkunjung!',
    '😊 Hello! Ada yang bisa saya bantu?',
    '🚀 Hei! Mari berkolaborasi!',
    '💡 Hi! Punya proyek menarik?',
    '✨ Halo! Ayo ngobrol tentang teknologi!',
    '🎨 Hey! Siap untuk project barumu?',
    '⚡ Hai! Let\'s build something amazing!'
  ];

  // Pilih greeting random
  const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
  
  // Tampilkan dengan alert yang stylish (atau bisa diganti dengan modal custom)
  alert(randomGreeting);
  
  // Optional: Log ke console
  console.log('User clicked greet button!');
  
  // Optional: Scroll ke bagian contact
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// ========================
// SMOOTH SCROLL UNTUK SEMUA ANCHOR LINKS
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Jangan prevent default jika href hanya "#"
    if (href === '#') return;
    
    e.preventDefault();
    
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80; // 80px offset untuk navbar
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ========================
// LAZY LOAD IMAGES
// ========================
function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

// ========================
// TYPING EFFECT (OPTIONAL)
// ========================
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = '';
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Contoh penggunaan (uncomment jika ingin dipakai):
// const heroName = document.querySelector('.hero-name');
// if (heroName) {
//   const originalText = heroName.textContent;
//   typeWriter(heroName, originalText, 100);
// }

// ========================
// FORM VALIDATION (JIKA ADA FORM)
// ========================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ========================
// CONSOLE MESSAGE
// ========================
function showConsoleMessage() {
  const styles = [
    'color: #2563eb',
    'font-size: 16px',
    'font-weight: bold',
    'padding: 10px',
    'background: linear-gradient(135deg, #2563eb, #60a5fa)',
    '-webkit-background-clip: text',
    '-webkit-text-fill-color: transparent'
  ].join(';');

  console.log('%c👋 Halo Developer!', styles);
  console.log('%cTerima kasih sudah mengintip source code! 🔍', 'color: #64748b; font-size: 14px;');
  console.log('%cJika kamu tertarik berkolaborasi, hubungi saya! 🚀', 'color: #64748b; font-size: 14px;');
  console.log('%c📧 adam.fadiansyah990@gmail.com', 'color: #2563eb; font-weight: bold;');
}

// ========================
// KEYBOARD SHORTCUTS
// ========================
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + K untuk toggle search (bisa dikembangkan)
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    console.log('Search shortcut triggered!');
  }
  
  // ESC untuk close mobile menu
  if (e.key === 'Escape' && navMenu.classList.contains('show')) {
    toggleMobileMenu();
  }
});

// ========================
// PRELOADER (OPTIONAL)
// ========================
window.addEventListener('load', () => {
  // Sembunyikan preloader jika ada
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 300);
  }
  
  // Tampilkan console message
  showConsoleMessage();
  
  // Initialize lazy loading
  lazyLoadImages();
  
  // Jalankan animasi pertama kali
  handleScrollAnimations();
});

// ========================
// PREVENT CONTEXT MENU (OPTIONAL - UNCOMMENT JIKA INGIN PROTECT)
// ========================
// document.addEventListener('contextmenu', (e) => {
//   e.preventDefault();
//   alert('Context menu disabled!');
// });

// ========================
// COPY PROTECTION (OPTIONAL - UNCOMMENT JIKA INGIN PROTECT)
// ========================
// document.addEventListener('copy', (e) => {
//   e.preventDefault();
//   alert('Copying is disabled!');
// });

// ========================
// PAGE VISIBILITY API
// ========================
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    console.log('User left the page');
    document.title = '👋 Comeback! - Portfolio Adam';
  } else {
    console.log('User returned to the page');
    document.title = 'Adam Fadiansyah S | Portfolio';
  }
});

// ========================
// PERFORMANCE MONITORING
// ========================
if ('performance' in window) {
  window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
  });
}

// ========================
// SERVICE WORKER (PWA - OPTIONAL)
// ========================
if ('serviceWorker' in navigator) {
  // Uncomment untuk enable PWA
  // window.addEventListener('load', () => {
  //   navigator.serviceWorker.register('/sw.js')
  //     .then(reg => console.log('✅ Service Worker registered'))
  //     .catch(err => console.log('❌ Service Worker registration failed'));
  // });
}

// ========================
// EXPORT FUNCTIONS (JIKA PAKAI MODULE)
// ========================
// export { sayHello, toggleMobileMenu, validateEmail };

// ========================
// INIT ON DOM READY
// ========================
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Portfolio initialized!');
  
  // Set initial active menu
  setActiveMenu();
  
  // Initial scroll animations
  handleScrollAnimations();
});