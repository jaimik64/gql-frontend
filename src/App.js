import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import BookDetail from "./components/BookDetail";
import AddAuthor from "./components/AddAuthor";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import './App.css';
import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

const client = new ApolloClient({
  link: new HttpLink({
    uri: process.env.REACT_APP_SERVER_URL ? `${process.env.REACT_APP_SERVER_URL}/graphql` : "http://localhost:4000/graphql",
  }),
  cache: new InMemoryCache(),
});

function Dashboard() {
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <div id="main">
      <BookList onBookSelect={setSelectedBook} />
      {selectedBook ?
        <BookDetail book={selectedBook} onClose={() => setSelectedBook(null)} /> :
        <AddBook />
      }
    </div>
  );
}

function App() {
  return (
    <ApolloProvider client={client}>
      <BrowserRouter>
        <div className="app-container">
          <nav id="main-nav">
            <div className="nav-content">
              <h1>Reading List</h1>
              <div className="nav-links">
                <Link to="/">Books</Link>
                <Link to="/add-author">Add Author</Link>
              </div>
            </div>
          </nav>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-author" element={<AddAuthor />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ApolloProvider>
  );
}

export default App;
