import { Navbar, Welcome, Dock } from "#components";
import { WindowProvider } from "#store/windowStore.jsx";
import {
  Finder,
  Safari,
  Terminal,
  Contact,
  Resume,
  Photos,
  TxtFile,
  ImgFile,
} from "#windows";

const App = () => {
  return (
    <WindowProvider>
      <main>
        <Navbar />
        <Welcome />
        <Finder />
        <Safari />
        <Terminal />
        <Contact />
        <Resume />
        <Photos />
        <TxtFile />
        <ImgFile />
        <Dock />
      </main>
    </WindowProvider>
  );
};

export default App;
