import React, { useState } from "react";
import { TextField, Container, Button } from "@mui/material";
import { useGlobalContext } from "../../context/Context";
import SearchIcon from "@mui/icons-material/Search";

function Search({ getWeather }) {
  const { userQuery, setUserQuery } = useGlobalContext();
  const [inputValue, setInputValue] = useState(
    [userQuery.city, userQuery.state].filter(Boolean).join(", ")
  );

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleBlur = () => {
    const [city, state] = inputValue.split(",").map((v) => v.trim());
    setUserQuery({ ...userQuery, city: city || "", state: state || "" });
  };

  return (
    <Container>
      <TextField
        onSelect={(e) => e.preventDefault()}
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        label="Enter City"
        variant="standard"
        sx={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          padding: "0px",
        }}
      />
      <Button
        sx={{
          position: "absolute",
          right: "8px",
          top: "15px",
        }}
        onClick={getWeather}
      >
        <SearchIcon />
      </Button>
    </Container>
  );
}

export default Search;
