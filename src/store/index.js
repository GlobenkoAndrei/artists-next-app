"use client"
import { configureStore } from "@reduxjs/toolkit";
import artistImages from "@/store/modules/artistData/images";
import artistAlbums from "@/store/modules/artistData/albums";
import currentArtist from "@/store/modules/artistData/currentArtist";
import topSongs from "@/store/modules/artistData/topSongs";
import artistData from "@/store/modules/artistData/artistData";

export const store = configureStore({
   reducer: {
      currentArtist,
      artistAlbums,
      artistImages,
      topSongs,
      artistData
   }
});