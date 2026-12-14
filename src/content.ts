// Todos os textos da página num lugar só, copiados do site atual.

export const nav = [
  { label: 'Recursos', href: '#recursos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Planos', href: '#planos' },
  { label: 'Ajuda', href: '#ajuda' },
];

export const heroStats = [
  { title: '1 app', text: 'Da anamnese à assinatura' },
  { title: 'Zero', text: 'Papéis na consulta' },
  { title: 'Organize, Otimize', text: 'e venda muito mais!' },
];

export const procedures = [
  'Toxina botulínica',
  'Fios faciais',
  'Preenchedores',
  'Bioestimuladores',
  'Procedimentos complementares',
];

export const features = [
  {
    icon: 'screen',
    title: 'Planejamento Digital',
    text: 'A tela vira o centro da consulta. Você apresenta procedimento a procedimento e o paciente entende na hora.',
  },
  {
    icon: 'user',
    title: 'Planejamento Individualizado',
    text: 'Cada caso é único. Monte o plano completo do jeito daquele paciente. Toxina, preenchedores, múltiplas regiões.',
  },
  {
    icon: 'target',
    title: 'Marcação de Pontos',
    text: 'Marque pontos e regiões com precisão na tela. O paciente vê onde será feito antes de você executar.',
  },
  {
    icon: 'pen',
    title: 'Plano de Tratamento',
    text: 'Desenhos e templates digitais que explicam por você. E aumentam a confiança do paciente.',
  },
  {
    icon: 'shield',
    title: 'Segurança Jurídica',
    text: 'Termos de consentimento já inclusos, assinatura digital e histórico na nuvem. Resguardo em todo o processo.',
  },
  {
    icon: 'cloud',
    title: 'Zero Papel',
    text: 'Da anamnese ao PDF, tudo na nuvem com o nome da sua clínica. Fim do carbono e das pastas perdidas.',
  },
] as const;

export const steps = [
  {
    tag: 'Pré-Consulta',
    title: 'Link de anamnese no celular do paciente',
    text: 'Antes de chegar, o paciente recebe um link e preenche a anamnese pelo próprio smartphone. Sem papel, sem espera.',
  },
  {
    tag: 'Recepção Digital',
    title: 'Você já sabe tudo antes de chamá-lo',
    text: 'Histórico, queixa principal, dados de saúde e foco de venda. Tudo na tela quando o paciente ainda está na recepção.',
  },
  {
    tag: 'Planejamento na Tela',
    title: 'Consulta digital, procedimento a procedimento',
    text: 'Você conduz o planejamento na tela com templates didáticos. O paciente acompanha, entende e confia no que será feito.',
  },
  {
    tag: 'Fechamento Visual',
    title: 'Precificação automática em tempo real',
    text: 'O valor total vai se formando enquanto você planeja. Transparência total. Sem cálculo na cabeça, sem surpresa no final.',
  },
  {
    tag: 'Entrega Total',
    title: 'PDF + assinatura digital no WhatsApp',
    text: 'PDF personalizado com o nome da sua clínica, termos legais e assinatura digital, entregues no celular do paciente antes de ele sair.',
  },
];

export const testimonial = {
  quote:
    '"No meu instituto, o Planninglist está em todas as consultas. É o que eu uso com os meus pacientes e o que eu ensino os meus alunos a usar desde o primeiro atendimento."',
  name: 'Dr. Lula Barros',
  role: 'Harmonizador Facial · Professor de HOF · Parceiro do Planninglist',
  stats: [
    { value: 100, label: 'profissionais formados em HOF' },
    { value: 1000, label: 'pacientes atendidos' },
  ],
};

// shortcut: o valor trimestral não aparece nos prints do site; troque `null` pelo preço real.
export const plans = {
  mensal: { price: '47', period: '/1º mês', after: 'Depois, R$97 por mês.', highlight: 'Primeiro mês por menos da metade.' },
  trimestral: { price: null as string | null, period: '/trimestre', after: 'Valor do plano trimestral.', highlight: 'Menor preço.' },
};

export const planPerks = [
  'Todos os recursos liberados',
  'Pacientes ilimitados',
  'Suporte por WhatsApp',
  'Treinamento em vídeo',
  'Atualizações inclusas',
];

// shortcut: as respostas marcadas com `null` não aparecem nos prints; cole as do site atual.
export const faq: { q: string; a: string | null }[] = [
  { q: 'Preciso de iPad para usar o Planninglist?', a: null },
  { q: 'É um sistema de gestão completo de clínica?', a: null },
  {
    q: 'Como o paciente recebe o planejamento?',
    a: 'Em um PDF personalizado com o nome da sua clínica, termos legais e assinatura digital, entregue no celular do paciente pelo WhatsApp antes de ele sair da consulta.',
  },
  {
    q: 'Os termos legais de consentimento já estão inclusos?',
    a: 'Sim. Os termos de consentimento já vêm inclusos, com assinatura digital e histórico guardado na nuvem. Resguardo em todo o processo.',
  },
  { q: 'O sistema é seguro para a LGPD?', a: null },
  { q: 'A recepção pode usar o sistema?', a: null },
];
