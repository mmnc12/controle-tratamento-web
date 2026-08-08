import { useState } from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import { APP_CONFIG } from "../config/app";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const sidebarWidth = sidebarCollapsed
    ? APP_CONFIG.layout.drawerCollapsedWidth
    : APP_CONFIG.layout.drawerWidth;

  function handleMenuClick() {
    if (!sidebarOpen) {
      setSidebarOpen(true);
      return;
    }

    setSidebarCollapsed((current) => !current);
  }

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Header onMenuClick={handleMenuClick} />

      <Sidebar
        open={sidebarOpen}
        collapsed={sidebarCollapsed}
      />

      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          pt: `${APP_CONFIG.layout.headerHeight}px`,
          pl: sidebarOpen ? `${sidebarWidth}px` : 0,
          transition: (theme) =>
            theme.transitions.create(["padding-left"], {
              duration: theme.transitions.duration.standard,
            }),
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}

export default MainLayout;