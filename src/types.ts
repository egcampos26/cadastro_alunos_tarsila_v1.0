export interface SiblingInfo {
  id: string;
  name: string;
  grade?: string;
  class?: string;
  period?: string;
  birthDate?: string;
}

export interface AdditionalContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  whatsapp: string;
  sameWhatsapp: boolean;
}

export interface CampoModificadoEol {
  campo: string;
  valor: string;
  valorAnterior?: string;
  categoria?: string;
  acao?: 'alterado' | 'apagado' | 'adicionado';
}

export interface DocumentoEntregueConfig {
  id?: number;
  campo_banco: string;
  rotulo: string;
  ordem?: number;
}

export interface Student {
  id: string; // This will map to id_aluno
  name: string;
  class?: string;
  period?: string;
  birthDate?: string;
  gender?: string;
  race?: string;
  cpf?: string;
  rg?: string;
  rgDigit?: string;
  possuiCin?: boolean;
  guardianName?: string;
  guardianCpf?: string;
  guardianPhone?: string;
  guardianWhatsapp?: string;
  guardianEmail?: string;
  motherName?: string;
  motherCpf?: string;
  motherPhone?: string;
  motherWhatsapp?: string;
  motherEmail?: string;
  fatherName?: string;
  fatherCpf?: string;
  fatherPhone?: string;
  fatherWhatsapp?: string;
  fatherEmail?: string;
  additionalContacts?: AdditionalContact[];
  cep?: string;
  street?: string;
  number?: string;
  complement?: string;
  neighborhood?: string;
  city?: string;
  state?: string;
  healthInfo?: string;
  status?: 'pending' | 'completed';
  statusCadastro?: string;
  lastUpdated?: string;
  id_familia?: string | null;
  siblings?: SiblingInfo[];
  dvaStatus?: 'Em Dia' | 'Em Atraso' | 'Pendente' | string;
  dvaDataRetorno?: string;
  dvaAtualizacao?: string;
  documentosEntregues?: Record<string, boolean>;
  deveHistoricoOutraEscola?: boolean;
  cestaBasicaDez2026?: boolean;
  cestaBasicaInfo?: {
    mes_referencia: string;
    faixa_renda?: string;
    responsavel_aluno?: string;
    retirada_confirmada?: boolean;
  } | null;
}
