import { useState, useEffect } from 'react'  // Import useEffect if not already
import { SearchBox } from './SearchBox'
import { InfoBox } from './InfoBox';

function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelslike: 24.84,
        temp: 25.05,
        tempMin: 25.05,
        tempMax: 25.05,
        humidity: 60 
    });

    console.log("Current weatherInfo:", weatherInfo);

    // Dynamic background based on weather
    useEffect(() => {
        const body = document.body;
        body.className = '';  // Reset

        if (weatherInfo.humidity > 80) {
            body.classList.add('rainy');
        } else if (parseFloat(weatherInfo.temp) > 25) {
            body.classList.add('hot');
        } else if (parseFloat(weatherInfo.temp) < 10) {
            body.classList.add('cold');
        } else {
            body.classList.add('default');
        }
    }, [weatherInfo.temp, weatherInfo.humidity]);  // Depend on temp & humidity

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo); 
    };

    return(
        <div style={{textAlign: "center"}}>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />
        </div>
    )
}

export { WeatherApp }