import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Divider,
  Drawer,
  List,
  Tooltip,
} from "@mui/material";

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

import { APP_CONFIG } from "../../config/app";
import { ROUTES } from "../../config/routes";

import Logo from "./Logo";
import SidebarItem from "./SidebarItem";
import SidebarFooter from "./SidebarFooter";

interface SidebarProps {
  open: boolean;
  collapsed: boolean;
}

function Sidebar({ open, collapsed }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      label: "Dashboard",
      path: ROUTES.dashboard,
      icon: <DashboardOutlinedIcon />,
    },
    {
      label: "Rotinas",
      path: ROUTES.rotina,
      icon: <AssignmentOutlinedIcon />,
    },
    {
      label: "Rede Básica",
      path: ROUTES.redeBasica,
      icon: <AccountTreeOutlinedIcon />,
    },
    {
      label: "Busca Avançada",
      path: ROUTES.buscaAvancada,
      icon: <SearchOutlinedIcon />,
    },
  ];

  const drawerWidth = collapsed
    ? APP_CONFIG.layout.drawerCollapsedWidth
    : APP_CONFIG.layout.drawerWidth;

  return (
    <Drawer
      variant="persistent"
      open={open}
      sx={{
        width: open ? drawerWidth : 0,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          overflowX: "hidden",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <Logo collapsed={collapsed} />

      <Divider />

      <List sx={{ pt: 1 }}>
        {menuItems.map((item) => {
          const selected =
            item.path === ROUTES.dashboard
              ? location.pathname === ROUTES.dashboard
              : location.pathname.startsWith(item.path);

          const content = (
            <SidebarItem
              label={item.label}
              icon={item.icon}
              selected={selected}
              collapsed={collapsed}
              onClick={() => navigate(item.path)}
            />
          );

          if (collapsed) {
            return (
              <Tooltip
                key={item.path}
                title={item.label}
                placement="right"
              >
                <Box>{content}</Box>
              </Tooltip>
            );
          }

          return (
            <Box key={item.path}>
              {content}
            </Box>
          );
        })}
      </List>

      <SidebarFooter collapsed={collapsed} />
    </Drawer>
  );
}

export default Sidebar;