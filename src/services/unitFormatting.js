/* weatherFormatting.js - used to setup the measurements so they are either imperianl or metric.  */ 

// format the temperature
export function formatTemp(value, units){
     const symbol = units === 'metric' ? '°C' : '°F';

     return `${value} ${symbol}`;
}

// format the percipitation
export function formatPercip(value, units){
     const symbol = units === 'metric' ? 'mm' : 'inches';

     return `${value} ${symbol}`;
}

// format the wind speed
export function formatWindSpeed(value, units){
     const symbol = units === 'metric' ? 'km/h' : 'mph';

     return `${value} ${symbol}`;
}

// format the visibility
export function formatVisibility(visibility, units){
     const distance = units === 'metric' 
          ? visibility / 1000 
          : visibility / 1609.344;

     const symbol = units === 'metric'
          ? 'km'
          : 'mi'

     return `${distance.toFixed(1)} ${symbol}`;
}

