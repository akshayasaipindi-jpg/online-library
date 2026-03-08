import Navbar from "../components/Navbar";

export default function Home() {
  const categories = ["Fiction", "Non-Fiction", "Sci-Fi", "Mystery"];

  const popularBooks = [
    { id: 1, title: "1984", author: "George Orwell" },
    { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien" },
    { id: 3, title: "Dune", author: "Frank Herbert" },
  ];

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to the Online Library</h1>
        <p>Discover, explore, and add your favorite books</p>
      </div>

      {/* Categories Section */}
      <h2>Categories</h2>
      <div className="categories">
        {categories.map((cat, index) => (
          <div key={index} className="category-card">
            {cat}
          </div>
        ))}
      </div>

      {/* Popular Books Section */}
      <h2>Popular Books</h2>
      <div className="popular-books">
        {popularBooks.map((book) => (
          <div key={book.id} className="book-card">
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <a href={`/book/${book.id}`}>View Details</a>
          </div>
        ))}
      </div>
    </div>
  );
}
