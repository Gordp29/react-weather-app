/* App.jsx file */

import Weather from './components/Weather';
import useWeather from './hooks/useWeather';
import Attribution from './components/Attribution';
import './App.css';
import useLocation from './hooks/useLocation';
import Location from "./components/Location";
import useUnits from './hooks/useUnits';


function App() {
  const {
    location,
    cityName,
    locationLoading,
    locationError,
    geocodingError,
    handleLocationButtonClick,
    handleCitySelect
  } = useLocation();

  const { units, toggleUnits } = useUnits();

  const { weatherData, loading, errorData } = useWeather(location, units);

  return (
    <>
      <Location 
        city = {cityName}
        onLocationClick = {handleLocationButtonClick}
        loading={locationLoading}
        locationError={locationError}
        geocodingError={geocodingError}
        handleCitySelect = {handleCitySelect}
      />

      {loading && <p>Loading weather...</p>}
      {errorData && <p>Error: {errorData}</p>}
      {!loading && !errorData && (
          <Weather
              weatherData={weatherData}
              cityName={cityName}
              units={units}
              onToggle={toggleUnits}
          />
      )}

      <Attribution />
    </>
  );
}

export default App;