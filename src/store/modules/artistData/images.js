"use client"
const { createSlice } = require("@reduxjs/toolkit");

const artistImages = createSlice({
   name: "artistImages",
   initialState: {
      artist_images: [],
   },
   reducers: {
      updateArtistImages: (state, action) => {
         const currentArtist = action.payload.currentArtist;
         state.artist_images = action.payload.list.filter(image => image.artist === currentArtist);
      }
   }
});

export const { updateArtistImages } = artistImages.actions;
export default artistImages.reducer;