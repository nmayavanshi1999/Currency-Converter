import axios from "axios";

const currencyInstance = axios.create({
    baseURL:"https://open.er-api.com/v6/latest",
})
 
export default currencyInstance;