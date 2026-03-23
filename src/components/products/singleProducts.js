import { useState } from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import {
  ProdcutAddToCart,
  Product,
  ProductImage,
  ProductsFavButton,
} from "../../styles/theme/products";
import ProductMeta from "./productMeta";
import { useCart } from "../../context/CartContext";

export default function SingleProduct({ product }) {
  const [isFav, setIsFav] = useState(false);
  const { addToCart } = useCart();

  return (
    <Product>
      <ProductImage src={product.image} alt={product.name} />
      <ProductsFavButton isFav={isFav} onClick={() => setIsFav(!isFav)}>
        {isFav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      </ProductsFavButton>
      <ProductMeta product={product} />
      <ProdcutAddToCart show onClick={() => addToCart(product)}>
        Add to cart
      </ProdcutAddToCart>
    </Product>
  );
}