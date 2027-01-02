import { atom } from "jotai";
import { atomWithStorage } from "jotai/vanilla/utils";
import type { grclients } from "./clients";
let dbPromise:Promise<IDBDatabase>|null=null;
function openDB():Promise<IDBDatabase>{if(dbPromise)return dbPromise;dbPromise=new Promise((resolve,reject)=>{if(typeof indexedDB==="undefined"){reject(new Error("no idb"));return;}const r=indexedDB.open("grlauncher",1);r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains("kv"))db.createObjectStore("kv",{keyPath:"key"});};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});return dbPromise;}
const idbStorage={getItem:async (key:string,initialValue:grclients.Client[])=>{try{const db=await openDB();return await new Promise<grclients.Client[]>((resolve)=>{const tx=db.transaction("kv","readonly");const r=tx.objectStore("kv").get(key);r.onsuccess=()=>resolve(r.result?r.result.value:initialValue);r.onerror=()=>resolve(initialValue);});}catch{return initialValue;}},setItem:async (key:string,newValue:grclients.Client[])=>{try{const db=await openDB();const tx=db.transaction("kv","readwrite");tx.objectStore("kv").put({key,value:newValue});await new Promise<void>((resolve,reject)=>{tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});}catch{}},removeItem:async (key:string)=>{try{const db=await openDB();const tx=db.transaction("kv","readwrite");tx.objectStore("kv").delete(key);await new Promise<void>((resolve)=>{tx.oncomplete=()=>resolve();tx.onerror=()=>resolve();});}catch{}}};
export const backgroundAtom=atom<string|Blob|null>(`/backgrounds/${Math.floor(Math.random()*17)+1}.png`);
export const accentColorAtom=atom<string>("#ffffff");
export const clients=atomWithStorage<grclients.Client[]>("clients",[
  {
    clientName:"Gravrust 26.4.1-1",
    mcVersionNumber:[26,4,1,],
    clientBuild:1,
    buildDate:new Date(),
    isVerified:true,
  },
],idbStorage,{getOnInit:true});