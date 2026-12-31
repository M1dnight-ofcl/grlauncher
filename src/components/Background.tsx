import "../styles/Background.scss";
import { type ReactElement } from 'react';
import { motion } from 'motion/react';
import { useAtom } from "jotai";
import { backgroundAtom } from "../store";
export const Background=({}):ReactElement=>{
  const[bg,setBg]=useAtom(backgroundAtom);
  return<motion.div className="background" style={{background:`url("${bg}")`}}></motion.div>;
};