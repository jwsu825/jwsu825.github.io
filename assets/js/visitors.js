// This public key identifies the homepage counter, never an individual visitor.
const key = '6286ce7f73aa55f30530af6a';
const flag = 'counted-' + key;

async function updateCount() {
  if (localStorage.getItem(flag) === '1') return;
  const response = await fetch(`https://countapi.mileshilliard.com/api/v1/hit/${key}`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    cache: 'no-store',
    signal: AbortSignal.timeout(6000)
  });
  if (!response.ok) return;

  const { value } = await response.json();
  const total = Number(value);
  if (!Number.isSafeInteger(total) || total < 1) return;
  localStorage.setItem(flag, '1');
}

async function countVisitor() {
  if (location.origin !== 'https://jwsu825.github.io' || location.pathname !== '/') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  // Serialize first visits from tabs opened together in the same browser.
  if (navigator.locks) await navigator.locks.request(flag, updateCount);
  else await updateCount();
}

countVisitor().catch(() => {
  // Skip counting if storage or the counting service is unavailable.
});
