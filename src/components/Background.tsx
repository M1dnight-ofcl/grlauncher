import "../styles/Background.scss";
import { type ReactElement } from 'react';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAtom } from "jotai";
import { backgroundAtom, accentColorAtom } from "../store";
import MeteorShower from './MeteorShower';
export const Background=({}):ReactElement=>{
  const[bg]=useAtom(backgroundAtom);
  const[accent,setAccent]=useAtom(accentColorAtom);
  const[displayUrl,setDisplayUrl]=useState<string>("");
  useEffect(()=>{
    let url="";
    let revoke="";
    if(bg instanceof Blob){
      url=URL.createObjectURL(bg);
      revoke=url;
    }else if(typeof bg==="string"){
      url=bg;
    }
    setDisplayUrl(url);
    if(!url) return;
    const img=new Image();
    img.crossOrigin="anonymous";
    img.src=url;
    img.onload=()=>{
      try{
        const canvas=document.createElement("canvas");
        const ctx=canvas.getContext("2d");
        if(!ctx) return;
        ctx.imageSmoothingEnabled=true;
        ctx.drawImage(img,0,0,1,1);
        const data=ctx.getImageData(0,0,1,1).data;
        const hex="#"+((1<<24)+(data[0]<<16)+(data[1]<<8)+data[2]).toString(16).slice(1);
        setAccent(hex);
      }catch{}
    };
    return()=>{if(revoke) URL.revokeObjectURL(revoke);};
  },[bg,setAccent]);
  return<motion.div 
    transition={{duration:3,delay:.15}}
    initial={{opacity:0,scale:1.35,filter:"blur(2rem)"}}
    animate={{opacity:1,scale:1,filter:"blur(0)"}}
    className="background">
      {displayUrl&&<div aria-hidden="true" style={{
        position:"absolute",
        inset:0,
        backgroundImage:`url("${displayUrl}")`,
        filter:"blur(12px)",
        transform:"scale(1.1)"}}/>}
      <div style={{position:"absolute",inset:0}}>
        <MeteorShower 
          accentColor={accent}
          theme="dark"
          backgroundColor="transparent"
          height="100%"
          minHeight={0}
          meteorCount={700}
          starCount={800}
          brightness={1.8}
          tailLength={0.7}
          meteorSize={1.4}
          showCornerGlow={true}/>
      </div>
  </motion.div>;
};