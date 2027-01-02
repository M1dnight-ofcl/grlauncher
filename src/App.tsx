import { type ReactElement, useState, useLayoutEffect } from 'react';
import "./App.scss";
import { Tabs } from '@base-ui/react/tabs';
import { Helmet } from "react-helmet";
import { motion } from 'motion/react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGear, faList, faPlay } from "@fortawesome/free-solid-svg-icons"
import { Background } from './components/Background';
import { Homepage } from './components/Homepage';
let sidebarIntroPlayed=false;
let panelViewportIntroPlayed=false;
const panelSfx={duration:.15,delay:.3};
const App=({}):ReactElement=>{
  const[sidebarInitial]=useState(()=>sidebarIntroPlayed?false:{x:"-100%",opacity:0,filter:"blur(1rem)"});
  const[panelInitial]=useState(()=>panelViewportIntroPlayed?false:{x:"100%",opacity:0,filter:"blur(1rem)"});
  useLayoutEffect(()=>{sidebarIntroPlayed=true;panelViewportIntroPlayed=true;},[]);
  return<>
    <Helmet>
      <meta charSet="utf-8"/>
      <title>pkSmp launcher</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <link rel="icon" type="image/svg+xml" href="/logo.png"/>
    </Helmet>
    <Tabs.Root orientation='vertical' className="TabRoot" defaultValue={"home"}>
      <Tabs.List render={<motion.div
        className="TabSidebar"
        transition={panelSfx}
        initial={sidebarInitial}
        animate={{x:0,opacity:1,filter:"blur(0)"}}
      />}>
        <motion.div className="TabButton logo">
          <motion.span className='icon'></motion.span>
          <motion.span className='title'>Gravrust Launcher</motion.span>
        </motion.div>
        <Tabs.Tab className="TabButton" value="home">
          <motion.span className='icon'>
            <FontAwesomeIcon className='fai' icon={faPlay} />
          </motion.span>
          <motion.span className='title'>Home</motion.span>
        </Tabs.Tab>
        <Tabs.Tab className="TabButton" value="versions">
          <motion.span className='icon'>
            <FontAwesomeIcon className='fai' icon={faList} />
          </motion.span>
          <motion.span className='title'>Versions</motion.span>
        </Tabs.Tab>
        <motion.div className="sbspacer"></motion.div>
        <Tabs.Tab className="Bottom TabButton" value="settings">
          <motion.span className='icon'>
            <FontAwesomeIcon className='fai' icon={faGear} />
          </motion.span>
          <motion.span className='title'>Settings</motion.span>
        </Tabs.Tab>
        <Tabs.Indicator className="Indicator"/>
      </Tabs.List>
      <motion.div 
        className='PanelViewport'
        transition={panelSfx}
        initial={panelInitial}
        animate={{x:0,opacity:1,filter:"blur(0)"}}>
          <Tabs.Panel className="Home TabPanel" value="home">
            <Homepage/>
          </Tabs.Panel>
          <Tabs.Panel className="Versions TabPanel" value="versions">
            <motion.h1>Versions</motion.h1>
          </Tabs.Panel>
          <Tabs.Panel className="Settings TabPanel" value="settings">
            <motion.h1>Settings</motion.h1>
          </Tabs.Panel>
      </motion.div>
    </Tabs.Root>
    <Background/>
  </>;
};
export default App;