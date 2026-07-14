const KEYS={users:'eventloc_users',items:'eventloc_items',reservations:'eventloc_reservations',session:'eventloc_session'};

export const read=(key,fallback=[])=>JSON.parse(localStorage.getItem(KEYS[key]))??fallback;

export const write=(key,value)=>localStorage.setItem(KEYS[key],JSON.stringify(value));

export const uid=prefix=>`${prefix}_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;

export function seed(){const saved=read('items');
if(saved.length){const updated=saved.map(item=>item.ownerId==='demo'?{...item,ownerName:'Dépôt Kin Plaza',phone:'+243 81 000 0000',address:'Kinshasa, Gombe'}:item);
write('items',updated);
return}write('items',[{id:'mat_demo1',ownerId:'demo',ownerName:'Dépôt Kin Plaza',name:'Pack de 50 chaises blanches',category:'Mobilier',quantity:50,description:'Chaises pliantes propres, parfaites pour mariage et réception.',price:'12000',phone:'+243 81 000 0000',address:'Kinshasa, Gombe',image:'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80'},{id:'mat_demo2',ownerId:'demo',ownerName:'Dépôt Kin Plaza',name:'Enceinte de sonorisation',category:'Sonorisation',quantity:2,description:'Enceinte active pour vos soirées et conférences.',price:'65000',phone:'+243 81 000 0000',address:'Kinshasa, Gombe',image:'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=80'}])}
