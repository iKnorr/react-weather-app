import axios from 'axios';

export default axios.create({
  baseURL: 'https://api.weatherapi.com/v1',
  headers: {
    key: process.env.REACT_APP_WEATHER_API_KEY,
  },
});
