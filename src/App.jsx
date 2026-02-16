import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import { searchMovies } from "./services/movieService";
import "./App.css";

function App() {
  const [searchResults, setSearchResults] = useState([]);

  async function handleSearch(query) {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await searchMovies(query);
      setSearchResults(results);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    }
  }

  return (
    <Router>
      <div className="app">
        <Header onSearch={handleSearch} />
        <Routes>
          <Route
            path="/"
            element={<Home searchResults={searchResults} />}
          />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
