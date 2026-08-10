import {
  Alert,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';

import { useRotinas } from '../../../hooks/useRotinas';
import RotinaFilters from '../components/RotinaFilters';
import RotinaTable from '../components/RotinaTable';

export default function RotinaPage() {
  const [search, setSearch] = useState('');
  const [tratado, setTratado] = useState('todos');
  const [ano, setAno] = useState('todos');
  const [psf, setPsf] = useState('todos');
  const [localidade, setLocalidade] = useState('todos');

  const {
    data: rotinas,
    isLoading,
    isError,
  } = useRotinas();

  const anos = useMemo(() => {
    return Array.from(
      new Set(
        (rotinas ?? [])
          .map((rotina) => rotina.ano)
          .filter((item): item is number => item != null),
      ),
    ).sort((a, b) => b - a);
  }, [rotinas]);

  const psfs = useMemo(() => {
    return Array.from(
      new Set(
        (rotinas ?? [])
          .map((rotina) => rotina.Psf?.nome)
          .filter((item): item is string => Boolean(item)),
      ),
    ).sort((a, b) => a.localeCompare(b));
  }, [rotinas]);

  const localidades = useMemo(() => {
    return Array.from(
      new Set(
        (rotinas ?? [])
          .map((rotina) => rotina.Localidade?.nome)
          .filter((item): item is string => Boolean(item)),
      ),
    ).sort((a, b) => a.localeCompare(b));
  }, [rotinas]);

  const handleClearFilters = () => {
    setSearch('');
    setTratado('todos');
    setAno('todos');
    setPsf('todos');
    setLocalidade('todos');
  };

  const filteredRotinas = useMemo(() => {
    const term = search.trim().toLowerCase();

    return (rotinas ?? []).filter((rotina) => {
      const matchesSearch =
        !term ||
        [
          rotina.nome,
          rotina.numero_amostra,
          rotina.controle,
          rotina.Psf?.nome,
          rotina.Localidade?.nome,
          rotina.telefone,
        ].some((value) =>
          String(value ?? '')
            .toLowerCase()
            .includes(term),
        );

      const isTratado = Boolean(rotina.data_tratamento);

      const matchesTratado =
        tratado === 'todos' ||
        (tratado === 'sim' && isTratado) ||
        (tratado === 'nao' && !isTratado);

      const matchesAno =
        ano === 'todos' ||
        String(rotina.ano) === ano;

      const matchesPsf =
        psf === 'todos' ||
        rotina.Psf?.nome === psf;

      const matchesLocalidade =
        localidade === 'todos' ||
        rotina.Localidade?.nome === localidade;

      return (
        matchesSearch &&
        matchesTratado &&
        matchesAno &&
        matchesPsf &&
        matchesLocalidade
      );
    });
  }, [rotinas, search, tratado, ano, psf, localidade]);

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
    <Stack
      spacing={2}
      sx={{
        p: 3,
      }}
    >
      <div>
        <Typography
          variant="h4"
          component="h1"
          sx={{ ml: 1 }}
        >
          Rotinas
        </Typography>
      </div>

      <RotinaFilters
        search={search}
        tratado={tratado}
        ano={ano}
        anos={anos}
        psf={psf}
        psfs={psfs}
        localidade={localidade}
        localidades={localidades}
        onSearchChange={setSearch}
        onTratadoChange={setTratado}
        onAnoChange={setAno}
        onPsfChange={setPsf}
        onLocalidadeChange={setLocalidade}
        onClearFilters={handleClearFilters}
      />

      <RotinaTable rotinas={filteredRotinas} />
    </Stack>
  );
}