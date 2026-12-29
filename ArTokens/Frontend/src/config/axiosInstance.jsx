import axios from 'axios';

export const axiosInstance = axios.create({
    baseURL: "https://fakestoreapi.com",
})

axiosInstance.interceptors.response.use(
    (response) => {
        console.log("API Response", response)
        return response
    },
    (err) => {
        
    }
)