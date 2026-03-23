import { styled } from "@mui/material/styles";
import { Box } from "@mui/system";
import { Colors } from "..";
import { Typography } from "@mui/material";

export const PromotionsContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  overflow: "hidden",
  padding: "20px 0px 20px 0px",
  background: Colors.primary,
}));

export const MessageText = styled(Typography)(() => ({
  fontFamily: "'Montez', cursive",
  color: Colors.white,
  fontSize: "1.5em",
}));