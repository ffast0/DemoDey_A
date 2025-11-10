import axios from "axios";


const instance = axios.create({
  baseURL: 'https://68c808415d8d9f51473405c6.mockapi.io',
  headers: {'Content-Type': 'application/json'}
});

export default instance
