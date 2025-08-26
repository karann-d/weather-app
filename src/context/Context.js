// app/src/context/Context.js
import { createContext, useContext } from "react";
import { getWeather } from "../api/Weather";

const Context = createContext({
  userQuery: {
    city: "",
    state: "",
    temp: "",
    sunrise: "",
    windSpeed: "",
    humidity: "",
    uviIndex: "",
  },

  setUserQuery: () => {},
});

export const useGlobalContext = () => {
  return useContext(Context);
};

export default Context;
