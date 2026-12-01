const KEY = "mana-badi-session";
export function getSession(){ try{return JSON.parse(sessionStorage.getItem(KEY)||"null");}catch{return null;} }
export function setSession(value){ sessionStorage.setItem(KEY,JSON.stringify(value)); }
export function clearSession(){ sessionStorage.removeItem(KEY); }
