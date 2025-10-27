import axios from "axios";
const API_URL = "http://localhost:5000/properties";

export const getProperties = () => axios.get(API_URL);
export const addProperty = (data) => axios.post(API_URL, data);
