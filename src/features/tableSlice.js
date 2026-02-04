import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [
    { id: 1, name: "Rahul", email: "rahul@gmail.com", age: 24 },
    { id: 2, name: "Priya", email: "priya@gmail.com", age: 22 },
    { id: 3, name: "Amit", email: "amit@gmail.com", age: 26 },
    { id: 4, name: "Sneha", email: "sneha@gmail.com", age: 23 },
    { id: 5, name: "Vikas", email: "vikas@gmail.com", age: 27 },
    { id: 6, name: "Neha", email: "neha@gmail.com", age: 21 },
    { id: 7, name: "Karan", email: "karan@gmail.com", age: 25 },
    { id: 8, name: "Anjali", email: "anjali@gmail.com", age: 24 },
    { id: 9, name: "Rohit", email: "rohit@gmail.com", age: 28 },
    { id: 10, name: "Pooja", email: "pooja@gmail.com", age: 23 },
    { id: 11, name: "Sahil", email: "sahil@gmail.com", age: 22 },
  ],
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.data.push(action.payload);
    },
  },
});

export const { addUser } = tableSlice.actions;
export default tableSlice.reducer;
