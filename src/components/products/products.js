import { Box, Container } from "@mui/material";
import { products } from "../../data/productsdata";
import SingleProduct from "./singleProducts";

export default function Products() {
  return (
    <Container maxWidth="xl">
      <Box
        sx={{
          mt: 2,
          mb: 2,
          px: { xs: 1, sm: 2 },
          display: "grid",
          gap: 2.5,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
        }}
      >
        {products.map((product) => (
          <Box
            key={product.id}
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <SingleProduct product={product} />
          </Box>
        ))}
      </Box>
    </Container>
  );
}