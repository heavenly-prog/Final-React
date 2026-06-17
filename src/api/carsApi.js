export async function fetchCars() {
  const makes = [
    "Honda",
    "Toyota",
    "BMW",
    "Mercedes-Benz",
    "Audi",
    "Nissan",
    "Hyundai",
    "Mazda",
    "Volkswagen",
    "Subaru",
    "Kia",
    "Ford",
  ];

  try {
    const results = await Promise.all(
      makes.map((make) =>
        fetch(
          `https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/${make}?format=json`
        ).then((res) => res.json())
      )
    );

    let id = 1;

    return results.flatMap((data) => {
      const models = data?.Results || [];
      if (!models.length) return [];

      return models.slice(0, 3).map((model) => ({
        id: id++,

        variant: {
          year: 2024,
          make_description: model.Make_Name || "Unknown",
          family_description: model.Model_Name || "Unknown",
          body_style: "Vehicle",
          transmission_type: "Automatic",
        },

        km: Math.floor(Math.random() * 120000),
        price: Math.floor(15000 + Math.random() * 50000),

        savings: 2000,

        createdAt: new Date(
          Date.now() - Math.random() * 10000000000
        ),
      }));
    });
  } catch (error) {
    console.error("fetchCars error:", error);
    return [];
  }
}