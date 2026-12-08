/* geocodingServices.js - responsible for reverse look up of city name based on lattitude and longitude  */

export async function getCityName(coordinates){
     const {latitude, longitude} = coordinates;

     const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
     );

     if(!response.ok){
          throw new Error(`Geocoding error: ${response.status}`);
     }

     const locationData = await response.json();

     const address = locationData.address;
     const cityName =
        address.city ??
        address.town ??
        address.village ??
        address.municipality ??
        address.county;

     return cityName ?? "Unknown Location";
}

