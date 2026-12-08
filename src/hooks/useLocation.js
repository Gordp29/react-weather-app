/* useLocation.js = custom hook that gets to users location from the browser and returns it */

import { useState } from "react";
import { handleLocationClick } from "../services/locationServices";
import { getCityName } from "../services/geocodingServices";


function useLocation(){
     const DEFAULT_LOCATION = {
               latitude: 50.4548,
               longitude: -104.6066
     };

     const [location, setLocation] = useState(DEFAULT_LOCATION);
     const [locationLoading, setLocationLoading] = useState(false);
     const [locationError, setLocationError] = useState(null);
     const [geocodingError, setGeocodingError] = useState(null);
     const [cityName, setCityName] = useState('Regina');

     function getLocationErrorMessage(error){
     switch(error.code){
          case 1:
               return "Location permission denied. Please allow location access in your browser settings.";
          case 2:
               return "Your location could not be determined. Please try again.";
          case 3:
               return "The location request timed out. Please try again.";
          default:
               return "An unexpected error occurred while retrieving your location.";
          }
     }

     function handleCitySelect(city){
          setLocation({
               latitude: city.latitude,
               longitude: city.longitude
          });

          setCityName(city.name);
     }

     async function handleLocationButtonClick(){
          setLocationLoading(true);
          setLocationError(null);
          setGeocodingError(null);

          try {
               const coordinates = await handleLocationClick();
               setLocation(coordinates);

               try {
                    const cityName = await getCityName(coordinates)
                    setCityName(cityName);
               }

               catch(error) {
                    console.log("City Error:", error.message);
                    setGeocodingError("Your location was found, but we couldn't identify your city.");
                    setCityName("Unknown Location")
               }

          }

          catch(error) {
               console.log("Coordinates Error:", error.message);
               setLocationError(getLocationErrorMessage(error));
          }

          finally {
               setLocationLoading(false);
          }
     }

     return {
               location,
               cityName,
               locationLoading,
               locationError,
               geocodingError,
               handleLocationButtonClick,
               handleCitySelect
          }
}

export default useLocation;