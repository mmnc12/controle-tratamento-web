import {
  AppBar,
  Avatar,
  Badge,
  Box,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";

import { APP_CONFIG } from "../../config/app";

interface HeaderProps {
  onMenuClick: () => void;
}

function Header({ onMenuClick }: HeaderProps) {
  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{
        height: APP_CONFIG.layout.headerHeight,
        borderBottom: 1,
        borderColor: "divider",
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          minHeight: `${APP_CONFIG.layout.headerHeight}px !important`,
          px: { xs: 1.5, sm: 2.5 },
        }}
      >
        <IconButton
          edge="start"
          onClick={onMenuClick}
          aria-label="Abrir menu"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          component="span"
          noWrap
          sx={{
            flexGrow: 1,
            fontWeight: 600,
          }}
        >
          {APP_CONFIG.name}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Tooltip title="Notificações">
            <IconButton aria-label="Notificações">
              <Badge badgeContent={0} color="primary">
                <NotificationsNoneOutlinedIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Usuário">
            <IconButton>
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  fontSize: 14,
                }}
              >
                U
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;