import { Box, Typography } from "@mui/material";

interface LogoProps {
  collapsed?: boolean;
}

function Logo({ collapsed = false }: LogoProps) {
  return (
    <Box
      sx={{
        height: 64,
        display: "flex",
        alignItems: "center",
        px: collapsed ? 2 : 2.5,
        gap: 1.5,
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "primary.main",
          color: "primary.contrastText",
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        CT
      </Box>

      {!collapsed && (
        <Typography
          variant="subtitle1"
          component="span"
          noWrap
          sx={{
            fontWeight: 700,
          }}
        >
          Controle de Tratamento
        </Typography>
      )}
    </Box>
  );
}

export default Logo;