import {
  AppBarContainer,
  AppBarHeader,
  MyList,
} from "../../styles/theme/AppBar";
import { ListItemButton, ListItemText } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import Actions from "./action";

export default function AppBar() {
  const navigate = useNavigate();

  return (
    <AppBarContainer>
      <AppBarHeader onClick={() => navigate("/home")} sx={{ cursor: "pointer" }}>
        Drive
      </AppBarHeader>
      <MyList>
        <ListItemText
          primary="Home"
          onClick={() => navigate("/home")}
          sx={{ cursor: "pointer" }}
        />
        <ListItemText primary="Categories" />
        <ListItemText
          primary="Products"
          onClick={() => navigate("/products")}
          sx={{ cursor: "pointer" }}
        />
        <ListItemText primary="Contact Us" />
        <ListItemButton>
          <SearchIcon />
        </ListItemButton>
      </MyList>
      <Actions />
    </AppBarContainer>
  );
}
