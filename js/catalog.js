import { read, seed } from './storage.js';
import { updateNav } from './session.js';

seed();
updateNav();

const grid = document.querySelector('#catalog');

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

const items = read('items');

grid.innerHTML = items.length
  ? items.map((item) => `
      <article class="item-card">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
        <div class="content">
          <h2>${escapeHtml(item.name)}</h2>
          <div class="meta">
            ${escapeHtml(item.category)} · ${item.price ? `${escapeHtml(item.price)} CDF` : 'Prix sur demande'}
          </div>
          <div class="availability ${item.quantity ? '' : 'no'}">
            ${item.quantity ? `${item.quantity} disponible(s)` : 'Indisponible'}
          </div>
          <div class="meta">
            Dépôt : ${escapeHtml(item.ownerName)}<br>
            Contact : ${escapeHtml(item.phone)}
          </div>
          ${item.quantity
            ? `<a class="button" href="reservation.html?id=${encodeURIComponent(item.id)}">Réserver</a>`
            : '<button class="button" disabled>Indisponible</button>'}
        </div>
      </article>
    `).join('')
  : '<p>Aucun matériel publié pour le moment.</p>';
