/* WindDirectionSVG.jsx file - will use a svg graphic that shows the direction of the wind from the current weather object as part of the weather details components */

function WindDirectionSVG(props){
     const directions = [
          'N',
          'NE',
          'E',
          'SE',
          'S',
          'SW',
          'W',
          'NW'
     ];

     const index = Math.round(props.windDir / 45) % 8;
     const dirLabel = directions[index];

     return (
          <div className="wind-direction">
               <p>Wind Direction:</p>

               <svg
                    width="100"
                    height="100"
                    viewBox="0 0 100 100"
                    xmlns="http://www.w3.org/2000/svg"
               >
                    {/* Compass circle */}
                    <circle
                         cx="50"
                         cy="50"
                         r="42"
                         fill="none"
                         stroke="gray"
                         strokeWidth="1.5"
                    />

                    {/* Compass labels */}
                    <text x="50" y="17"
                         textAnchor="middle"
                         fontSize="11"
                         fontWeight="bold">
                         N
                    </text>

                    <text x="85" y="54"
                         textAnchor="middle"
                         fontSize="11">
                         E
                    </text>

                    <text x="50" y="92"
                         textAnchor="middle"
                         fontSize="11">
                         S
                    </text>

                    <text x="15" y="54"
                         textAnchor="middle"
                         fontSize="11">
                         W
                    </text>

                    {/* Wind direction arrow */}
                    <g transform={`rotate(${props.windDir}, 50, 50)`}>

                         <line
                              x1="50"
                              y1="68"
                              x2="50"
                              y2="30"
                              stroke="red"
                              strokeWidth="3"
                              strokeLinecap="round"
                         />

                         <polygon
                              points="50,23 44,35 56,35"
                              fill="red"
                         />  
                    </g>

                    {/* Centre point */}
                    <circle
                         cx="50"
                         cy="50"
                         r="4"
                         fill="red"
                    />
               </svg>

               <div className="wind-degrees">
                    {dirLabel} ({props.windDir})°
               </div>
                
          </div>
     );
}

export default WindDirectionSVG;