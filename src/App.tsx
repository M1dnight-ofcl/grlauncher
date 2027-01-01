import { type ReactElement } from 'react';
import "./App.scss";
import { Tabs } from '@base-ui/react/tabs';
import { Helmet } from "react-helmet";
import { motion } from 'motion/react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faGear, faHomeAlt } from "@fortawesome/free-solid-svg-icons"
import { Background } from './components/Background';
const App=({}):ReactElement=>{
  return<>
    <Helmet>
      <meta charSet="utf-8"/>
      <title>pkSmp launcher</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <link rel="icon" type="image/svg+xml" href="/logo.png"/>
    </Helmet>
    <Tabs.Root orientation='vertical' className="TabRoot" defaultValue={"home"}>
      <Tabs.List className="TabSidebar">
        <motion.div className="TabButton logo">
          <motion.span className='icon'></motion.span>
          <motion.span className='title'>Gravrust Launcher</motion.span>
        </motion.div>
        <Tabs.Tab className="TabButton" value="home">
          <motion.span className='icon'>
            <FontAwesomeIcon className='fai' icon={faHomeAlt} />
          </motion.span>
          <motion.span className='title'>Home</motion.span>
        </Tabs.Tab>
        <Tabs.Tab className="TabButton" value="settings">
          <motion.span className='icon'>
            <FontAwesomeIcon className='fai' icon={faGear} />
          </motion.span>
          <motion.span className='title'>Settings</motion.span>
        </Tabs.Tab>
        <Tabs.Indicator className="Indicator"/>
      </Tabs.List>
      <motion.div className='PanelViewport'>
        <Tabs.Panel className="Home TabPanel" value="home">
          <motion.header>
            <motion.div 
              transition={{duration:2,delay:.25}}
              initial={{opacity:1}}
              animate={{opacity:0}}
              className='fadeIn'></motion.div>
            <motion.span className='subtitle'>Gravrust Client</motion.span>
            <motion.h1>Join pkSmp.org</motion.h1>
            <motion.p>
              No rules. No resets. Jump into the anarchy server and leave your mark on the world.
            </motion.p>
            <motion.button>Join</motion.button>
            <motion.div 
              className='bg' 
              initial={{filter:'blur(10px)',scale:1.25}}
              animate={{filter:'blur(0px)',scale:1}}
              transition={{duration:3,ease:"easeOut"}}></motion.div>
          </motion.header>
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