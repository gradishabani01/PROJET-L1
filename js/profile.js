import{read,write}from'./storage.js';

import{requireAuth,updateNav}from'./session.js';


const user=requireAuth();

if(user){
  updateNav();

  const stored=read('users').find(u=>u.id===user.id);

  document.querySelector('#user-name').textContent=stored.name;

  document.querySelector('#user-email').textContent=stored.email;

  document.querySelector('#user-phone').textContent=stored.phone||'Non renseigné';

  const form=document.querySelector('#edit-form');

  form.name.value=stored.name;
form.phone.value=stored.phone||'';

  document.querySelector('#edit-toggle').onclick=()=>form.classList.toggle('hidden');

  form.onsubmit=e=>{e.preventDefault();
const data=Object.fromEntries(new FormData(form));
const users=read('users').map(u=>u.id===user.id?{...u,...data}:u);
write('users',users);
write('session',{...user,name:data.name});
location.reload()};

  const published=read('items').filter(item=>item.ownerId===user.id);

  document.querySelector('#published-list').innerHTML=published.length?published.map(item=>`<article class="list-item"><h3>${item.name}</h3><p class="muted">${item.quantity} disponible(s) · ${item.category}</p></article>`).join(''):'<p class="muted">Aucun matériel publié.</p>';

  const reserved=read('reservations').filter(reservation=>reservation.userId===user.id);

  document.querySelector('#reserved-list').innerHTML=reserved.length?reserved.map(reservation=>`<article class="list-item"><h3>${reservation.itemName}</h3><p class="muted">${reservation.quantity} unité(s) · livraison le ${new Date(reservation.deliveryDate+'T00:00:00').toLocaleDateString('fr-FR')}</p><p class="status">${reservation.status.replace('_',' ')}</p>${reservation.status==='en_attente'?`<button class="button small cancel-reservation" data-id="${reservation.id}">Annuler la réservation</button>`:''}</article>`).join(''):'<p class="muted">Aucun matériel réservé.</p>';

  document.querySelectorAll('.cancel-reservation').forEach(button=>button.onclick=()=>{
    if(!confirm('Voulez-vous annuler cette réservation ?'))return;

    const reservations=read('reservations');
const reservation=reservations.find(r=>r.id===button.dataset.id&&r.userId===user.id);

    if(!reservation||reservation.status!=='en_attente')return;

    reservation.status='annulée';
write('reservations',reservations);

    const items=read('items');
const item=items.find(i=>i.id===reservation.itemId);

    if(item){item.quantity+=reservation.quantity;
write('items',items)}
    location.reload();

  });

}
