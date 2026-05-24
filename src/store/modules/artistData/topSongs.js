const { createSlice } = require("@reduxjs/toolkit");

const topSongs = createSlice({
   name: 'topSongs',
   initialState: {
      top_songs: []
   },
   reducers: {
      updateTopSongs: (state, action) => {
         const currentArtist = action.payload.currentArtist;
         state.top_songs = action.payload.list.filter(song => song.artist === currentArtist);
      }
   }
});

export const { updateTopSongs } = topSongs.actions;
export default topSongs.reducer;