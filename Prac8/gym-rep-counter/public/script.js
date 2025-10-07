let count = 0;

// Load counter on page load
async function fetchCount() {
  const res = await fetch('/api/counter');
  const data = await res.json();
  count = data.count;
  document.getElementById('count').innerText = count;
}

// Change count and save to server
async function updateCount(delta) {
  count += delta;
  document.getElementById('count').innerText = count;
  await fetch('/api/counter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ count })
  });
}

// Reset to zero
async function resetCount() {
  count = 0;
  document.getElementById('count').innerText = count;
  await fetch('/api/counter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ count })
  });
}

fetchCount();
