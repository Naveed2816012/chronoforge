// On GitHub Pages the links point to the newest release of this site's own repository. On this PC they open the built files.
(() => {
  const { hostname, pathname } = location;
  const online = hostname.endsWith('.github.io');
  const repo = online && `https://github.com/${hostname.split('.')[0]}/${pathname.split('/')[1] || hostname}`;
  for (const a of document.querySelectorAll('[data-file]'))
    a.href = online ? `${repo}/releases/latest/download/${a.dataset.file}` : `../Engine/dist/${a.dataset.file}`;
  for (const a of document.querySelectorAll('[data-help]')) if (online) a.href = `${repo}/issues`;
})();
