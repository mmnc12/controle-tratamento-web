import { useQuery } from '@tanstack/react-query';

import { listarRotinas } from '../features/rotina/services/rotinaService';

export function useRotinas() {
  return useQuery({
    queryKey: ['rotinas'],
    queryFn: listarRotinas,
  });
}