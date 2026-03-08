import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  books: [
    { id: 1, title: "1984", author: "George Orwell", description: "Dystopian novel", rating: 4.8, category: "Fiction" },
    { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", description: "Fantasy adventure", rating: 4.7, category: "Fantasy" },
  ],
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: (state, action) => {
      // Add new book at the beginning
      state.books.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
