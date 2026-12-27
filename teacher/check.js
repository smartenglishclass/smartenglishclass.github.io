// A phone with an older student app may show that app at the teacher's address. This starts the new version and opens the right page.
(async () => {
  const sw = navigator.serviceWorker, reg = sw && await sw.getRegistration('../'); if (!reg) return;
  await reg.update().catch(() => {}); const next = reg.waiting || reg.installing; if (!next) return;
  if (next.state !== 'installed') await new Promise(ok => next.addEventListener('statechange', () => next.state === 'installed' && ok()));
  sw.addEventListener('controllerchange', () => location.reload(), { once: true }); next.postMessage('use');
})();
