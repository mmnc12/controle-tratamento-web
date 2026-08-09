export interface Psf {
  id: number;
  nome: string;
}

export interface Localidade {
  id: number;
  codigo: number;
  nome: string;
}

export interface Rotina {
  id: number;
  ano: number;
  nome: string;
  numero_amostra: string;
  controle: string;

  psf_id: number;
  localidade_id: number;

  quarteirao: string;
  numero_imovel: string;

  entrega_resultado: string;
  entrega_documento: string;
  entrega_medicamento: string;

  data_tratamento: string;
  data_revisao: string;

  revisao: string;

  telefone: string;
  observacoes: string;

  Psf: Psf;
  Localidade: Localidade;
}