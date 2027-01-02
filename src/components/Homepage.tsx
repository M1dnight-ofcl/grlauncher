import { type ReactElement } from 'react';
import { motion } from 'motion/react';
export const Homepage=({}):ReactElement=>{
  return<>
    <motion.header>
      <motion.div 
        transition={{duration:2,delay:.25}}
        initial={{opacity:1}}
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
        initial={{filter:'blur(10px)',scale:1.25}}
        animate={{filter:'blur(0px)',scale:1}}
        transition={{duration:3,ease:"easeOut"}}></motion.div>
    </motion.header>
  </>;
}