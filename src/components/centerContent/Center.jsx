import React, { use } from "react";
import { Box, Typography } from "@mui/material";
import Context, { useGlobalContext } from "../../context/Context";
import { useContext } from "react";

function Center() {
  const { userQuery } = useGlobalContext();
  const sortedTime = userQuery.sunrise;
  const sunRiseTime = sortedTime.slice(0, 5);

  return (
    <div>
      <Box
        sx={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          top: "19%",
          left: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          {userQuery.temp}°
        </Typography>
        <Typography>{userQuery.city}</Typography>
        <Typography>Sunrise at {sunRiseTime}</Typography>
        <Typography> {userQuery.type}</Typography>
      </Box>
    </div>
  );
}

export default Center;
