import "./App.css";
import {
  Box,
  Container,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import theme from "./styles/theme";
import AppBar from "./components/appbar/appbar";
import Banner from "./components/banner/banner";
import Promotions from "./components/promotions/promotions";
import Products from "./components/products/products";
import CartPage from "./components/cart/cart";
import { CartProvider } from "./context/CartContext";

function HomePage() {
  return (
    <Container maxWidth="xl" sx={{ background: "#fff" }}>
      <AppBar />
      <Banner />
      <Promotions />
      <Box display="flex">
        <Typography variant="h4" lineHeight={2} textAlign="center">
          Featured Products
        </Typography>
      </Box>
      <Products />
    </Container>
  );
}

function ProductsPage() {
  return (
    <Container maxWidth="xl" sx={{ background: "#fff" }}>
      <AppBar />
      <Box display="flex">
        <Typography variant="h4" lineHeight={2} textAlign="center">
          Products
        </Typography>
      </Box>
      <Products />
    </Container>
  );
}

function App() {
  useEffect(() => {
    document.title = "Welcome to Marketplace";
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CartProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
