import{read,write}from'./storage.js';
import{requireAuth,updateNav}from'./session.js';

const user=requireAuth();
if(user){updateNav();
const list=document.querySelector('#list');
const render=()=>{const mine=read('items').filter(i=>i.ownerId===user.id);
list.innerHTML=mine.length?mine.map(i=>`<article class="list-item"><h3>${i.name}</h3><p class="muted">${i.quantity} disponible(s) · ${i.category}<br>${i.description}</p><button class="button small delete" data-id="${i.id}">Supprimer</button></article>`).join(''):'<p>Vous n’avez pas encore publié de matériel.</p>';
document.querySelectorAll('.delete').forEach(b=>b.onclick=()=>{if(confirm('Supprimer cette publication ?')){write('items',read('items').filter(i=>i.id!==b.dataset.id));
render()}})};
render()}
