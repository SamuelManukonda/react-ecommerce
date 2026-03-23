import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Colors } from "..";

export const BannerContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  width: "100%",
  height: "100%",
  padding: " 0px 0px",
  backgroundColor: Colors.light_gray,
}));


export const BannerImage = styled('img')(({src,theme}) => ({
  src: `url(${src})`,
  width: '500px',

}))


export const BannerContent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  maxWidth: 420,
  padding: "30px",
}));

export const BannerTitle = styled(Typography)(({ theme }) => ({
  lineHeight: 1.5,
  fontSize: "72px",
  marginBottom: "20px",
}));

export const BannerDescription = styled(Typography)(({ theme }) => ({
  lineHeight: 1.25,
  linespacing: "1.25em",
  marginBottom: "3em",
}));
