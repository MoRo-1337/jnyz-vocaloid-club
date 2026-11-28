const navigationLinks = document.querySelectorAll('.main-nav a');
const sections = document.querySelectorAll('#school, #club');

if ('IntersectionObserver' in window) {
  const visibleSections = new Set();

  const updateNavigation = () => {
    const activeSection = Array.from(sections).reverse().find((section) => visibleSections.has(section.id));

    navigationLinks.forEach((link) => {
      if (activeSection && link.hash === `#${activeSection.id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        visibleSections.add(entry.target.id);
      } else {
        visibleSections.delete(entry.target.id);
      }
    });

    updateNavigation();
  }, { rootMargin: '-150px 0px -144px 0px', threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));
}
