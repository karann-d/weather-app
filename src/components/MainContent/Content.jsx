import React from "react";
import { Grid, Typography } from "@mui/material";
import WavesIcon from "@mui/icons-material/Waves";
import OpacityIcon from "@mui/icons-material/Opacity";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useGlobalContext } from "../../context/Context";
function Content() {
  const { userQuery } = useGlobalContext();
  const speedRes = userQuery.windSpeed;
  const windSpeed = (speedRes * 3.6).toFixed(1);
  const humidityRes = userQuery.humidity;
  const humidity = Math.round(humidityRes);

  return (
    <div>
      <Grid container>
        <Grid container sx={{ flexFlow: "row wrap" }} spacing={3}>
          <Grid
            container
            sx={{ flexFlow: "column", textAlign: "center" }}
            spacing={1}
          >
            <Grid
              container
              sx={{ flexFlow: "row wrap", alignItems: "center" }}
              spacing={1}
            >
              <WavesIcon />
              <Typography variant="body2">Wind</Typography>
            </Grid>
            <Typography>{windSpeed} km/h</Typography>
          </Grid>
          <Grid
            container
            sx={{ flexFlow: "column", textAlign: "center" }}
            spacing={1}
          >
            <Grid
              container
              sx={{ flexFlow: "row wrap", alignItems: "center" }}
              spacing={1}
            >
              <OpacityIcon />
              <Typography variant="body2">Humidity</Typography>
            </Grid>
            <Typography>{humidity}%</Typography>
          </Grid>
          <Grid
            container
            sx={{ flexFlow: "column", textAlign: "center" }}
            spacing={1}
          >
            <Grid
              container
              sx={{ flexFlow: "row wrap", alignItems: "center" }}
              spacing={1}
            >
              <LightModeIcon />
              <Typography variant="body2">UVI</Typography>
            </Grid>
            <Typography>{userQuery.uv}</Typography>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
}

export default Content;
