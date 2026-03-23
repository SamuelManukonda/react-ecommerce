import {
  Box,
  Button,
  Container,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AppBar from "../appbar/appbar";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const navigate = useNavigate();
  const {
    cartItems,
    cartTotal,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <Container maxWidth="xl" sx={{ background: "#fff", minHeight: "100vh" }}>
      <AppBar />
      <Box sx={{ maxWidth: 760, margin: "20px auto", padding: "0 12px" }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          View Cart
        </Typography>

        {cartItems.length === 0 ? (
          <>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Your cart is empty.
            </Typography>
            <Button variant="contained" onClick={() => navigate("/")}>
              Continue Shopping
            </Button>
          </>
        ) : (
          <>
            <List>
              {cartItems.map((item) => (
                <ListItem
                  key={item.id}
                  divider
                  secondaryAction={
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 1 }}
                    >
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => decreaseQty(item.id)}
                      >
                        -
                      </Button>
                      <Typography variant="body2">{item.qty}</Typography>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => increaseQty(item.id)}
                      >
                        +
                      </Button>
                      <Button
                        color="error"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </Button>
                    </Box>
                  }
                >
                  <ListItemText
                    primary={item.name}
                    secondary={`Qty: ${item.qty} • $${Number(item.price).toFixed(2)}`}
                  />
                </ListItem>
              ))}
            </List>

            <Typography variant="h6" sx={{ mt: 2 }}>
              Total: ${cartTotal.toFixed(2)}
            </Typography>

            <Box sx={{ display: "flex", gap: 1.5, mt: 2 }}>
              <Button variant="outlined" onClick={() => navigate("/")}>
                Continue Shopping
              </Button>
              <Button color="error" onClick={clearCart}>
                Clear Cart
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Container>
  );
}
