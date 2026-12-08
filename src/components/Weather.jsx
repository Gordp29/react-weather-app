/* Weather.jsx component */

import weatherCode from "../services/weatherCodes";
import WeatherHeader from "./WeatherHeader";
import WeatherDetails from "./WeatherDetails";
import WeatherForecast from "./WeatherForecast";
import { getWeatherImage } from '../services/weatherServices';
import HourlyGraph from "./HourlyGraph";
import './Weather.css';


function Weather(props) {

  if(!props.weatherData){
    return <p>Loading weather info...</p>
  }

  else{
    const current = props.weatherData.current;

    const temp = current.temperature_2m;

    const code = current.weather_code;
    const codeImg = getWeatherImage(code);
    const codeDesc = weatherCode[code] ?? 'Unknown Conditions';

    const humidity = current.relative_humidity_2m;
    const precipitation = current.precipitation;
    const windSpeed = current.wind_speed_10m;
    const windDir = current.wind_direction_10m;
    const feelsLike = current.apparent_temperature;
    const cloudCover = current.cloud_cover;
    const visibility = current.visibility;

    return (
      <div className="weather_wrapper">
        <div className="weather">
          <WeatherHeader
            temp = {temp}
            feelsLike = {feelsLike}
            codeDesc = {codeDesc}
            codeImg = {codeImg}
            units={props.units}
            onToggle={props.onToggle}
          />

          <HourlyGraph
            hourlyData = {props.weatherData.hourly}
            units={props.units}
          />

          <WeatherDetails 
            humidity = {humidity}
            precipitation = {precipitation}
            windSpeed = {windSpeed}
            windDir = {windDir}
            cloudCover = {cloudCover}
            visibility = {visibility}
            units={props.units}
          />

          <WeatherForecast 
            forecast = {props.weatherData.daily}
            units={props.units}
          />
        </div>
      </div>
    );
  }
  
}

/*
<pre>{JSON.stringify(props.weatherData, null, 2)}</pre>
<pre>{JSON.stringify(current, null, 2)}</pre>
*/

export default Weather;