// Scripts in a template are inert. Load them in order, independently of any
// delayed Studio script in the browser's ordered execution queue.
(() => {
  const root = document.documentElement;
  const classic = document.getElementById('classic-scripts');
  const cinema = document.getElementById('cinema-scripts');
  function activate(template) {
    const tags = Array.from(template.content.querySelectorAll('script[src]'));
    function next() {
      const tag = tags.shift();
      if (!tag) return;
      const node = document.createElement('script');
      node.async = true;
      node.onload = next;
      node.onerror = () => {
        if (cinema && template === classic && new URL(tag.src, location.href).pathname === '/assets/glass/start.js') {
          activate(cinema);
        } else next();
      };
      node.src = tag.src;
      document.head.append(node);
    }
    next();
  }
  // On a timeout keep the document the visitor has already started reading.
  // Only an explicit legacy navigation should start the older gallery.
  activate(cinema && root.dataset.studio !== 'legacy' ? cinema : classic);
})();
