import { useEffect, useState } from "react";
import "./App.css";
import searchIcon from "./assets/search icon.png";
import clearIcon from "./assets/clearIcon.png";
import cloudIcon from "./assets/cloudIcon.png";
import drizzleIcon from "./assets/drizzleIcon.png";
import rainIcon from "./assets/rainIcon.png";
import windIcon from "./assets/windIcon.png";
import snowIcon from "./assets/snowIcon.png";
import humidityIcon from "./assets/humidityIcon.png";

const WeatherDetails = ({
  icon,
  temp,
  city,
  country,
  lat,
  log,
  humidity,
  wind,
}) => {
  return (
    <>
      <div className="image">
        <img src={icon} alt="Image" />
      </div>
      <div className="temp">{temp}°C</div>
      <div className="location">{city}</div>
      <div className="country">{country}</div>
      <div className="cord">
        <div>
          <span className="lat">latitude</span>
          <span>{lat}</span>
        </div>
        <div>
          <span className="log">longitude</span>
          <span>{log}</span>
        </div>
      </div>
      <div className="data-container">
        <div className="element">
          <img
            src={humidityIcon}
            alt="Humidity"
            className="icon"
            style={{ width: "25px", height: "25px" }}
          />
          <div className="data">
            <div className="humidity-percent">{humidity}%</div>
            <div className="text">Humidity</div>
          </div>
        </div>
        <div className="element">
          <img
            src={windIcon}
            alt="Wind"
            className="icon"
            style={{ width: "25px", height: "25px" }}
          />
          <div className="data">
            <div className="wind-percent">{wind} km/hr</div>
            <div className="text">Wind Speed</div>
          </div>
        </div>
      </div>
    </>
  );
};

function App() {
  let api_key = "9c2c85af5ecd9654019eaddcd060021f";

  const [text, setText] = useState("Chennai");
  const [icon, setIcon] = useState(snowIcon);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("Chennai");
  const [country, setCountry] = useState("IN");
  const [lat, setLat] = useState(0);
  const [log, setLog] = useState(0);
  const [wind, setWind] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [loading, setLoading] = useState(false);
  const [cityNotFound, setCitynNotFound] = useState(false);
  const [error, setError] = useState(null);

  const weatherIconMap = {
    "01d": clearIcon,
    "01n": clearIcon,

    "02d": cloudIcon,
    "02n": cloudIcon,

    "03d": drizzleIcon,
    "03n": drizzleIcon,

    "04d": drizzleIcon,
    "04n": drizzleIcon,

    "09d": rainIcon,
    "09n": rainIcon,

    "10d": rainIcon,
    "10n": rainIcon,

    "13d": snowIcon,
    "13n": snowIcon,
  };

  const search = async () => {
    setLoading(true);

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`;
    try {
      let res = await fetch(url);
      let data = await res.json();

      if (data.cod === "404") {
        console.error("City Not Found");
        setCitynNotFound(true);
        setLoading(false);
        return;
      }

      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLog(data.coord.lon);

      let weatherIconCode = data.weather[0].icon;
      setIcon(weatherIconMap[weatherIconCode] || clearIcon);

      setCitynNotFound(false);
    } catch (error) {
      console.error("An Error Occured ", error.message);
      setError("An Error Occured While Fetching Weather Data");
    } finally {
      setLoading(false);
    }
  };

  const handleCity = (e) => {
    setText(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") search();
  };

  useEffect(function () {
    search();
  }, []);

  return (
    <>
      <div className="container">
        <div className="input-container">
          <input
            type="text"
            className="cityInput"
            placeholder="Search City"
            onChange={handleCity}
            value={text}
            onKeyDown={handleKeyDown}
          />
          <div className="search-icon">
            <img
              src={searchIcon}
              alt="Search"
              style={{ width: "20px", height: "20px" }}
              onClick={() => search()}
            />
          </div>
        </div>

        {loading && <div className="loading-message">Loading...</div>}
        {error && <div className="error-message">{error}</div>}
        {cityNotFound && <div className="city-not-found">City Not Found</div>}

        {!loading && !cityNotFound && <WeatherDetails
          icon={icon}
          temp={temp}
          city={city}
          country={country}
          lat={lat}
          log={log}
          humidity={humidity}
          wind={wind}
        />}

        <p className="copy-right">
          Designed by <span>Rahul S</span>
        </p>
      </div>
    </>
  );
}

export default App;
