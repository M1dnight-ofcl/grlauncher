import { atom } from "jotai";
import type { grclients } from "./clients";
export const backgroundAtom=atom<string|Blob|null>(`/backgrounds/${Math.floor(Math.random()*17)+1}.png`);
export const accentColorAtom=atom<string>("#ffffff");
export const clients=atom<grclients.Client[]>([
  {
    clientName:"Gravrust",
    mcVersionNumber:[26,4,1,],
    clientBuild:1,
    buildDate:new Intl.DateTimeFormat(),
    isVerified:true,
  },
]);