// app/src/context/Context.js
import { createContext, useContext } from "react";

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
