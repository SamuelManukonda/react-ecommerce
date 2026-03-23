import { styled } from "@mui/material/styles";
import { List, Typography } from "@mui/material";
import "@fontsource/montez";
import { Box } from "@mui/system";
import { Colors } from "..";


// container
export const AppBarContainer = styled(Box)(() => ({
  display: "flex",
  marginTop: 4,
  justifyContent: "center",
  alignItems: "center",
  padding: "2px 8px",
}));


// header
export const AppBarHeader = styled(Typography)(() => ({
  padding: "4px",
  flexGrow: 1,
  fontSize: "3em",
  fontFamily: "'Montez', cursive",
  color: Colors.secondary,
}));


export const MyList = styled(List)(() => ({
  display: "flex",
  flexGrow: 3,
  justifyContent: "center",
  alignItems: "center",
}));