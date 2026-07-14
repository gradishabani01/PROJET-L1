import{read,write,uid}from'./storage.js';
import{requireAuth,updateNav}from'./session.js';

const user=requireAuth();
if(user){updateNav();
const form=document.querySelector('form');
form.onsubmit=e=>{e.preventDefault();
const d=Object.fromEntries(new FormData(form));
const item={id:uid('mat'),ownerId:user.id,ownerName:user.name,name:d.name,category:d.category,quantity:Number(d.quantity),description:d.description,price:d.price,phone:d.phone,address:d.address,image:d.image||'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80'};
write('items',[...read('items'),item]);
location.href='mes-publications.html'}}
