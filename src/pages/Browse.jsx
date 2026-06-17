import { useEffect, useMemo, useState } from "react";
import { fetchCars } from "../api/carsApi";
import CarGrid from "../components/CarGrid";
import parkingLotBg from "../assets/parking-lot-bg.jpg";
import { useSearchParams } from "react-router-dom";

function Browse() {
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: searchParams.get("q") || "",
    maxPrice: 100000,
    sort: "",
  });

  useEffect(() => {
    fetchCars().then((data) => {
      setCars(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
  setFilters((p) => ({
    ...p,
    search: searchParams.get("q") || "",
  }));
}, [searchParams]);

  const filteredCars = useMemo(() => {
    let result = [...cars];

    // SEARCH
    if (filters.search) {
      result = result.filter((car) =>
        `${car.variant.make_description} ${car.variant.family_description}`
          .toLowerCase()
          .includes(filters.search.toLowerCase()),
      );
    }

    // PRICE FILTER
    result = result.filter((car) => car.price <= filters.maxPrice);

    // SORT
    switch (filters.sort) {
      case "a-z":
        result.sort((a, b) =>
          a.variant.make_description.localeCompare(b.variant.make_description),
        );
        break;

      case "z-a":
        result.sort((a, b) =>
          b.variant.make_description.localeCompare(a.variant.make_description),
        );
        break;

      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "newest":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;

      case "oldest":
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;

      default:
        break;
    }

    return result;
  }, [cars, filters]);

  if (loading) return <h2>Loading cars...</h2>;

  return (
    <div className="browse-page">
      {/* placeholder box */}
      <div className="browse-hero">
        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
          }}
        >
          <h1 style={{ color: "white" }}>Browse Our Cars</h1>

          {/* search bar */}
          <input
            type="text"
            placeholder="Search make or model (e.g. Honda, BMW...)"
            value={filters.search}
            onChange={(e) =>
              setFilters((p) => ({
                ...p,
                search: e.target.value,
              }))
            }
            style={{
              marginTop: "15px",
              padding: "12px 16px",
              width: "320px",
              borderRadius: "8px",
              border: "none",
              outline: "none",
              fontSize: "14px",
            }}
          />
        </div>
      </div>

      {/* filter bar */}
      <div className="filter-bar">
        {/* LEFT */}
        <div className="filter-left">
          <h2>Search results: All Cars</h2>
        </div>

        {/* center bar */}
        <div className="filter-center">
          <span>Price range: ${filters.maxPrice.toLocaleString()}</span>

          <input
            type="range"
            min="0"
            max="100000"
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters((p) => ({
                ...p,
                maxPrice: Number(e.target.value),
              }))
            }
          />
        </div>

        {/* right bar */}
        <div className="filter-right">
          <span>Sort by:</span>

          <select
            value={filters.sort}
            onChange={(e) =>
              setFilters((p) => ({
                ...p,
                sort: e.target.value,
              }))
            }
          >
            <option value="">Default</option>
            <option value="a-z">A-Z</option>
            <option value="z-a">Z-A</option>
            <option value="price-low">Price Low → High</option>
            <option value="price-high">Price High → Low</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      {/* grid for api */}
      <CarGrid cars={filteredCars} />
    </div>
  );
}

export default Browse;
