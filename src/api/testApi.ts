import api from './axios';

export async function testarApi() {
  const response = await api.get('/rotinas');

  console.log('Resposta da API:', response.data);

  return response.data;
}