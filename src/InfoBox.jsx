import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import SunnyIcon from "@mui/icons-material/Sunny";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import "./InfoBox.css";

function InfoBox({ info }) {
  const HOT_URL =
    "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";

  const COLD_URL =
    "https://media.istockphoto.com/id/533292615/photo/alley-in-snowy-morning.webp?a=1&b=1&s=612x612&w=0&k=20&c=lWg4-TOkhEYtApLovZTgr8Gl4hCl1ttNVXNQjRJ161c=";

  const RAIN_URL =
    "https://media.istockphoto.com/id/1429701799/photo/raindrops-on-asphalt-rain-rainy-weather-downpour.webp?a=1&b=1&s=612x612&w=0&k=20&c=jc45vpqNDgrvRZAn2foO82IhW9rUeXbQfxvLZaDW8H8=";

  return (
    <div className="InfoBox">
      <h1>Weather Info</h1>
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.humidity > 80
                ? RAIN_URL
                : info.temp > 15
                ? HOT_URL
                : COLD_URL
            }
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}{
              info.humidity > 80
                ? <ThunderstormIcon />
                : info.temp > 15
                ? <SunnyIcon />
                : <AcUnitIcon />
                }
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              <div>Temperature : {info.temp}&deg;C</div>
              <div>Minimum Temperature : {info.tempMin}&deg;C</div>
              <div>Maximum Temperature : {info.tempMax}&deg;C</div>
              <div>Humidity : {info.humidity}</div>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export { InfoBox };
