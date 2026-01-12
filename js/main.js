/**
 * Blueprint Documentation - JavaScript Utilities
 * Handles mobile navigation, accordions, tabs, and smooth scrolling
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initMobileNav();
  initAccordions();
  initTabs();
  initSmoothScroll();
  initSidebarToggle();
});

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMain = document.querySelector('.nav-main');

  if (mobileMenuBtn && navMain) {
    mobileMenuBtn.addEventListener('click', function() {
      navMain.classList.toggle('active');

      // Update aria-expanded
      const isExpanded = navMain.classList.contains('active');
      mobileMenuBtn.setAttribute('aria-expanded', isExpanded);

      // Toggle icon
      const icon = mobileMenuBtn.querySelector('svg');
      if (icon) {
        if (isExpanded) {
          icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>';
        } else {
          icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
        }
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!mobileMenuBtn.contains(e.target) && !navMain.contains(e.target)) {
        navMain.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navMain.classList.contains('active')) {
        navMain.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.focus();
      }
    });
  }
}

/**
 * Accordion Functionality
 */
function initAccordions() {
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');

  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const accordionItem = this.closest('.accordion-item');
      const isActive = accordionItem.classList.contains('active');

      // Close all other accordions in the same group (optional - remove for multi-open)
      const accordion = accordionItem.closest('.accordion');
      if (accordion && accordion.dataset.singleOpen === 'true') {
        accordion.querySelectorAll('.accordion-item.active').forEach(item => {
          if (item !== accordionItem) {
            item.classList.remove('active');
            item.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
          }
        });
      }

      // Toggle current accordion
      accordionItem.classList.toggle('active');
      this.setAttribute('aria-expanded', !isActive);
    });

    // Keyboard support
    trigger.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });
}

/**
 * Tabs Functionality
 */
function initTabs() {
  const tabsContainers = document.querySelectorAll('.tabs');

  tabsContainers.forEach(tabContainer => {
    const triggers = tabContainer.querySelectorAll('.tab-trigger');
    const contents = tabContainer.querySelectorAll('.tab-content');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', function() {
        const targetId = this.dataset.tab;

        // Remove active from all triggers and contents
        triggers.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));

        // Add active to clicked trigger and corresponding content
        this.classList.add('active');
        const targetContent = tabContainer.querySelector(`[data-tab-content="${targetId}"]`);
        if (targetContent) {
          targetContent.classList.add('active');
        }

        // Update ARIA attributes
        triggers.forEach(t => t.setAttribute('aria-selected', 'false'));
        this.setAttribute('aria-selected', 'true');
      });

      // Keyboard navigation for tabs
      trigger.addEventListener('keydown', function(e) {
        const triggersArray = Array.from(triggers);
        const currentIndex = triggersArray.indexOf(this);
        let newIndex;

        switch (e.key) {
          case 'ArrowLeft':
            e.preventDefault();
            newIndex = currentIndex === 0 ? triggersArray.length - 1 : currentIndex - 1;
            triggersArray[newIndex].focus();
            triggersArray[newIndex].click();
            break;
          case 'ArrowRight':
            e.preventDefault();
            newIndex = currentIndex === triggersArray.length - 1 ? 0 : currentIndex + 1;
            triggersArray[newIndex].focus();
            triggersArray[newIndex].click();
            break;
          case 'Home':
            e.preventDefault();
            triggersArray[0].focus();
            triggersArray[0].click();
            break;
          case 'End':
            e.preventDefault();
            triggersArray[triggersArray.length - 1].focus();
            triggersArray[triggersArray.length - 1].click();
            break;
        }
      });
    });
  });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // Skip if it's just "#" or empty
      if (href === '#' || href === '') return;

      const targetElement = document.querySelector(href);

      if (targetElement) {
        e.preventDefault();

        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Update URL without jumping
        history.pushState(null, null, href);

        // Focus the target for accessibility
        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus();
      }
    });
  });
}

/**
 * Sidebar Toggle for Mobile
 */
function initSidebarToggle() {
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.querySelector('.sidebar');

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function() {
      sidebar.classList.toggle('active');
      const isExpanded = sidebar.classList.contains('active');
      this.setAttribute('aria-expanded', isExpanded);
    });
  }
}

/**
 * Toggle Switch Handler (for Feature Flags demo)
 */
function initToggles() {
  const toggles = document.querySelectorAll('.toggle input');

  toggles.forEach(toggle => {
    toggle.addEventListener('change', function() {
      const label = this.closest('.toggle-row')?.querySelector('.toggle-label');
      if (label) {
        label.textContent = this.checked ? 'Enabled' : 'Disabled';
      }
    });
  });
}

/**
 * Copy to Clipboard (for code blocks)
 */
function copyToClipboard(text, button) {
  navigator.clipboard.writeText(text).then(() => {
    const originalText = button.textContent;
    button.textContent = 'Copied!';
    button.classList.add('copied');

    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('copied');
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy:', err);
  });
}

/**
 * Utility: Debounce function for performance
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Active sidebar link based on scroll position
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');

  if (sections.length === 0 || sidebarLinks.length === 0) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          sidebarLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      rootMargin: '-20% 0px -80% 0px'
    }
  );

  sections.forEach(section => observer.observe(section));
}

// Initialize scroll spy after DOM load
document.addEventListener('DOMContentLoaded', initScrollSpy);
