function CarCard({ car }) {
  return (
    <div className="card">
      <div className="bot">
        <span className="car-info">
          {car.variant.make_description} {car.variant.family_description}
        </span>

        <span className="car-info">{car.km.toLocaleString()} km</span>

        <span className="car-info">{car.variant.body_style}</span>

        <span className="car-info">{car.variant.transmission_type}</span>

        <div className="price-section">
          <h2>${car.price.toLocaleString()}</h2>
        </div>
      </div>
    </div>
  );
}

export default CarCard;