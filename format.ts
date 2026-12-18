export const money=(n:number|string)=>Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const hour=(v:string)=>new Date(v).toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'});
export const day=(v:string)=>new Date(v).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'});
