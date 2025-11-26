import { useState } from 'react'
import { InfoBox } from "./InfoBox.jsx"
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import './SearchBox.css'

function SearchBox({updateInfo}) {
    let [city, setCity] = useState(""); 
    let [error, setError] = useState(false);

    const API_URL = import.meta.env.VITE_API_URL;
    const API_KEY = import.meta.env.VITE_API_KEY;

        let getWeatherInfo = async () => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        let result = {
            city: city,
            tempMax : (jsonResponse.main.temp_max - 273.15).toFixed(2),
            tempMin : (jsonResponse.main.temp_min - 273.15).toFixed(2),
            humidity : jsonResponse.main.humidity,
            temp : (jsonResponse.main.feels_like - 273.15).toFixed(2),
            weather: jsonResponse.weather[0].description,
        };
          console.log(result);
          return result;
      };

    let handleChange = (event) => {
        setCity(event.target.value);    
        console.log(event.target.value);
    };  

    let handleSubmit = async (event) => {
      try{
        event.preventDefault();
        console.log(city);
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
      }catch(err){
        setError(true)
      }
    };
    
  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField  
            id="city"
            label="City Name"
            variant="outlined"
            value={city}
            onChange={handleChange}
            required
        />
        <br></br>
        <br></br>
        <Button variant="contained" type="submit">Search</Button>  
        {error && <p style={{color: "red"}}>Sorry, No such place exists in our API!</p>}
      </form>
    </div>  
  );
}

export { SearchBox };
