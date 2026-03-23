import { Box, Button, IconButton, styled } from "@mui/material";
import { Colors } from "..";

export const Product = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  width: "100%",
  maxWidth: "260px",
  padding: "10px",
}));

export const ProductImage = styled("img")(({ src }) => ({
  width: "100%",
  height: "180px",
  objectFit: "cover",
  padding: "10px",
  background: Colors.light_gray,
}));

export const ProductsActionButton = styled(IconButton)(() => ({
  background: Colors.white,
  margin: "4px",
  "&:hover": {
    background: Colors.primary_dark,
  },
}));

export const ProductsFavButton = styled(ProductsActionButton, {
  shouldForwardProp: (prop) => prop !== "isFav",
})(({ isFav }) => ({
  color: isFav ? Colors.primary : Colors.black,
}));

export const ProdcutAddToCart = styled(Button)(({ show }) => ({
  width: "120px",
  fontSize: "12px",
  display: show ? "block" : "none",
  background: Colors.white,
  opacity: 0.9,
}));

export const ProductMetaWrapper = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexDirection: "column",
}));
