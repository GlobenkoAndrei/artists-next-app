const { createSlice } = require("@reduxjs/toolkit");

const artistData = createSlice({
   name: 'artistData',
   initialState: {
      artist_data: {},
   },
   reducers: {
      updateArtistData: (state, action) => {
         const currentArtist = action.payload.currentArtist;
         state.artist_data = action.payload.list.find(artist => artist.artist === currentArtist);
      },
      resetArtistData: (state) => {
         state.artist_data = {}
      }
   }
});

export const { updateArtistData, resetArtistData } = artistData.actions;
export default artistData.reducer;