import { useSelector } from "react-redux";
import './style.css'

function Albums() {
   const artistData = useSelector((state) => state.artistAlbums);

   return (
      <div className="container">
         <div className="big-title">
            albums
         </div>
         <div className="albums">
            {artistData.artist_albums.map(album => (
               <div
                  className="album"
                  key={album.album_name}
               >
                  <div className="image-wrapper">
                     <div className="album__image">
                        <img src={album.album_image} alt={album.album_name} />
                     </div>
                  </div>
                  <div className="album__name">{album.album_name}</div>
               </div>
            ))}
         </div>
      </div>
   );
}

export default Albums;