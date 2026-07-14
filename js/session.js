import{read,write}from'./storage.js';

export const currentUser=()=>read('session',null);

export function requireAuth(){if(!currentUser()){location.href='login.html';
return null}return currentUser()}
export function logout(){localStorage.removeItem('eventloc_session');
location.href='../index.html'}
export function updateNav(){const user=currentUser();
const nav=document.querySelector('nav');
if(!nav||!user)return;
nav.innerHTML=`<a href="catalogue.html">Catalogue</a><a href="profil.html">Mon profil</a><button class="button small" id="logout">Déconnexion</button>`;
document.querySelector('#logout').onclick=logout}
