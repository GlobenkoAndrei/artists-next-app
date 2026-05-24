const { createSlice } = require("@reduxjs/toolkit");

const artistAlbums = createSlice({
   name: "artistAlbums",
   initialState: {
      artist_albums: [],
   },
   reducers: {
      updateAlbums: (state, action) => {
         const currentArtist = action.payload.currentArtist;
         state.artist_albums = action.payload.list.filter(album => album.artist === currentArtist);
      }
   }
});

export const { updateAlbums } = artistAlbums.actions;
export default artistAlbums.reducer;