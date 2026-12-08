/* Location Services File -  */
/* Communicates with the browser's geolocation API. */

export function handleLocationClick(){
     return new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
               // Success - coordinates are delivered
               (position) => {
                    resolve({
                         latitude: position.coords.latitude,
                         longitude: position.coords.longitude   
                    });
               },
               // Error - something went wrong
               (error) => {
                    reject(error);
               },
               // Options
               {
                    enableHighAccuracy: false,
                    timeout: 10000,
                    maximumAge: 0
               }
          );
     });
}