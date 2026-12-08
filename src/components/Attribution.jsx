/* Attribution.jsx file - responsible for listing the resources with links that were used in the creation of this project. In this case the API sources of the data  */ 

import './Attribution.css'

function Attribution(){
     return (
          <div className="sources-section">
               <div className="sources source-one">
                    <h3>Weather Data by Open-Meteo.com</h3>
                    <a href="https://open-meteo.com" target="_blank">Open-Meteo</a>
                    <a href="https://creativecommons.org/licenses/by/4.0" target="_blank">CC by 4.0 Licence</a>
               </div>

               <div className="sources source-two">
                    <h3>Location Data © OpenStreetMap Contributors</h3>
                    <a href="https://www.openstreetmap.org" target="_blank">OpenStreetMap Copyright and Licence</a>
               </div>
          </div>
     );
}

export default Attribution;