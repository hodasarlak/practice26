import List from "./components/musci/List";
import Player from "./components/musci/Player";
import MusicProvider from "./context/Song/Provider";


const App = () => {
  return (
    <div className="bg-gray-800 min-h-screen">
      <MusicProvider>
        <List />
        <Player />
      </MusicProvider>
    </div>
  );
};

export default App;
