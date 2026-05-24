import "./style.css"
import { useSelector } from "react-redux";

function Header() {
   const artistData = useSelector((state) => state.artistData);
   const data = artistData.artist_data;
   return (
      <div className="header">
         <div className="header-decor">
            <div className="header-decor-shadow">
               <img src={data?.passport_background} alt="" />
            </div>
         </div>
         <div className="header__passport">
            <img src={data?.passport} alt="" />
         </div>
         <div className="header__content">
            <div className="container">
               <div className="header__side">
                  <div className="header__artist-name">{data?.name}</div>
                  <div className="header__artist-birthdate">Birthdate: {data?.birthdate}</div>
                  <div className="header__artist-age">Age: {data?.age}</div>
                  <div className="header__artist-albums">Albums: {data?.albums}</div>
                  <div className="header__artist-genres">
                     {data?.genres?.map(genre => (
                        <div key={genre} className="header__artist-genre">{genre}</div>
                     ))}
                  </div>
                  <div className="header__artist-listeners">Spotify monthly listeners: {data?.spotify_monthly_listeners}</div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default Header;