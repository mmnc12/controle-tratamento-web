import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";

interface PageContainerProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

function PageContainer({
  title,
  subtitle,
  children,
}: PageContainerProps) {
  return (
    <Box
      component="main"
      sx={{
        p: { xs: 2, sm: 3 },
      }}
    >
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>

        {subtitle && (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>

      {children}
    </Box>
  );
}

export default PageContainer;