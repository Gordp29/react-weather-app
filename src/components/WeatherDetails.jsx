// Weather Details File

import { formatPercip, formatWindSpeed, formatVisibility } from "../services/unitFormatting";
import WindDirectionSVG from "./WindDirctionSVG";

function WeatherDetails(props){
     return (
          <div className="weather_details">
               <h3>Weather Details</h3>
               
               <p>Humidity: {props.humidity}% </p>

               <p>Precipitation: {formatPercip(props.precipitation, props.units)} </p>

               <p>Wind Speed: {formatWindSpeed(props.windSpeed, props.units)} </p>

               <div className="wind-direction-container">
                    <WindDirectionSVG 
                         windDir = {props.windDir}
                    />
               </div>
               
               <p>Cloud Cover: {props.cloudCover}% </p>

               <p>Visibility: {formatVisibility(props.visibility, props.units)} </p>
          </div>
     );
}

export default WeatherDetails;