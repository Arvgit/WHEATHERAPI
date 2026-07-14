
import React, { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import TextField from "@mui/material/TextField";
import PrintWheather from "./PrintWheather.jsx";
import "./InpLocation.css";
import axios from "axios";

export default function InpLocation() {
  const url = "https://geocoding-api.open-meteo.com/v1/search?";
  const url2 = "https://api.open-meteo.com/v1/forecast?";

  const [country, setCountry] = useState({ countryName: "" });
  const [error, setError] = useState("");
  const [tempInfo, setTempInfo] = useState({
    date: "",
    tempMax: null,
    tempMin: null,
  });

  const handleOnChange = (event) => {
    setCountry({
      ...country,
      [event.target.name]: event.target.value,
    });
  };

  const handleOnClick = async () => {
    if (!country.countryName.trim()) return;

    try {
      setError(""); // Clear previous errors
      let cityData = await axios.get(
        `${url}name=${country.countryName}&count=1&language=en&format=json`
      );

      // Check if location exists
      if (!cityData.data.results || cityData.data.results.length === 0) {
        throw new Error("Location not found");
      }

      // FIXED: Correctly assignment of longitude
      let latitude = cityData.data.results[0].latitude;
      let longitude = cityData.data.results[0].longitude; 

      let cityWheather = await axios.get(
        `${url2}latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&current=temperature_2m&forecast_days=1`
      );

      setCountry({ countryName: "" });
      
      // FIXED: Grab the first element [0] from the arrays provided by Open-Meteo
      setTempInfo({
        date: cityWheather.data.daily.time[0],
        tempMax: cityWheather.data.daily.temperature_2m_max[0],
        tempMin: cityWheather.data.daily.temperature_2m_min[0],
      });

    } catch (err) {
      setError("Invalid Location");
      // FIXED: Reset temp info to null/empty values instead of string "Invalid" to prevent broken logic
      setTempInfo({
        date: "N/A",
        tempMax: null,
        tempMin: null,
      });
    }
  };

  // Automatically clear error notice when user types again
  useEffect(() => {
    if (error) setError("");
  }, [country.countryName]);

  return (
    <div className="app-wrapper">
      <div className="container">
        <TextField
          id="Location"
          onChange={handleOnChange}
          name="countryName"
          value={country.countryName}
          label="Location"
          variant="outlined"
        />
        <Button
          onClick={handleOnClick}
          variant="contained"
          endIcon={<SendIcon />}
        >
          Search
        </Button>
        {error && <h3 style={{ color: "red", margin: "0.5rem 0" }}>{error}</h3>}
      </div>
      {/* Render weather card if data exists */}
      {tempInfo.tempMax !== null && <PrintWheather tempInfo={tempInfo} />}
    </div>
  );
}
