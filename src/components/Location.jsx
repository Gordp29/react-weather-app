/* Location for the weather app */
/* Displays the location and handles the button click */

import CitySelector from './CitySelector';
import './Location.css'

function Location(props){
     return (
          <div className="location-wrapper">
               <div className="location-header">

                    <div className="location-info">
                         <div className="weather-in">
                              Weather In:
                         </div>
                         <div className="city-name">
                              {props.city}
                         </div>
                    </div>

                    <CitySelector
                         handleCitySelect = {props.handleCitySelect}
                    />
                    
                    <button 
                         onClick={props.onLocationClick}
                         disabled={props.loading}
                    >
                         {props.loading ? "Finding Location..." : "Use Current Location"}
                    </button>

                    {props.locationError && (
                         <p className='location-error'>
                              {props.locationError}
                         </p>
                    )}
                    {props.geocodingError && (
                         <p className="geocoding-error">
                              {props.geocodingError}
                         </p>
                    )}
               </div>
          </div>          
     )
}

export default Location;