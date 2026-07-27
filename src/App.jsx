import React from "react";
import { useState } from "react";
import "./app.scss";
import Dock from './Components/Dock'
import NavBar from "./Components/NavBar";
import MacWindow from './Components/windows/MacWindow'
import GitHub from "./Components/windows/GitHub";
import Note from './Components/windows/Note';
import Resume from "./Components/windows/Resume";
import Spotify from "./Components/windows/Spotify";
import Cli from "./Components/windows/Cli";

const App = () => {
  const [windowsState, setwindowsState] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false
  })
  return (
    <main>
      <NavBar />
      <Dock windowsState={windowsState} setwindowsState={setwindowsState} />

      {windowsState.github && <GitHub windowName="github" setwindowsState={setwindowsState} />}

      {windowsState.note && <Note windowName="note" setwindowsState={setwindowsState} />}

      {windowsState.resume && <Resume windowName="resume" setwindowsState={setwindowsState} />}

      {windowsState.spotify && <Spotify windowName="spotify" setwindowsState={setwindowsState} />}
      {/* <Cli /> */}
    </main>
  );
};

export default App;