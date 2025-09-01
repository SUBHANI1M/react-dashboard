// import React from "react";
// import {
//   Box,
//   AppBar,
//   Toolbar,
//   Typography,
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Divider,
// } from "@mui/material";
// import HomeIcon from "@mui/icons-material/Home";
// import SettingsIcon from "@mui/icons-material/Settings";
// import InfoIcon from "@mui/icons-material/Info";
// import ReusableTabs from "../common/ReusableTabs";

// const drawerWidth = 220;

// const DashboardLayout = () => {
//   const menuItems = [
//     { text: "Home", icon: <HomeIcon /> },
//     { text: "Settings", icon: <SettingsIcon /> },
//     { text: "About", icon: <InfoIcon /> },
//   ];

//   return (
//     <Box sx={{ display: "flex" }}>
//       {/* Sidebar Drawer */}
//       <Drawer
//         variant="permanent"
//         sx={{
//           width: drawerWidth,
//           flexShrink: 0,
//           [`& .MuiDrawer-paper`]: {
//             width: drawerWidth,
//             boxSizing: "border-box",
//             background: "linear-gradient(180deg, #1976d2, #1565c0)",
//             color: "#fff",
//           },
//         }}
//       >
//         <Toolbar />
//         <Box sx={{ p: 2 }}>
//           <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
//             My Dashboard
//           </Typography>
//           <Typography variant="body2">Welcome back 👋</Typography>
//         </Box>

//         <Divider sx={{ bgcolor: "rgba(255,255,255,0.3)" }} />

//         {/* Navigation Menu */}
//         <List>
//           {menuItems.map((item, index) => (
//             <ListItem key={index} disablePadding>
//               <ListItemButton
//                 sx={{
//                   color: "#fff",
//                   "&:hover": {
//                     background: "rgba(255,255,255,0.1)",
//                   },
//                 }}
//               >
//                 <ListItemIcon sx={{ color: "#fff" }}>{item.icon}</ListItemIcon>
//                 <ListItemText primary={item.text} />
//               </ListItemButton>
//             </ListItem>
//           ))}
//         </List>
//       </Drawer>

//       {/* Main Content */}
//       <Box
//         component="main"
//         sx={{ flexGrow: 1, bgcolor: "#f4f6f8", minHeight: "100vh" }}
//       >
//         <AppBar
//           position="fixed"
//           sx={{
//             width: `calc(100% - ${drawerWidth}px)`,
//             ml: `${drawerWidth}px`,
//             background: "#fff",
//             boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
//             color: "#333",
//           }}
//         >
//           <Toolbar>
//             <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
//               Dashboard Overview
//             </Typography>
//           </Toolbar>
//         </AppBar>

//         {/* Content Section */}
//         <Toolbar />
//         <Box sx={{ p: 3 }}>
//           <ReusableTabs />
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default DashboardLayout;
import React, { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useMediaQuery,
} from "@mui/material";
import { Menu as MenuIcon, Home, Settings, Person } from "@mui/icons-material";
import ReusableTabs from "../common/ReusableTabs";

const drawerWidth = 220;

const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width:900px)");

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawerContent = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
        My Dashboard
      </Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Welcome back 👋
      </Typography>
      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)", mb: 2 }} />
      <List>
        <ListItem button>
          <ListItemIcon sx={{ color: "#fff" }}>
            <Home />
          </ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem button>
          <ListItemIcon sx={{ color: "#fff" }}>
            <Person />
          </ListItemIcon>
          <ListItemText primary="Profile" />
        </ListItem>
        <ListItem button>
          <ListItemIcon sx={{ color: "#fff" }}>
            <Settings />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar Drawer */}
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              background: "linear-gradient(180deg, #1976d2, #1565c0)",
              color: "#fff",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              background: "linear-gradient(180deg, #1976d2, #1565c0)",
              color: "#fff",
            },
          }}
        >
          <Toolbar />
          {drawerContent}
        </Drawer>
      )}

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#f4f6f8",
          minHeight: "100vh",
        }}
      >
        <AppBar
          position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` },
            background: "#fff",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
            color: "#333",
          }}
        >
          <Toolbar>
            {isMobile && (
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            )}
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
              Dashboard Overview
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Content Section */}
        <Toolbar />
        <Box sx={{ p: 3 }}>
          <ReusableTabs />
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
