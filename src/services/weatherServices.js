/* weatherServices file */

export async function getWeather(coordinates, units) {
    const{ latitude, longitude } = coordinates;

    // Translate app unit preference into Open-Meteo parameters
    const temperatureUnit = 
      units === 'imperial' ? 'fahrenheit' : 'celsius';
    const windSpeedUnit =
      units === 'imperial' ? 'mph' : 'kmh';
    const precipitationUnit = 
      units === 'imperial' ? 'inch' : 'mm';

    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,wind_direction_10m,wind_gusts_10m,cloud_cover,weather_code,visibility&temperature_unit=${temperatureUnit}&wind_speed_unit=${windSpeedUnit}&precipitation_unit=${precipitationUnit}&timezone=auto&daily=temperature_2m_max,temperature_2m_min,weather_code&hourly=temperature_2m`
    );

    /*
    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,wind_direction_10m,wind_gusts_10m,cloud_cover,weather_code,visibility&temperature_unit=${temperatureUnit}&wind_speed_unit=${windSpeedUnit}&precipitation_unit=${precipitationUnit}&timezone=auto&daily=temperature_2m_max,temperature_2m_min,weather_code`
    );
    */

    if(!response.ok){
        throw new Error(`Weather error: ${response.status}`);
    }

    const weatherData = await response.json();

    return weatherData;
}


export function getWeatherImage(code){
  let weatherImg = '/pics/general_weather.png';

  if(code === 0){
    weatherImg = '/pics/clear_sky.jpeg';
  }
  else if(code === 1 || code === 2 || code === 3){
    weatherImg = '/pics/mostly_sunny.jpeg';
  }
  else if(code > 44 && code <= 48){
    weatherImg = '/pics/fog.png';
  }
  else if(code > 50 && code <= 55){
    weatherImg = '/pics/drizzly.jpeg';
  }
  else if(code > 55 && code <= 57){
    weatherImg = '/pics/freezing_drizzle.jpg';
  }
  else if(code > 60 && code <= 65){
    weatherImg = '/pics/rain.jpg';
  }
  else if(code > 65 && code <= 67){
    weatherImg = '/pics/freezing_rain.jpg';
  }
  else if(code > 70 && code <= 77){
    weatherImg = '/pics/snow.jpeg';
  }
  else if(code > 79 && code <= 82){
    weatherImg = '/pics/rain_showers.jpeg';
  }
  else if(code > 84 && code <= 86){
    weatherImg = '/pics/snow_showers.png';
  }
  else if(code > 90 && code <= 99){
    weatherImg = '/pics/thunder_storm.jpeg';
  }

  return `${import.meta.env.BASE_URL}${weatherImg}`;
}