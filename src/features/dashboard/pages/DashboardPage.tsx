import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";

import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

import PageContainer from "../../../components/layout/PageContainer";

const summaryCards = [
  {
    title: "Pacientes",
    value: "0",
    icon: <PeopleOutlineOutlinedIcon fontSize="large" />,
  },
  {
    title: "Rotinas",
    value: "0",
    icon: <AssignmentOutlinedIcon fontSize="large" />,
  },
  {
    title: "Rede Básica",
    value: "0",
    icon: <AccountTreeOutlinedIcon fontSize="large" />,
  },
  {
    title: "Buscas",
    value: "0",
    icon: <SearchOutlinedIcon fontSize="large" />,
  },
];

function DashboardPage() {
  return (
    <PageContainer
      title="Dashboard"
      subtitle="Visão geral do sistema de Controle de Tratamento."
    >
      <Grid container spacing={3}>
        {summaryCards.map((card) => (
          <Grid
            key={card.title}
            size={{
              xs: 12,
              sm: 6,
              lg: 3,
            }}
          >
            <Card
              variant="outlined"
              sx={{
                height: "100%",
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {card.title}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      color: "primary.main",
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>

                <Typography
                  variant="h4"
                  component="h1"
                  sx={{
                    fontWeight: 700,
                  }}
                >
                  {card.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
}

export default DashboardPage;