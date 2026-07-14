
import React from "react";
import summer from "../assets/summer.jpg";
import winter from "../assets/winter.jpg";
import cloudy from "../assets/cloud.jpg";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import "./PrintWheather.css";

export default function PrintWheather({ tempInfo }) {
  const { tempMax, tempMin, date } = tempInfo;

  // Handle fallback or loading/empty state gracefully
  if (tempMax === null) return null;

  // Image conditions logic mapped cleanly
  let weatherImg = winter;
  let weatherStatus = "Cold Wave";

  if (tempMax > 30) {
    weatherImg = summer;
    weatherStatus = "Hazy Sunshine";
  } else if (tempMax > 20) {
    weatherImg = cloudy;
    weatherStatus = "Mostly Clear";
  }

  return (
    <div className="box">
      <Card style={{ width: "20rem", height: "27rem" }}>
        <CardActionArea>
          <CardMedia
            component="img"
            image={weatherImg}
            style={{
              width: "100%",
              height: "12rem",
              objectPosition: "center",
              objectFit: "cover",
            }}
          />
          <CardContent style={{ textAlign: "center" }}>
            <Typography gutterBottom variant="h6" component="div">
              Date: {date}
            </Typography>
            <Typography gutterBottom variant="h5" component="div">
              MaxTemp: {tempMax} <sup>o</sup>C
            </Typography>
            <Typography gutterBottom variant="h5" component="div">
              MinTemp: {tempMin} <sup>o</sup>C
            </Typography>
            <hr style={{ border: "0.5px solid #eee", margin: "1rem 0" }} />
            <Typography gutterBottom variant="h5" component="div" color="text.secondary">
              {weatherStatus}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </div>
  );
}
