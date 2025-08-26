import { useState, useReducer, useEffect } from "react";
import Center from "./components/centerContent/Center";
import Content from "./components/MainContent/Content";
import { useGlobalContext } from "./context/Context";
import {
  Container,
  Box,
  Card,
  CardMedia,
  CardContent,
  Switch,
} from "@mui/material";
import "./App.css";
import axios from "axios";
import Search from "./components/Search/Search";

function App() {
  const bgWeb =
    "https://images.pexels.com/photos/2849133/pexels-photo-2849133.jpeg";

  const { userQuery, setUserQuery } = useGlobalContext();
  const bgObject = {
    rain: "https://images.pexels.com/photos/9206097/pexels-photo-9206097.jpeg",
    sun: "https://images.pexels.com/photos/31967940/pexels-photo-31967940.jpeg",
    winter:
      "https://images.pexels.com/photos/6017481/pexels-photo-6017481.jpeg",
    cloudy: "https://images.pexels.com/photos/209845/pexels-photo-209845.jpeg",
  };
  const intialState = {
    bg: "https://images.pexels.com/photos/31967940/pexels-photo-31967940.jpeg",
  };
  function reducer(state, action) {
    switch (action.type) {
      case "rain":
        return { ...state, bg: bgObject.rain };
      case "cloudy":
        return { ...state, bg: bgObject.cloudy };
      case "sun":
        return { ...state, bg: bgObject.sun };
      case "winter":
        return { ...state, bg: bgObject.winter };
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, intialState);

  const getWeather = async () => {
    try {
      const cityState = encodeURIComponent(
        userQuery.city + "," + userQuery.state
      );

      const url =
        "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" +
        cityState +
        "/?unitGroup=metric&include=hours,current&key=9YSQRSYX54QPTGX2CVVQ5AVD6";

      const { data } = await axios.get(url);

      console.log(data);

      setUserQuery((prev) => ({
        ...prev,
        temp: data.currentConditions.temp,
        sunrise: data.currentConditions.sunrise,
        windSpeed: data.currentConditions.windspeed,
        humidity: data.currentConditions.humidity,
        uv: data.currentConditions.uvindex,
        type: data.currentConditions.icon,
      }));
      if (data.currentConditions.icon.includes("rain")) {
        dispatch({ type: "rain" });
        console.log("rain");
      } else if (
        data.currentConditions.icon.includes("cloudy") ||
        data.currentConditions.icon.includes("partly-cloudy-day")
      ) {
        dispatch({ type: "cloudy" });
        console.log("cloudy");
      } else {
        dispatch({ type: "sun" });
        console.log("sun");
      }
    } catch (err) {
      console.error("Weather API Error:", err);
    }
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        backgroundImage: `url(${bgWeb})`,
        backgroundSize: "cover",
        backgroundPosition: "bottom-center",
        width: "100%",
        height: "100vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <Card
          sx={{
            maxWidth: 600,
            height: 300,
            borderRadius: 3,
            backgroundColor: "#212121",
            position: "relative",
            transition: "transform 2s ease-in-out",
          }}
        >
          <Search getWeather={getWeather} />
          <Center />
          <CardMedia
            component="img"
            alt="weather"
            sx={{
              height: 200,
              width: "100%",
            }}
            key={state.bg}
            image={state.bg}
          />
          <CardContent>
            <Content />
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}

export default App;
