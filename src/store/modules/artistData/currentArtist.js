"use client"
const { createSlice } = require("@reduxjs/toolkit");

const currentArtist = createSlice({
   name: "currentArtist",
   initialState: {
      currentArtist: '',
   },
   reducers: {
      updateCurrentArtist: (state, action) => {
         state.currentArtist = action.payload.currentArtist;
      },
      resetCurrentArtist: (state) => {
         state.currentArtist = '';
      }
   }
});

export const { updateCurrentArtist, resetCurrentArtist } = currentArtist.actions;
export default currentArtist.reducer;
