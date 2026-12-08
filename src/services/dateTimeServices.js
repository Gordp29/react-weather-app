/* dateTimeServices.js file - will contain function used to manipulate date data into what we need in the app */

export function getCurStringTime(){
     const rawDate = new Date;
     
     const todaysDate = rawDate.toLocaleDateString("en-CA", {
          year: "numeric",
          month: "numeric",
          day: "numeric",
     });

     let minOffset = null
     const minutes = rawDate.getMinutes();
     if(minutes >= 30){
          minOffset = 1
     }
     else {
          minOffset = 0
     }

     const approxTime = String(rawDate.getHours() + minOffset).padStart(2, "0");

     return(`${todaysDate}T${approxTime}:00`)
}