import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addBook } from "../redux/booksSlice";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    rating: "",
    category: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title || !formData.author || !formData.description || !formData.rating || !formData.category) {
      setError("All fields are required!");
      return;
    }

    const newBook = {
      id: Date.now(),
      ...formData,
      rating: parseFloat(formData.rating),
    };

    dispatch(addBook(newBook));
    navigate("/books"); // Redirect to BrowseBooks
  };

  return (
    <div>
      <Navbar />
      <h1>Add a New Book</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit} className="add-book-form">
        <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} />
        <input type="text" name="author" placeholder="Author" value={formData.author} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange}></textarea>
        <input type="number" name="rating" placeholder="Rating (0-5)" value={formData.rating} onChange={handleChange} />
        <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}
