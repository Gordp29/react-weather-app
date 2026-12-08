/* useUnits.js file - is a hook that controls the units of measure the weather is reported in  */

import { useState } from "react";

function useUnits(){
     const [units, setUnits] = useState('metric');

     function toggleUnits(){
          setUnits(currentUnits => 
               currentUnits === 'metric' ? 'imperial' : 'metric'
          );
     }

     return {
          units,
          toggleUnits
     }
}

export default useUnits;