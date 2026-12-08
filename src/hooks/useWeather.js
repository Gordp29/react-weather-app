/* useWeather.js = Custom hook that gets the weather data */

import { useState, useEffect } from 'react';
import { getWeather } from "../services/weatherServices";


function useWeather( userLocation, units ){
     const [weatherData, setWeatherData] = useState(null);
     const[errorData, setErrorData] = useState(null);
     const [loading, setLoading] = useState(true);

     // Set the user's coordinates or to over right the default location
     const latitude = userLocation.latitude;
     const longitude = userLocation.longitude;

     useEffect(() => {
          async function fetchWeather(){

               try{
                    setLoading(true);
                    setErrorData(null);

                    const coordinates = {
                         latitude,
                         longitude
                    };

                    const weatherData = await getWeather(coordinates, units);

                    setWeatherData(weatherData);

               } catch(error){
                    console.error(`Weather fetch failed: ${error.message}`);
                    setErrorData(`Weather fetch failed: ${error.message}`);
               } finally{
                    setLoading(false);
               }


          }

          fetchWeather();

     }, [latitude, longitude, units]);

     return { weatherData, loading, errorData }
}

export default useWeather;