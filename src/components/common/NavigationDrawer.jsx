import React from "react";
import { Drawer, List, ListItem, ListItemText } from "@mui/material";

function NavigationDrawer() {
  return (
    <Drawer variant="permanent" anchor="left">
      <List>
        <ListItem button>
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Settings" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="About" />
        </ListItem>
      </List>
    </Drawer>
  );
}

export default NavigationDrawer;
