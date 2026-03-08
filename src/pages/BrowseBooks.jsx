import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";

export default function BrowseBooks() {
  const books = useSelector((state) => state.books.books);

  return (
    <div>
      <Navbar />
      <h1>Browse Books</h1>
      <div className="book-cards">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <h3>{book.title}</h3>
            <p>by {book.author}</p>
            <a href={`/book/${book.id}`}>View Details</a>
          </div>
        ))}
      </div>
    </div>
  );
}
