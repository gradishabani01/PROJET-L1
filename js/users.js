import{read,write}from'./storage.js';

export const getUserById=id=>read('users').find(user=>user.id===id);

export const saveUsers=users=>write('users',users);

