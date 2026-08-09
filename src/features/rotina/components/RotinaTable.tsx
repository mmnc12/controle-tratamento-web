import { Chip, Paper } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';

import type { Rotina } from '../../../types/rotina';
import { formatDate } from '../../../utils/formatters';

interface RotinaTableProps {
    rotinas: Rotina[];
}

function StatusChip({ value }: { value?: string | null }) {
    if (value === 'S') {
        return (
            <Chip
                label="Sim"
                size="small"
                color="success"
                variant="outlined"
            />
        );
    }

    if (value === 'N') {
        return (
            <Chip
                label="Não"
                size="small"
                color="error"
                variant="outlined"
            />
        );
    }

    return (
        <Chip
            label="-"
            size="small"
            variant="outlined"
        />
    );
}

const columns: GridColDef<Rotina>[] = [
    {
        field: 'ano',
        headerName: 'Ano',
        width: 80,
    },
    {
        field: 'nome',
        headerName: 'Nome',
        minWidth: 220,
        flex: 1.5,
    },
    {
        field: 'numero_amostra',
        headerName: 'Nº Amostra',
        width: 120,
    },
    {
        field: 'controle',
        headerName: 'Controle',
        width: 130,
    },
    {
        field: 'Psf',
        headerName: 'PSF',
        minWidth: 200,
        flex: 1,
        valueGetter: (_, row) => row.Psf?.nome ?? '',
    },
    {
        field: 'Localidade',
        headerName: 'Localidade',
        minWidth: 180,
        flex: 1,
        valueGetter: (_, row) => row.Localidade?.nome ?? '',
    },
    {
        field: 'quarteirao',
        headerName: 'Quarteirão',
        width: 110,
    },
    {
        field: 'numero_imovel',
        headerName: 'Nº Imóvel',
        width: 110,
    },
    {
        field: 'entrega_resultado',
        headerName: 'Entregou Resultado',
        width: 160,
        renderCell: ({ row }) => (
            <StatusChip value={row.entrega_resultado} />
        ),
    },
    {
        field: 'entrega_documento',
        headerName: 'Entregou Documento',
        width: 170,
        renderCell: ({ row }) => (
            <StatusChip value={row.entrega_documento} />
        ),
    },
    {
        field: 'entrega_medicamento',
        headerName: 'Entregou Medicamento',
        width: 180,
        renderCell: ({ row }) => (
            <StatusChip value={row.entrega_medicamento} />
        ),
    },
    {
        field: 'tratado',
        headerName: 'Tratado',
        width: 110,
        renderCell: ({ row }) => (
            <Chip
                label={row.data_tratamento ? 'Sim' : 'Não'}
                size="small"
                color={row.data_tratamento ? 'success' : 'error'}
                variant="outlined"
            />
        ),
    },
    {
        field: 'data_tratamento',
        headerName: 'Data Tratamento',
        width: 140,
        valueGetter: (_, row) => formatDate(row.data_tratamento),
    },
    {
        field: 'data_revisao',
        headerName: 'Data Revisão',
        width: 130,
        valueGetter: (_, row) => formatDate(row.data_revisao),
    },
    {
        field: 'revisao',
        headerName: 'Revisão',
        width: 110,
        renderCell: ({ row }) => (
            <StatusChip value={row.revisao} />
        ),
    },
    {
        field: 'telefone',
        headerName: 'Telefone',
        width: 140,
    },
    {
        field: 'observacoes',
        headerName: 'Observações',
        minWidth: 250,
        flex: 1.5,
    },
];

export default function RotinaTable({ rotinas }: RotinaTableProps) {
    return (
        <Paper sx={{ width: '100%' }}>
            <DataGrid
                rows={rotinas}
                columns={columns}
                autoHeight
                pageSizeOptions={[10, 25, 50]}
                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 10,
                            page: 0,
                        },
                    },
                }}
                disableRowSelectionOnClick
            />
        </Paper>
    );
}