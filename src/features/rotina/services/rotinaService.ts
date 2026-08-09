import api from '../../../api/axios';

import type { Rotina } from '../../../types/rotina';

export async function listarRotinas(): Promise<Rotina[]> {
  const response = await api.get<Rotina[]>('/rotinas');

  return response.data;
}