import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function BookDetails() {
  // Get book ID from route
  const { id } = useParams();

  // Dummy data (later you’ll replace with Redux state)
  const books = [
    { id: 1, title: "1984", author: "George Orwell", description: "Dystopian novel about surveillance and control.", rating: 4.8 },
    { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", description: "Fantasy adventure with Bilbo Baggins.", rating: 4.7 },
    { id: 3, title: "Dune", author: "Frank Herbert", description: "Epic sci-fi saga set on desert planet Arrakis.", rating: 4.6 },
  ];

  // Find the book by ID
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <div>
        <h2>Book not found</h2>
        <Link to="/books">Back to Browse</Link>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <h1>{book.title}</h1>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Description:</strong> {book.description}</p>
      <p><strong>Rating:</strong> {book.rating} / 5</p>

      <Link to="/books">Back to Browse</Link>
    </div>
  );
}
