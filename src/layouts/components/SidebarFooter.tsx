import { Box, Typography } from "@mui/material";

import { APP_CONFIG } from "../../config/app";

interface SidebarFooterProps {
  collapsed?: boolean;
}

function SidebarFooter({
  collapsed = false,
}: SidebarFooterProps) {
  return (
    <Box
      sx={{
        mt: "auto",
        p: 2,
        textAlign: collapsed ? "center" : "left",
      }}
    >
      {!collapsed && (
        <Typography
          variant="caption"
          color="text.secondary"
        >
          Versão {APP_CONFIG.version}
        </Typography>
      )}
    </Box>
  );
}

export default SidebarFooter;