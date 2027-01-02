import { type ReactElement, useState, useLayoutEffect } from 'react';
import { motion } from 'motion/react';
let homepageIntroPlayed=false;
export const Homepage=({}):ReactElement=>{
  const [intro]=useState(()=>homepageIntroPlayed?false:true);
  useLayoutEffect(()=>{homepageIntroPlayed=true;},[]);
  return<>
    <motion.header>
      <motion.div
        transition={{duration:2,delay:intro?.25:0}}
        initial={intro?{opacity:1}:false}
        animate={{opacity:0}}
        className='fadeIn'></motion.div>
      <motion.span className='subtitle'>Gravrust Client</motion.span>
      <motion.h1>Play pkSmp.org</motion.h1>
      <motion.p>
        No rules. No resets. Jump into the anarchy server and leave your mark on the world.
      </motion.p>
      <motion.button>Play</motion.button>
      <motion.div
        className='bg'
        initial={intro?{filter:'blur(10px)',scale:1.25}:false}
        animate={{filter:'blur(0px)',scale:1}}
        transition={{duration:3,ease:"easeOut"}}></motion.div>
    </motion.header>
  </>;
}