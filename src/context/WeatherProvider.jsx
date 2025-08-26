import Context from "./Context";
import { useState } from "react";

const WeatherProvider = ({ children }) => {
  const [userQuery, setUserQuery] = useState({
    city: "",
    state: "",
    temp: "0",
    sunrise: "00:00",
    windSpeed: "",
    humidity: "",
    uv: "0",
    type: "",
  });

  return (
    <Context.Provider value={{ userQuery, setUserQuery }}>
      {children}
    </Context.Provider>
  );
};

export default WeatherProvider;
