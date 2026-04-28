import { createSlice } from "@reduxjs/toolkit";

const langSlice=createSlice({
    name:"language" ,
    initialState:{language:"en"} ,
    reducers:{
        changeLaguagee:function(state,action){
             state.language=action.payload
        }
    }
})

export const {changeLaguagee} = langSlice.actions
export default langSlice.reducer;