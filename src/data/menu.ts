import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIcon from '@mui/icons-material/Assignment';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import SearchIcon from '@mui/icons-material/Search';

import { MenuItem } from '../types/menu';

export const menuItems: MenuItem[] = [
  {
    label: 'Dashboard',
    path: '/',
    icon: DashboardIcon,
  },
  {
    label: 'Rotinas',
    path: '/rotinas',
    icon: AssignmentIcon,
  },
  {
    label: 'Rede Básica',
    path: '/rede-basica',
    icon: LocalHospitalIcon,
  },
  {
    label: 'Busca Avançada',
    path: '/busca-avancada',
    icon: SearchIcon,
  },
];