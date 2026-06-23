/* Tiny inline-SVG helper. Drop <svg data-icon="home"></svg> anywhere in the page,
   include this script at the bottom, and it'll render a stroked icon.
   Add new icons to the ICONS object below. */
(function () {
  const ICONS = {
    home: 'M3 11l9-8 9 8M5 10v10h14V10',
    book: 'M4 4h7a3 3 0 0 1 3 3v13M20 4h-7a3 3 0 0 0-3 3v13M4 4v16h16V4',
    screen: 'M3 4h18v12H3zM8 20h8M12 16v4',
    folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    pencil: 'M14 4l6 6-12 12H2v-6z',
    cube: 'M12 3l9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9',
    wrench: 'M14.7 6.3a4 4 0 1 0 5 5l-2.3 2.3 3.5 3.5a2 2 0 0 1-2.8 2.8l-3.5-3.5L12.3 19a4 4 0 1 1-5-5L9.6 11.7',
    lightbulb: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12c1 1 2 2 2 4h4c0-2 1-3 2-4a7 7 0 0 0-4-12z',
    star: 'M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    sparkle: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
    logout: 'M16 17l5-5-5-5M21 12H9M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4',
    download: 'M12 3v12M7 11l5 5 5-5M4 21h16',
    document: 'M8 3h8l4 4v14H4V3zM14 3v6h6',
    play: 'M8 4l12 8-12 8z',
    link: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 1 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 1 0 7 7l1-1',
    arrow: 'M5 12h14M13 5l7 7-7 7',
    chevron: 'M9 6l6 6-6 6'
  };
  function render() {
    document.querySelectorAll('svg[data-icon]:not([data-rendered])').forEach(svg => {
      const name = svg.getAttribute('data-icon');
      const path = ICONS[name];
      if (!path) return;
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      if (!svg.classList.contains('icon')) svg.classList.add('icon');
      // support multi-segment paths separated by single spaces between letter commands
      const segments = path.split(/(?=M)/).filter(Boolean);
      svg.innerHTML = segments.map(d => `<path d="${d}"></path>`).join('');
      svg.setAttribute('data-rendered', '1');
    });
  }
  render();
  // also re-run if DOM changes
  if (window.MutationObserver) {
    new MutationObserver(render).observe(document.body, { childList: true, subtree: true });
  }
  window.renderIcons = render;
})();
