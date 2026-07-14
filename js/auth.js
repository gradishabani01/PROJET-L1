import{read,write,uid}from'./storage.js';

import{currentUser}from'./session.js';

if(currentUser())location.href='catalogue.html';

const form=document.querySelector('form');
const message=document.querySelector('#message');

const say=(text,ok=false)=>{message.textContent=text;
message.className=`notice ${ok?'success':''}`};

if(form?.id==='register-form')form.onsubmit=e=>{e.preventDefault();
const d=Object.fromEntries(new FormData(form));
const users=read('users');
if(users.some(u=>u.email===d.email))return say('Cette adresse e-mail est déjà utilisée.');
users.push({id:uid('usr'),name:d.name,email:d.email,phone:d.phone,password:d.password});
write('users',users);
alert('Compte créé avec succès. Vous allez maintenant vous connecter.');
location.href='login.html'};

if(form?.id==='login-form')form.onsubmit=e=>{e.preventDefault();
const d=Object.fromEntries(new FormData(form));
const user=read('users').find(u=>u.email===d.email&&u.password===d.password);
if(!user)return say('E-mail ou mot de passe incorrect.');
write('session',{id:user.id,name:user.name,email:user.email});
location.href='catalogue.html'};

