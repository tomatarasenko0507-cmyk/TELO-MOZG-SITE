(() => {
  const banner = document.querySelector('.posture');
  const key = 'posture-announcement-dismissed';
  const close = banner.querySelector('button');
  close.onclick = () => {
    banner.hidden = true;
    try { sessionStorage.setItem(key, '1'); } catch { /* Storage is optional. */ }
  };
  try { banner.hidden = sessionStorage.getItem(key) === '1'; } catch { /* Private browsing. */ }
  close.hidden = false;
})();
