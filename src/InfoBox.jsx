import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({Info}) {
  const INIT_IMG = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80";

const HOT_IMG =
  "https://images.pexels.com/photos/912110/pexels-photo-912110.jpeg";

const COLD_IMG =
  "https://images.pexels.com/photos/688660/pexels-photo-688660.jpeg";

const RAINY_IMG =
  "https://images.pexels.com/photos/110874/pexels-photo-110874.jpeg";

const CLOUDY_IMG =
  "https://images.pexels.com/photos/531756/pexels-photo-531756.jpeg";
  return (
    <div className="InfoBox">
     
      <div className="cardContainer">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          component="img"
          sx={{ height: 140, objectFit: 'cover' }}
          image={Info.humidity > 80 ? RAINY_IMG : Info.temp > 25 ? HOT_IMG : COLD_IMG}
          alt="Weather scenery"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {Info.city}
            {/* {Info.humidity > 80 ? <ThunderstormIcon /> : Info.temp > 25 ? <WbSunnyIcon /> : <AcUnitIcon />} */}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
            <p>Temperature: {Info.temp}°C</p>
            <p>Humidity: {Info.humidity}%</p>
            <p>Min Temperature: {Info.temp_min}°C</p>
            <p>Max Temperature: {Info.temp_max}°C</p>
            <p>The weather can be described as <i>{Info.weather}</i> and feels like: {Info.feelslike}°C</p>
          </Typography>
        </CardContent>

      </Card>
      </div>
    </div>
  )
}