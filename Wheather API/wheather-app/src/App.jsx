import { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const apiKey = "ca40c6841580a6d1f0bc649ff3150a42";
  const [data, setData] = useState({});

  const getWeatherDetails = (city) => {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    axios.get(apiURL)
      .then((res) => {
        console.log('response', res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.log("error", err);
      });
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12">
            <div className="wetherBg text-center">
              <h1 className="heading text-light">Weather App</h1>

              {/* Search Box */}
              <div className="d-grid gap-2 col-4 mx-auto mt-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter city name"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') getWeatherDetails(e.target.value);
                  }}
                />
                <button
                  className="btn btn-primary mt-2"
                  type="button"
                  onClick={() => {
                    const city = document.querySelector('.form-control').value;
                    getWeatherDetails(city);
                  }}
                >
                  Search
                </button>
              </div>

              {/* Result Section */}
              <div className="col-md-12 text-center mt-5">
                <div className="shadow rounded wetherResultBox p-4 bg-light d-inline-block">
                  <h2 className="text-dark">{data.name || "City Name"}</h2>
                  <h4 className="text-muted">
                    Temperature: {data.main ? `${data.main.temp}°C` : "28°C"}
                  </h4>
                  <img
                    src={data.weather ? `OIP.jpg${data.weather[0].icon}@2x.png` : "/OIP.jpg"}
                    alt="weather icon"
                    width="80"
                    height="80"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
