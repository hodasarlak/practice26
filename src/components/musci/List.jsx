import { useContext } from "react";
import { MusicContext } from "../../context/Song/Context";
import { songs } from "../../utils/song";

const List = () => {
  const { isPlaying, currentSong  , selectSong} = useContext(MusicContext);

  return (
    <div className="p-2">
      <ul>
        {songs.map((item) => (
          <li onClick={ () => selectSong(item)} key={item.id} className="pb-2 flex items-center justify-between">
            <div><p className="text-white font-bold">{item.artist}</p>
            <p className="text-gray-500">{item.title}</p></div>
             {currentSong?.id === item.id && isPlaying  && (
              <span className="text-green-300 font-bold">playing...</span>
            ) }
          </li>
        ))}
      </ul>
    </div>
  );
};

export default List;
