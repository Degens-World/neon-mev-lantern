const watchlist = [
  ['ETH/USDC corridor', '+0.84%', 'Warm'],
  ['WBTC bridge spread', '+1.12%', 'Hot'],
  ['Stablecoin edge', '+0.31%', 'Thin'],
  ['L2 exit queue', '+2.06%', 'Volatile']
];

const commentary = [
  'The harbor is loud tonight. Fast lanes are crowded, but one narrow channel remains open if you can keep execution disciplined.',
  'A clean route exists, yet the edge is fragile. The best captains wait for the water to clear before they commit.',
  'Search pressure is rising near the central docks. Any delay could turn a promising arb into a costly wake.'
];

const watchlistEl = document.getElementById('watchlist');
const commentaryEl = document.getElementById('commentary');

watchlistEl.innerHTML = watchlist
  .map(([name, edge, state]) => `<li><span class="tag">${name}</span><span>${edge} · ${state}</span></li>`)
  .join('');

let index = 0;
setInterval(() => {
  index = (index + 1) % commentary.length;
  commentaryEl.textContent = commentary[index];
}, 4500);
