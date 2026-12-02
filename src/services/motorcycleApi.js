export async function getMotorcycleModels(make, year) {
  const url =
    `https://vpic.nhtsa.dot.gov/api/vehicles/` +
    `GetModelsForMakeYear/make/${encodeURIComponent(make)}` +
    `/modelyear/${year}/vehicletype/motorcycle?format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to retrieve motorcycle models.");
  }

  const data = await response.json();

  return data.Results.map((item) => ({
    id: item.Model_ID,
    make: item.Make_Name,
    model: item.Model_Name,
  })).sort((a, b) => a.model.localeCompare(b.model));
}
