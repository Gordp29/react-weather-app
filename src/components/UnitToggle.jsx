/* UnitToggle.jsx - shows a component that allows the user to toggle between meteric and imperial units of measuare  */ 

import './UnitToggle.css';

function UnitToggle(props){
     return (
          <div className="units-section">
               <div className="units-title">
                    <h5>Temperature Units</h5>
               </div>
               <div className="units-selector">
                    °C
                    <button onClick={props.onToggle}>
                         {props.units === 'metric'
                              ? <img src={`${import.meta.env.BASE_URL}pics/toggle_left_sm.png`} alt="" />
                              : <img src={`${import.meta.env.BASE_URL}pics/toggle_right_sm.png`} alt="" />
                         }
                    </button>
                    °F
               </div>
          </div>
     );
}

export default UnitToggle;