"use client"
import ImageSlider from "@/components/Slider";
import Albums from "@/components/Albums";
import TopSongs from "@/components/topSongs";
import Header from "@/components/Header";
import Main from "@/components/Main";
import { useDispatch } from "react-redux";
import { useParams } from "next/navigation";
import { updateCurrentArtist } from "@/store/modules/artistData/currentArtist";
import { updateArtistImages } from "@/store/modules/artistData/images";
import { updateAlbums } from "@/store/modules/artistData/albums";
import { updateTopSongs } from "@/store/modules/artistData/topSongs";
import { updateArtistData } from "@/store/modules/artistData/artistData";
import { useEffect, useState } from "react";

import imagesFallback from "@/services/images.json";
import albumsFallback from "@/services/albums.json";
import topSongsFallback from "@/services/top_songs.json";
import artistsFallback from "@/services/artists.json";

import {
   getArtistBySlug,
   getArtistImages,
   getAlbums,
   getTopSongs,
} from "@/services/strapi";

function Artist() {
   const params = useParams();
   const currentArtist = params.artist;
   const dispatch = useDispatch();
   const [imagesList, setImagesList] = useState([]);

   const safeGet = async (fn) => {
      try {
         return await fn();
      } catch {
         return null;
      }
   };

   const loadState = async () => {
      const [strapiImages, strapiAlbums, strapiTopSongs, strapiArtist] = await Promise.all([
         safeGet(() => getArtistImages(currentArtist)),
         safeGet(() => getAlbums(currentArtist)),
         safeGet(() => getTopSongs(currentArtist)),
         safeGet(() => getArtistBySlug(currentArtist)),
      ]);

      const images = strapiImages?.length ? strapiImages : imagesFallback;
      const albums = strapiAlbums?.length ? strapiAlbums : albumsFallback;
      const topSongs = strapiTopSongs?.length ? strapiTopSongs : topSongsFallback;
      const artists = strapiArtist ? [strapiArtist] : artistsFallback;

      const filteredImages = images.filter(img => img?.artist === currentArtist);
      setImagesList(filteredImages);

      dispatch(updateCurrentArtist({ currentArtist }));
      dispatch(updateArtistImages({ list: images, currentArtist }));
      dispatch(updateAlbums({ list: albums, currentArtist }));
      dispatch(updateTopSongs({ list: topSongs, currentArtist }));
      dispatch(updateArtistData({ list: artists, currentArtist }));
   };

   useEffect(() => {
      loadState();
   }, [currentArtist]);

   return (
      <Main>
         <Header />
         <ImageSlider list={imagesList} />
         <Albums />
         <TopSongs />
      </Main>
   );
}

export default Artist;