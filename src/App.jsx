import { useEffect } from "react";
import Center from "./components/centerContent/Center";
import Content from "./components/MainContent/Content";
import { useGlobalContext } from "./context/Context";
import { Container, Box, Card, CardMedia, CardContent } from "@mui/material";
import "./App.css";
import axios from "axios";
import Search from "./components/Search/Search";

function App() {
  const { userQuery, setUserQuery } = useGlobalContext();

  const bgWeb =
    "https://images.pexels.com/photos/2849133/pexels-photo-2849133.jpeg";
  const sunWeb =
    "https://images.pexels.com/photos/31967940/pexels-photo-31967940.jpeg";
  const rainWeb =
    "https://images.pexels.com/photos/31967940/pexels-photo-31967940.jpeg";
  const winterWeb =
    "https://images.pexels.com/photos/6017481/pexels-photo-6017481.jpeg";

  const getWeather = async () => {
    try {
      // Combine city and state safely
      const cityState = encodeURIComponent(
        userQuery.city + "," + userQuery.state
      );

      // Full URL for API call
      const url =
        "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" +
        cityState +
        "/?unitGroup=metric&include=hours,current&key=9YSQRSYX54QPTGX2CVVQ5AVD6";

      const { data } = await axios.get(url);

      console.log(data);

      // Update userQuery with weather data
      setUserQuery((prev) => ({
        ...prev,
        temp: data.currentConditions.temp,
        sunrise: data.currentConditions.sunrise,
        windSpeed: data.currentConditions.windspeed,
        humidity: data.currentConditions.humidity,
        uv: data.currentConditions.uvindex,
      }));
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
          }}
        >
          <Search getWeather={getWeather} />
          <Center />
          <CardMedia
            component="img"
            alt="weather"
            sx={{ height: 200, width: "100%" }}
            image={sunWeb}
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
