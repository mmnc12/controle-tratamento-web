import type { ReactNode } from "react";
import {
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

interface SidebarItemProps {
  label: string;
  icon: ReactNode;
  selected?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
}

function SidebarItem({
  label,
  icon,
  selected = false,
  collapsed = false,
  onClick,
}: SidebarItemProps) {
  return (
    <ListItemButton
      selected={selected}
      onClick={onClick}
      sx={{
        minHeight: 44,
        mx: 1,
        mb: 0.5,
        px: collapsed ? 2 : 1.5,
        borderRadius: 1.5,
        justifyContent: collapsed ? "center" : "flex-start",
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: collapsed ? 0 : 40,
          justifyContent: "center",
        }}
      >
        {icon}
      </ListItemIcon>

      {!collapsed && (
        <ListItemText
          primary={label}
          slotProps={{
            primary: {
              sx: {
                fontSize: 14,
                fontWeight: selected ? 600 : 400,
              },
            },
          }}
        />
      )}
    </ListItemButton>
  );
}

export default SidebarItem;