import { atom } from "jotai";
export const backgroundAtom=atom<string|Blob|null>(`/backgrounds/${Math.floor(Math.random()*17)+1}.png`);
export const accentColorAtom=atom<string>("#ffffff");