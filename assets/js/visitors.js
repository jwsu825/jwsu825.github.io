// This public key identifies the homepage counter, never an individual visitor.
const key = '6286ce7f73aa55f30530af6a';
const flag = 'counted-' + key;
const counter = document.getElementById('visitor-count');

async function updateCount() {
  const counted = localStorage.getItem(flag) === '1';
  const action = counted ? 'get' : 'hit';
  const response = await fetch(`https://countapi.mileshilliard.com/api/v1/${action}/${key}`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    cache: 'no-store',
    signal: AbortSignal.timeout(6000)
  });
  if (!response.ok) return;

  const { value } = await response.json();
  const total = Number(value);
  if (!Number.isSafeInteger(total) || total < 1) return;
  if (!counted) localStorage.setItem(flag, '1');
  counter.querySelector('span').textContent =
    total.toLocaleString('en-US') + (total === 1 ? ' visitor' : ' visitors');
  counter.hidden = false;
}

async function countVisitor() {
  if (!counter || location.origin !== 'https://jwsu825.github.io') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  // Serialize first visits from tabs opened together in the same browser.
  if (navigator.locks) await navigator.locks.request(flag, updateCount);
  else await updateCount();
}

countVisitor().catch(() => {
  // Leave the counter hidden if storage or the counting service is unavailable.
});
