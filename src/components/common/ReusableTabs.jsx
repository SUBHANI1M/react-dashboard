import React, { useState } from "react";
import { Tabs, Tab, Box, Typography } from "@mui/material";
import { Home, Settings, Info } from "@mui/icons-material";

const tabData = [
  {
    label: "Home",
    icon: <Home />,
    content:
      "Welcome to the Home Tab  ! Here you can view an overview of yourapplication’s activity and quick insights",
  },
  {
    label: "Settings",
    icon: <Settings />,
    content: "Manage your settings here.",
  },
  { label: "About", icon: <Info />, content: "This is an about section ℹ️" },
];

const ReusableTabs = () => {
  const [selected, setSelected] = useState(0);

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        p: 3,
        borderRadius: 3,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        minHeight: "300px",
      }}
    >
      <Tabs
        value={selected}
        onChange={(e, newVal) => setSelected(newVal)}
        variant="fullWidth"
        sx={{
          "& .MuiTab-root": {
            fontWeight: "bold",
            textTransform: "none",
          },
          "& .Mui-selected": {
            color: "#1976d2 !important",
          },
          "& .MuiTabs-indicator": {
            backgroundColor: "#1976d2",
          },
        }}
      >
        {tabData.map((tab, index) => (
          <Tab key={index} icon={tab.icon} label={tab.label} />
        ))}
      </Tabs>

      <Box sx={{ mt: 4 }}>
        <Typography
          variant="h5"
          sx={{ fontWeight: "bold", color: "#333", mb: 2 }}
        >
          {tabData[selected].label}
        </Typography>
        <Typography variant="body1" sx={{ color: "#555" }}>
          {tabData[selected].content}
        </Typography>
      </Box>
    </Box>
  );
};

export default ReusableTabs;
