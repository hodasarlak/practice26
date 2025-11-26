import { MusicContext } from "../../context/Song/Context";
import { useContext } from "react";

const Player = () => {
  const { currentSong, isPlaying, pause, play } = useContext(MusicContext); // اصلاح: paues به pause

  if (!currentSong) {
    return (
      <div className="text-blue-200 font-bold text-center">
        <p>"لطفا آهنگ را انتخاب کنید"</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-700 p-3  m-2 rounded-2xl  flex justify-around">
      <div >
        <p className="text-amber-200 font-bold">{currentSong.title}</p>
        <p className="text-amber-100">{currentSong.artist}</p>
      </div>

      {isPlaying ? (
        <button onClick={pause} className="bg-gray-300 p-2 rounded m-2  text-red-00">
          Stop
        </button>
      ) : (
        <button onClick={play} className="bg-gray-300 p-2 rounded m-2">
          Play
        </button>
      )}

    </div>
  );
};

export default Player;
