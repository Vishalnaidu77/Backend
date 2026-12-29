import React from 'react'
import { axiosInstance } from './config/axiosInstance'

const App = () => {

  const getData = async () => {
    try {
      const result = await axiosInstance.get("/products")
      console.log("Res from UI: ", result)
    } catch (err) {
      throw err
    }
  }

  getData();

  return (
    <div>
      <h1>Jai Sita Ram</h1>
    </div>
  )
}

export default App
