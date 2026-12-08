/* Weather Header File - contains a section for temperature and conditions */

import UnitToggle from "./UnitToggle";
import { formatTemp } from "../services/unitFormatting";

function WeatherHeader(props){
     return (
          <div className="weather_header">
               <div className="weather_temperature">

                    <UnitToggle 
                         units={props.units}
                         onToggle={props.onToggle}
                    />

                    <h3>Temperature</h3>

                    <div className="current-temp">
                         {formatTemp(props.temp, props.units)}
                    </div>

                    <div className="feels-like">
                         Feels Like: {formatTemp(props.feelsLike, props.units)}
                    </div>
               </div>
               <div className="weather_conditions">
                    <h3>Conditions</h3>

                    <img src={props.codeImg}
                    className="current-code-icon" 
                    alt="Current weather conditions image" />

                    <div className="condition-description">
                         {props.codeDesc}
                    </div>
               </div>
          </div>
     );
}

export default WeatherHeader;