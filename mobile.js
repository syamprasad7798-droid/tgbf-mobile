const root = new URL('./',import.meta.url);
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(new URL('sw.js',root));
}
// Preserve bookmarked screens from the original hash-based mobile app.
if (location.pathname === root.pathname) {
  const legacy = location.hash.slice(1);
  if (/^(membership|events|contact|committees(?:\/[a-z0-9-]+)?)$/.test(legacy)) {
    location.replace(new URL(legacy+'/',root));
  }
}
