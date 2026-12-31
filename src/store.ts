import { atom } from "jotai";
export const backgroundAtom=atom<string|Blob|null>(`/backgrounds/${Math.floor(Math.random()*18)+1}.png`);