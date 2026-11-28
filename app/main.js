// Deal Beacon — the app: search, filters and sorting over the deals, and
// rendering the grid. All state lives in one object; every control re-renders.

import { CHECKED_AT, DEALS, discountOf, savedOf } from './data.js';
import { dealCard, summaryLine } from './views.js';

const state = {
  query: '',
  category: 'All',
  store: 'All',
  minDiscount: 0,
  verdict: 'All',
  sort: 'discount',
};

const grid = document.getElementById('grid');
const summary = document.getElementById('summary');
const count = document.getElementById('count');

/** The deals that pass every current filter, in the chosen order. */
export function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (q !== '' && !`${d.name} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (state.verdict !== 'All' && d.verdict !== state.verdict) return false;
    if (discountOf(d) < state.minDiscount) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a),
    price: (a, b) => a.sale - b.sale,
    saved: (a, b) => savedOf(b) - savedOf(a),
    name: (a, b) => a.name.localeCompare(b.name),
  }[state.sort];
  return list.sort(by);
}

/** Fill a <select> with one option per value, keeping the current choice. */
function fillSelect(el, values) {
  const current = el.value;
  el.innerHTML = values.map((v) => `<option value="${v}">${v}</option>`).join('');
  if (values.includes(current)) el.value = current;
}

/** Read the URL hash (e.g. #category=Headphones&verdict=new-low) into the
 *  state, so a filtered view can be linked and shared. Unknown values are
 *  ignored; the page still works with no hash at all. */
function readHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  const category = params.get('category');
  if (category && DEALS.some((d) => d.category === category)) state.category = category;
  const store = params.get('store');
  if (store && DEALS.some((d) => d.store === store)) state.store = store;
  const verdict = params.get('verdict');
  if (verdict && ['new-low', 'strong', 'routine'].includes(verdict)) state.verdict = verdict;
  const min = Number(params.get('min'));
  if (Number.isFinite(min) && min > 0) state.minDiscount = min;
  const sort = params.get('sort');
  if (sort && ['discount', 'saved', 'price', 'name'].includes(sort)) state.sort = sort;
  const q = params.get('q');
  if (q) state.query = q;
}

/** Write the current filters back to the URL hash, so the view is linkable. */
function writeHash() {
  const params = new URLSearchParams();
  if (state.category !== 'All') params.set('category', state.category);
  if (state.store !== 'All') params.set('store', state.store);
  if (state.verdict !== 'All') params.set('verdict', state.verdict);
  if (state.minDiscount > 0) params.set('min', String(state.minDiscount));
  if (state.sort !== 'discount') params.set('sort', state.sort);
  if (state.query.trim() !== '') params.set('q', state.query.trim());
  const hash = params.toString();
  history.replaceState(null, '', hash === '' ? location.pathname : `#${hash}`);
}

/** Draw the grid and the summary from the current state. */
export function render() {
  const list = visibleDeals();
  grid.innerHTML = list.map(dealCard).join('');
  summary.textContent = summaryLine(list);
  count.textContent = `${list.length} of ${DEALS.length} deals`;
  writeHash();
}

/** Wire the controls to the state and render once. */
function init() {
  const categories = ['All', ...new Set(DEALS.map((d) => d.category))];
  const stores = ['All', ...new Set(DEALS.map((d) => d.store))];
  fillSelect(document.getElementById('category'), categories);
  fillSelect(document.getElementById('store'), stores);

  // A hash in the URL sets the starting filters; sync the controls to it.
  readHash();
  document.getElementById('search').value = state.query;
  document.getElementById('category').value = state.category;
  document.getElementById('store').value = state.store;
  document.getElementById('discount').value = String(state.minDiscount);
  document.getElementById('verdict').value = state.verdict;
  document.getElementById('sort').value = state.sort;

  document.getElementById('search').addEventListener('input', (e) => {
    state.query = e.target.value;
    render();
  });
  document.getElementById('category').addEventListener('change', (e) => {
    state.category = e.target.value;
    render();
  });
  document.getElementById('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    render();
  });
  document.getElementById('discount').addEventListener('change', (e) => {
    state.minDiscount = Number(e.target.value);
    render();
  });
  document.getElementById('verdict').addEventListener('change', (e) => {
    state.verdict = e.target.value;
    render();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    render();
  });
  document.getElementById('clear').addEventListener('click', () => {
    state.query = '';
    state.category = 'All';
    state.store = 'All';
    state.minDiscount = 0;
    state.verdict = 'All';
    state.sort = 'discount';
    document.getElementById('search').value = '';
    document.getElementById('category').value = 'All';
    document.getElementById('store').value = 'All';
    document.getElementById('discount').value = '0';
    document.getElementById('verdict').value = 'All';
    document.getElementById('sort').value = 'discount';
    render();
  });

  document.getElementById('checked-at').textContent = `All prices checked ${CHECKED_AT}.`;
  render();
}

init();
