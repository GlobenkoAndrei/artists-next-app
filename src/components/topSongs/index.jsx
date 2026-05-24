"use client"
import DoubleTitle from "../DoubleTitle";
import "./style.css"
import { useSelector } from "react-redux";

function TopSongs() {
   const artistData = useSelector((state) => state.topSongs);

   return (
      <div className="container">

         <div className="top-songs">
            <DoubleTitle
               word_1={'top'}
               word_2={'songs'}
            />
            {artistData.top_songs.map(song => (
               <div className="song" key={song.song_name}>
                  <div className="song__place">
                     {song.top_place < 10 ? `0${song.top_place}` : song.top_place}
                  </div>
                  <div className="song__name">{song.song_name}</div>
                  <div className="song__year">{song.year}</div>
                  <div className="song__album">{`( ${song.album} )`}</div>
               </div>
            ))}
         </div>
      </div>
   );
}

export default TopSongs;