import{read,write}from'./storage.js';
import{requireAuth,updateNav}from'./session.js';

const user=requireAuth();
if(user){updateNav();
const list=document.querySelector('#list');
const render=()=>{const mine=read('reservations').filter(r=>r.userId===user.id);
list.innerHTML=mine.length?mine.map(r=>`<article class="list-item"><h3>${r.itemName}</h3><p class="muted">Quantité : ${r.quantity} · Livraison : ${new Date(r.deliveryDate+'T00:00:00').toLocaleDateString('fr-FR')}</p><p class="status">Statut : ${r.status.replace('_',' ')}</p>${r.status==='en_attente'?`<button class="button small cancel" data-id="${r.id}">Annuler la réservation</button>`:''}</article>`).join(''):'<p>Vous n’avez pas encore effectué de réservation.</p>';
document.querySelectorAll('.cancel').forEach(b=>b.onclick=()=>{if(!confirm('Annuler cette réservation ?'))return;
const reservations=read('reservations');
const reservation=reservations.find(r=>r.id===b.dataset.id);
reservation.status='annulée';
write('reservations',reservations);
const items=read('items');
const item=items.find(i=>i.id===reservation.itemId);
if(item){item.quantity+=reservation.quantity;
write('items',items)}render()})};
render()}
