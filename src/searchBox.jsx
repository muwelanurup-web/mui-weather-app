import TextField from '@mui/material/TextField';
import { useState } from 'react';
import Button from '@mui/material/Button';
import './searchBox.css';

export default function SearchBox({updateWeatherInfo}) {

    let [city, setCity] = useState('');
    let[error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "c74c03c4b10981182683e5ba3016067c"; 

    let getWeatherinfo = async () =>{
        try{
        let response =  await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
        let data = await response.json();
        console.log(data);
        let result = {
            city: city,
            temp: data.main.temp,
            temp_min: data.main.temp_min,
            temp_max: data.main.temp_max,
            humidity: data.main.humidity,
            feelslike:data.main.feels_like,
            weather: data.weather[0].description
        };
        console.log(result);
        return result;
    } catch (error) {
         throw error;
    }
    }

    let handleChange = (e) => {
        setCity(e.target.value);
    };

    let handleSubmit = async (e) => {
        try{
        e.preventDefault();
        
        let info =await getWeatherinfo();
        updateWeatherInfo(info);
        setCity('');
        } catch (error) {
            setError(true);
            console.error(error);
        }
    }
    return (
        <div className="searchBox">
         
            <form onSubmit={handleSubmit}>
                <TextField id="outlined-basic" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
                <br /> <br />
                <Button variant="contained" type="submit">
                    Search
                </Button>
                {error && <p style={{color: 'red'}}>City not found. Please try again.</p>}
            </form>
        </div>
    )
}