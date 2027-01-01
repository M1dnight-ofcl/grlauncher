import { type ReactElement } from 'react';
import "./App.scss";
import { Tabs } from '@base-ui/react/tabs';
import { Helmet } from "react-helmet";
import { motion } from 'motion/react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHome, faHomeAlt } from "@fortawesome/free-solid-svg-icons"
import { Background } from './components/Background';
const App=({}):ReactElement=>{
  return<>
    <Helmet>
      <meta charSet="utf-8"/>
      <title>pkSmp launcher</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <link rel="icon" type="image/svg+xml" href="/logo.png"/>
    </Helmet>
    <Tabs.Root className="TabRoot" defaultValue={"home"}>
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
        <Tabs.Indicator className="Indicator"/>
      </Tabs.List>
      <Tabs.Panel className="TabPanel" value="home">

      </Tabs.Panel>
    </Tabs.Root>
    <Background/>
  </>;
};
export default App;