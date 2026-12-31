/** Homepage scrolling: underlines the navbar tab of the section on screen, and lets each
    section below the first screen fade in once. Without this script everything is visible. */
export function followSections() {
  const sections = [...document.querySelectorAll<HTMLElement>('[data-section]')];
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-tab]')];
  const top = (el: HTMLElement) => el.getBoundingClientRect().top;

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // A section that a link points into stays put, so the page lands in the right place.
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    for (const section of sections) {
      const heading = section.querySelector<HTMLElement>('.reveal') ?? section;
      if (top(heading) >= innerHeight && !section.contains(target)) section.dataset.reveal = 'wait';
    }
  }
  const reveal = (section: HTMLElement) => {
    if (section.dataset.reveal === 'wait') section.dataset.reveal = 'in';
  };

  const update = () => {
    const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current: HTMLElement | undefined;
    for (const section of sections) {
      if (atEnd || top(section) < innerHeight * 0.75) reveal(section);
      if (atEnd || (scrollY > 0 && top(section) <= innerHeight * 0.4)) current = section;
    }
    for (const link of links) {
      if (link.dataset.tab === current?.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  // Keyboard focus can land in a section before it has scrolled far enough into view.
  document.addEventListener('focusin', (event) => {
    const section = (event.target as HTMLElement).closest<HTMLElement>('[data-section]');
    if (section) reveal(section);
  });
  update();
}
