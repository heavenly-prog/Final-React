import CarCard from "./CarCard";

function CarGrid({ cars }) {
  return (
    <div id="cars-container">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

export default CarGrid;