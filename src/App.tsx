import { useState, type ReactElement } from 'react';
import "./App.scss";
import { Helmet } from "react-helmet";
const App=({}):ReactElement=>{
  return<>
    <Helmet>
      <meta charSet="utf-8"/>
      <title>pkSmp launcher</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      {/* <link rel="icon" type="image/svg+xml" href="/favicon.svg"/> */}
    </Helmet>
  </>;
};
export default App;