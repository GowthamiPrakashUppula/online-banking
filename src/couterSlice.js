import { createSlice } from "@reduxjs/toolkit";

const counteSlice= createSlice({
    name:"Counter", 
    initialState:{
        value:0,
        objectVal:{
            name: "Gowthami",
            place:"Hyd",
        }
    },
    reducers:{
        increment:(state)=>{
            state.value +=1;
        },
        updateUserName:(state, action)=>{
            state.objectVal.name= action.payload;
        },
        updatePlaceName:(state, action)=>{
             state.objectVal.place= action.payload;
        }
    }

})

export const {increment, updatePlaceName, updateUserName}= counteSlice.actions;
export default counteSlice.reducer