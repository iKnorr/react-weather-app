import axios from 'axios';

export default axios.create({
  baseURL: 'http://api.weatherapi.com/v1',
  headers: {
    key: 'REMOVED_API_KEY',
  },
});
