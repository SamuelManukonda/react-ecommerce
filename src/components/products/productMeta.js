import { Typography } from "@mui/material";
import { ProductMetaWrapper } from "../../styles/theme/products";

export default function ProductMeta({ product }) {
  return (
    <ProductMetaWrapper>
      <Typography variant="h5" lineHeight={2}>
        {product.name}
      </Typography>
      <Typography variant="body1" lineHeight={2}>
        {product.price}
      </Typography>
      <Typography variant="body1" lineHeight={2}>
        {product.description}
      </Typography>
    </ProductMetaWrapper>
  );
}
