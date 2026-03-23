import { Typography } from "@mui/material";
import {
  BannerContainer,
  BannerContent,
  BannerDescription,
  BannerImage,
  BannerTitle,
} from "../../styles/theme/banner";

export default function Banner() {
  return (
    <BannerContainer>
      <BannerImage src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
      <BannerContent>
        <Typography variant="h6">Huge Collection</Typography>
        <BannerTitle variant="h2">Cars</BannerTitle>
        <BannerDescription variant="subtitle">
          Explore our wide range of cars, from sporty convertibles to luxurious
          sedans. Find the perfect car to match your style and elevate your
          driving experience. Shop now and discover the latest trends in cars!
        </BannerDescription>
      </BannerContent>
    </BannerContainer>
  );
}
