import {
  Alert,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';

import { useRotinas } from '../../../hooks/useRotinas';

export default function RotinaPage() {
  const { data: rotinas, isLoading, isError } = useRotinas();

  if (isLoading) {
    return (
      <Stack
        sx={{
          minHeight: 300,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />
      </Stack>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        Não foi possível carregar as rotinas.
      </Alert>
    );
  }

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4" component="h1">
          Rotinas
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Gerenciamento das rotinas de tratamento.
        </Typography>
      </div>

      <Paper sx={{ p: 3 }}>
        <Typography variant="body1">
          Total de rotinas: {rotinas?.length ?? 0}
        </Typography>
      </Paper>
    </Stack>
  );
}