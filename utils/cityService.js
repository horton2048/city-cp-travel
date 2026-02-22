async function loadCitiesFromDatabase() {
  try {
    const response = await trickleListObjects('city', 100, false);
    const cities = { fire: [], water: [], wood: [], metal: [], earth: [] };
    
    response.items.forEach(item => {
      const data = item.objectData;
      const element = data.Element;
      if (cities[element]) {
        cities[element].push({
          id: item.objectId,
          name: data.Name,
          image: data.ImageUrl,
          quotes: [data.Quote1, data.Quote2, data.Quote3].filter(q => q)
        });
      }
    });
    
    return cities;
  } catch (error) {
    console.error('Failed to load cities:', error);
    return null;
  }
}

async function addCity(cityData) {
  try {
    return await trickleCreateObject('city', cityData);
  } catch (error) {
    console.error('Failed to add city:', error);
    throw error;
  }
}

async function updateCity(cityId, cityData) {
  try {
    return await trickleUpdateObject('city', cityId, cityData);
  } catch (error) {
    console.error('Failed to update city:', error);
    throw error;
  }
}

async function deleteCity(cityId) {
  try {
    return await trickleDeleteObject('city', cityId);
  } catch (error) {
    console.error('Failed to delete city:', error);
    throw error;
  }
}