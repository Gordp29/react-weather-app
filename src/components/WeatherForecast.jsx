// Weather Forecast File
import { getWeatherImage } from '../services/weatherServices';
import { formatDate } from "../utils/dateUtils";


function WeatherForecast(props){
     const forecast = props.forecast;

     const forecastDays = forecast.time.map((date, index) => {
          const formattedDate = formatDate(date);

          return {
               date: date,
               dateWeekday: formattedDate.dateWeekday,
               dateMonth: formattedDate.dateMonth,
               dateNumber: formattedDate.dateNumber,
               tempMax: forecast.temperature_2m_max[index],
               tempMin: forecast.temperature_2m_min[index],
               weatherCode: forecast.weather_code[index],
               weatherImg: getWeatherImage(forecast.weather_code[index])
          }
     });

     return (
          <div className="weather_forecast">
               <h3>7 Day Forecast</h3>

               <div className="seven-day-row">
                    {forecastDays.map((day, index) => (
                         <div className="forecast-day" key={day.date}>
                              <h4>{day.dateWeekday}</h4>
                              <p>{day.dateMonth} {day.dateNumber}</p>
                              <img src={day.weatherImg}
                              className="forecast-code-icon" alt="Daily weather conditions image" />
                              <div className="temp-range">
                                   {day.tempMin}° 
                                   <img src={`${import.meta.env.BASE_URL}/pics/between1.png`} className="between-symbol" alt="icon for value between low and high temp" /> 
                                   {day.tempMax}°
                              </div>
                         </div>
                    ))}
               </div>

          </div>
     );
}

export default WeatherForecast;