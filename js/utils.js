export const formatDate=value=>new Date(`${value}T00:00:00`).toLocaleDateString('fr-FR');

export const withinSevenDays=value=>{const day=new Date(`${value}T00:00:00`);
const today=new Date();
today.setHours(0,0,0,0);
const end=new Date(today);
end.setDate(end.getDate()+7);
return day>=today&&day<=end};

