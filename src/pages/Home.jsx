import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

import cityIllustration from "../assets/city-illustration.png";

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!search.trim()) return;
    navigate(`/browse?q=${encodeURIComponent(search.trim())}`);
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>
          Australia's most awarded car
          <br />
          subscription platform
        </h1>

        <p>
          FIND YOUR DREAM CAR WITH{" "}
          <span className="purple-text">BLINKER</span>
        </p>

        {/* search bar */}
        <div className="search-section">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Model, Make or Keyword"
          />

          <button onClick={handleSearch}>
            <FaSearch />
          </button>
        </div>

        {/* img placeholder */}
        <div className="hero-image">
          <img src={cityIllustration} alt="City" />
        </div>
      </div>
    </section>
  );
}

export default Home;