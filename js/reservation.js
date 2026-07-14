import{read,write,uid}from'./storage.js';
import{requireAuth,updateNav}from'./session.js';

const user=requireAuth();
if(user){updateNav();
const item=read('items').find(x=>x.id===new URLSearchParams(location.search).get('id'));
const box=document.querySelector('#reservation');
if(!item){box.innerHTML='<p class="notice">Matériel introuvable.</p>'}else{document.querySelector('#item-name').textContent=item.name;
document.querySelector('#available').textContent=item.quantity;
const date=document.querySelector('[name=deliveryDate]');
const today=new Date(),max=new Date();
max.setDate(today.getDate()+7);
date.min=today.toISOString().slice(0,10);
date.max=max.toISOString().slice(0,10);
document.querySelector('form').onsubmit=e=>{e.preventDefault();
const qty=Number(new FormData(e.currentTarget).get('quantity'));
if(qty<1||qty>item.quantity)return alert('La quantité demandée doit être disponible.');
const items=read('items');
const index=items.findIndex(x=>x.id===item.id);
items[index].quantity-=qty;
write('items',items);
write('reservations',[...read('reservations'),{id:uid('res'),itemId:item.id,itemName:item.name,ownerId:item.ownerId,userId:user.id,quantity:qty,deliveryDate:date.value,status:'en_attente',createdAt:new Date().toISOString()}]);
location.href='mes-reservations.html'}}}
