/* CitySelector.jsx file - this is a component that displays a list of cities that the user can select from as a location to find the weather for  */

import { cities } from "../services/majorCities";

function CitySelector(props){
     function handleCityChange(event){
          const selectedValue = event.target.value;

          const selecedCity = [
               ...cities.canada,
               ...cities.unitedStates
          ].find(city => city.name === selectedValue);

          props.handleCitySelect(selecedCity);
     }

     return (
          <select onChange={handleCityChange} defaultValue="">
               <option value="" disabled>
                    Select a City
               </option>

               <optgroup label="Canada">
                    {cities.canada.map((city) => (
                         <option 
                              key={city.name} 
                              value={city.name}
                         >
                              {city.name}, {city.province}
                         </option>
                    ))}
               </optgroup>

               <optgroup label="United States">
                    {cities.unitedStates.map((city) => (
                         <option 
                              key={city.name} 
                              value={city.name}
                         >
                              {city.name}, {city.state}
                         </option>
                    ))}
               </optgroup>
          </select>
     );
}

export default CitySelector;