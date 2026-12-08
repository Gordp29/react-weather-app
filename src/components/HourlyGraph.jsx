/* HourlyGraph.jsx file - This component will display a broken line graph with hourly data points for the day */

import { getCurStringTime } from "../services/dateTimeServices";
import { formatTemp } from "../services/unitFormatting";
import React from "react";


function getIntervalIndexs(dataPoints, curTime) {
    const curIndex = dataPoints.findIndex(point =>
        point.time === curTime
    );

    if (curIndex === -1) {
        return { startIndex: 0, endIndex: 23 };
    }

    // Old idea of doing previous 8 hours and 16 hours in the future
    // const startIndex = Math.max(0, curIndex - 8);

    // New idea is to look from now into the future
    const startIndex = curIndex;

    // Want to look at temps 24 in the future if that data is available
    const endIndex = Math.min(
        dataPoints.length - 1,
        curIndex + 24
    );

    return { startIndex, endIndex };
}

function HourlyGraph(props){
     // 1. Create data points for all the data provided by api
     const dataPoints = props.hourlyData.time.map((time, index) => {
          return {
               time: time,
               temp: props.hourlyData.temperature_2m[index]
          }
     });

     // 2. Find current time and select interval
     const curTime = getCurStringTime();

     const {startIndex, endIndex} = 
          getIntervalIndexs(dataPoints, curTime);

     // These are the data points that I want to put on the graph
     const visibleData = dataPoints.slice(startIndex, endIndex + 1);

     // 3. Calculate temperature boundaries and the temp range
     const lowestTemp = Math.floor(
          visibleData.reduce((min, points) =>        
               Math.min(min, points.temp), Infinity
          ) 
     ) - 1;

     const highestTemp = Math.ceil(
          visibleData.reduce((max, points) =>        
               Math.max(max, points.temp), -Infinity
          )
     ) + 1;

     // 3. Calculate the range and make sure it is not 0 because that will result in division by 0 error later in the code
     const tempRange = highestTemp - lowestTemp || 1;

     // 4. Calculate SVG coordinates - the whole visible array
     const plottedData = visibleData.map((point, index) =>
     ({
          ...point,
          clockTime: point.time.split("T")[1],
          xCoordinate: visibleData.length === 1 
               ? 5
               : 5 + (index / (visibleData.length - 1)) * 90,
          yCoordinate: 2 + ((highestTemp - point.temp) / tempRange) * 16
     }));

     // 5. Prepare the data points to plot the polyline
     const polylinePoints = plottedData.map(point =>
          `${point.xCoordinate},${point.yCoordinate}`
     ).join(" ");

     return (
          <div className="hourly-graph-section">
               <h3>Temperature Graph (24 hours)</h3>

               <div className="graph-svg">
                    <svg 
                         viewBox="0 0 100 20"
                         xmlns="http://www.w3.org/2000/svg"
                    >
                         {/* Draw the y-axis */}
                         <line 
                              x1="5"
                              y1="2"
                              x2="5"
                              y2="18"
                              stroke="black"
                              strokeWidth="0.25"
                              strokeLinecap="round"
                         />

                         {/* Draw the x-axis */}
                         <line 
                              x1="5"
                              y1="18"
                              x2="95"
                              y2="18"
                              stroke="black"
                              strokeWidth="0.25"
                              strokeLinecap="round"
                         />

                         {/* Graph Time Labels - highest temp */}
                         <text 
                              x="3" 
                              y="3"
                              textAnchor="middle"
                              fontSize="1.5">
                              {formatTemp(highestTemp, props.units)}
                         </text>

                         {/* Graph Time Labels - lowest temp */}
                         <text 
                              x="3" 
                              y="18"
                              textAnchor="middle"
                              fontSize="1.5">
                              {formatTemp(lowestTemp, props.units)}
                         </text>

                         {/* Already created the point for the line - the plot the line*/}
                         <polyline
                              points={polylinePoints}
                              fill="none"
                              stroke="blue"
                              strokeWidth="0.5"
                         />

                         {/* Plot each of the circles at the points */}
                         {plottedData.map((point, index) => (
                              <circle
                                   key={index}
                                   cx={point.xCoordinate}
                                   cy={point.yCoordinate}
                                   r="0.5"
                                   fill="blue"
                              />
                         ))}

                         {/* Write the times at the bottom of graph */}
                         {plottedData.map((point, index) => {
                              if(index % 4 === 0){
                                   return(
                                        <text
                                             key={index}
                                             x={point.xCoordinate}
                                             y="19.5"
                                             textAnchor="middle"
                                             fontSize="1.5"
                                        >
                                             {point.clockTime}
                                        </text>
                                   );
                              }
                              return null;
                         })}
                    </svg>
               </div>
               
          </div>
     )
}

export default HourlyGraph;