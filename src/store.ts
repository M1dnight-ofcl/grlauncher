import { atom } from "jotai";
export const backgroundAtom=atom<string|Blob|null>(`/backgrounds/${Math.floor(Math.random()*19)+1}.png`);