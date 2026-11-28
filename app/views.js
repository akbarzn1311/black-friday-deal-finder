// Deal Beacon — the views: how one deal is drawn as a card, and how the
// "is it really a deal" verdict is shown. No data lives here; it comes in.

import { CHECKED_AT, discountOf, priceOf, savedOf } from './data.js';

/** The verdict badge: label and short meaning for each verdict. */
const VERDICTS = {
  'new-low': { label: 'NEW LOW', note: 'Lowest price seen' },
  strong: { label: 'STRONG DEAL', note: 'A big genuine cut' },
  routine: { label: 'ROUTINE', note: 'An ordinary discount' },
};

/** Escape text so a deal's name or source cannot break the page. */
export function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** One deal as a card. The store link opens the store; the source and the
 *  check time say where and when the price was read. */
export function dealCard(deal) {
  const v = VERDICTS[deal.verdict];
  const pct = discountOf(deal);
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="verdict verdict-${esc(deal.verdict)}" title="${esc(v.note)}">${esc(v.label)}</span>
    </div>
    <h3 class="card-name">${esc(deal.name)}</h3>
    <p class="card-cat">${esc(deal.category)}</p>
    <div class="card-prices">
      <span class="sale">${priceOf(deal.sale)}</span>
      <span class="usual">${priceOf(deal.usual)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <p class="card-save">You save ${priceOf(savedOf(deal))}</p>
    <p class="card-evidence">${esc(deal.evidence)}</p>
    <p class="card-meta">Checked ${esc(CHECKED_AT)} · Source: ${esc(deal.source)}</p>
    <a class="card-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
  </article>`;
}

/** The summary line above the grid: the best cut and the total saved. (The
 *  "N of 32 deals" count is shown beside it, so it is not repeated here.) */
export function summaryLine(deals) {
  if (deals.length === 0) return 'No deals match those filters. Try clearing the search or a filter.';
  const best = deals.reduce((a, b) => (discountOf(b) > discountOf(a) ? b : a), deals[0]);
  const total = deals.reduce((sum, d) => sum + savedOf(d), 0);
  return `best cut ${discountOf(best)}% off (${esc(best.name)}) · ${priceOf(total)} saved in total`;
}
