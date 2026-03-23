import { Badge, Divider, ListItemButton, ListItemIcon } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { MyList } from "../../styles/theme/AppBar";
import ShoppingCardIcon from "@mui/icons-material/ShoppingCart";
import FavouriteIcon from "@mui/icons-material/Favorite";
import PersonIcon from "@mui/icons-material/Person";
import { useCart } from "../../context/CartContext";

export default function Actions() {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  return (
    <MyList>
      <ListItemButton
        sx={{ justifyContent: "center" }}
        onClick={() => navigate("/cart")}
      >
        <ListItemIcon sx={{ justifyContent: "center", display: "flex" }}>
          <Badge badgeContent={cartCount} color="secondary">
            <ShoppingCardIcon />
          </Badge>
          <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
        </ListItemIcon>
      </ListItemButton>

      <ListItemButton sx={{ justifyContent: "center" }}>
        <ListItemIcon sx={{ justifyContent: "center", display: "flex" }}>
          <FavouriteIcon />
          <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
        </ListItemIcon>
      </ListItemButton>

      <ListItemButton sx={{ justifyContent: "center" }}>
        <ListItemIcon sx={{ justifyContent: "center", display: "flex" }}>
          <PersonIcon />
          <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
        </ListItemIcon>
      </ListItemButton>
    </MyList>
  );
}
