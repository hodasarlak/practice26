import { useState } from "react";
import { MusicContext } from "./Context";
import {songs} from "../../utils/song"

const MusicProvider = ({ children }) => {
  const [song] = useState(songs);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);

  const selectSong = (selectedSong) => {
    setCurrentSong(selectedSong);
    setIsPlaying(true);
  }

  const play = () => {
    setIsPlaying(true);
  }

  const pause = () => {
    setIsPlaying(false);
  }
 
  return (
    <MusicContext value={{
      song, 
      currentSong, 
      isPlaying, 
      play, 
      pause, 
      selectSong
    }}>
      {children}
    </MusicContext>
  );
};

export default MusicProvider;