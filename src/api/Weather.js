import axios from "axios";

export const getWeather = async () => {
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
