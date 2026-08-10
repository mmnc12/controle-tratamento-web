import {
    Box,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';

interface RotinaFiltersProps {
    search: string;
    tratado: string;
    anos: number[];
    ano: string;
    psfs: string[];
    psf: string;
    localidades: string[];
    localidade: string;
    onSearchChange: (value: string) => void;
    onTratadoChange: (value: string) => void;
    onAnoChange: (value: string) => void;
    onPsfChange: (value: string) => void;
    onLocalidadeChange: (value: string) => void;
    onClearFilters: () => void;
}

export default function RotinaFilters({
    search,
    tratado,
    anos,
    ano,
    psfs,
    psf,
    localidades,
    localidade,
    onSearchChange,
    onTratadoChange,
    onAnoChange,
    onPsfChange,
    onLocalidadeChange,
    onClearFilters,
}: RotinaFiltersProps) {
    return (
        <Box
            sx={{
                p: 2,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
            }}
        >
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, 1fr)',
                        md: '2fr repeat(4, 1fr)',
                    },
                    gap: 2,
                    alignItems: 'center',
                }}
            >
                <TextField
                    fullWidth
                    label="Pesquisar"
                    placeholder="Nome, amostra, controle, PSF, localidade ou telefone"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                />

                <FormControl fullWidth>
                    <InputLabel id="tratado-label">
                        Tratado
                    </InputLabel>

                    <Select
                        labelId="tratado-label"
                        value={tratado}
                        label="Tratado"
                        onChange={(event) => onTratadoChange(event.target.value)}
                    >
                        <MenuItem value="todos">Todos</MenuItem>
                        <MenuItem value="sim">Sim</MenuItem>
                        <MenuItem value="nao">Não</MenuItem>
                    </Select>
                </FormControl>

                <FormControl fullWidth>
                    <InputLabel id="ano-label">
                        Ano
                    </InputLabel>

                    <Select
                        labelId="ano-label"
                        value={ano}
                        label="Ano"
                        onChange={(event) => onAnoChange(event.target.value)}
                    >
                        <MenuItem value="todos">Todos</MenuItem>

                        {anos.map((item) => (
                            <MenuItem key={item} value={String(item)}>
                                {item}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl fullWidth>
                    <InputLabel id="psf-label">
                        PSF
                    </InputLabel>

                    <Select
                        labelId="psf-label"
                        value={psf}
                        label="PSF"
                        onChange={(event) => onPsfChange(event.target.value)}
                    >
                        <MenuItem value="todos">Todos</MenuItem>

                        {psfs.map((item) => (
                            <MenuItem key={item} value={item}>
                                {item}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl fullWidth>
                    <InputLabel id="localidade-label">
                        Localidade
                    </InputLabel>

                    <Select
                        labelId="localidade-label"
                        value={localidade}
                        label="Localidade"
                        onChange={(event) =>
                            onLocalidadeChange(event.target.value)
                        }
                    >
                        <MenuItem value="todos">Todas</MenuItem>

                        {localidades.map((item) => (
                            <MenuItem key={item} value={item}>
                                {item}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    mt: 2,
                }}
            >
                <Button
                    variant="outlined"
                    startIcon={<ClearIcon />}
                    onClick={onClearFilters}
                >
                    Limpar filtros
                </Button>
            </Box>
        </Box>
    );
}