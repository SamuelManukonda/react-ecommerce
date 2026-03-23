import { createTheme } from "@mui/material";

export const Colors = {
  primary: "#1976d2",
  secondary: "#dc004e",
  background: "#f5f5f5",
  textPrimary: "#000000",
  textSecondary: "#666666",
  success: "#4caf50",
  error: "#f44336",
  warning: "#ff9800",
  info: "#2196f3",
  light: "#ffffff",
  dark: "#000000",
  muted: "#999999",

  //////
  // grays
  /////
  dim_gray: "#f0f0f0",
  light_gray: "#d3d3d3",
  gray: "#808080",
  dark_gray: "#a9a9a9",
  dove_gray: "#696969",
  // solid colors
  black: "#000000",
  white: "#ffffff",
};

const theme = createTheme({
  palette: {
    primary: {
      main: Colors.primary,
    },
    secondary: {
      main: Colors.secondary,
    },
  },

  components: {
    MuiIconButton: {
      defaultProps: {
        disableRipple: true,
      },
    },
  },
});

export default theme;
