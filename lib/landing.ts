// Textos públicos da landing. A página (app/page.tsx), o llms.txt e a versão Markdown
// servida a agentes (Accept: text/markdown) leem daqui, então ficam sempre iguais.

export const HERO = {
  eyebrow: "Squads agênticas por feature e por tarefa",
  titulo: "Um humano no comando. Uma squad inteira de agentes entregando.",
  lead: "Dados, software, marketing, produto, IA, vendas ou atendimento: você define o pedido e aprova três gates. Os agentes especificam, desenham, executam, verificam e documentam — sob regras que impedem o erro de chegar à entrega.",
};

export const GATES = [
  { g: "G1", t: "Especificação", d: "Um agente transforma o pedido em especificação (spec, briefing, problema) e lista as dúvidas. Você responde e aprova." },
  { g: "G2", t: "Design", d: "Outro agente desenha a solução: arquitetura, plano de campanha, PRD, playbook ou jornada. Você aprova." },
  { g: "G3", t: "Entrega", d: "Os agentes executam as tarefas em paralelo; QA, revisor e documentação conferem. Com tudo encerrado, você libera." },
] as const;

export const TIPOS = [
  { icone: "chart", t: "Data Analytics", d: "Pipelines, modelos de dados, métricas e painéis." },
  { icone: "code", t: "Desenvolvimento de Software", d: "Funcionalidades, APIs, integrações e correções." },
  { icone: "megaphone", t: "Marketing", d: "Campanhas, conteúdo, SEO e mídia." },
  { icone: "compass", t: "Produto", d: "Discovery, PRD, protótipos e backlog priorizado." },
  { icone: "brain", t: "IA e Machine Learning", d: "Modelos, LLMs, RAG e agentes, com avaliação." },
  { icone: "handshake", t: "Vendas e pré-vendas", d: "Pesquisa de contas, cadências, propostas e playbooks." },
  { icone: "headset", t: "Atendimento / CX", d: "Base de conhecimento, fluxos de chatbot e macros." },
] as const;

export const RECURSOS_TEXTO = [
  { t: "Agentes especializados por tipo", d: "Especificação, design, execução, QA, revisão, documentação e orquestração — cada um com escopo e ferramentas restritos." },
  { t: "Três gates humanos", d: "Nada é entregue sem a sua aprovação. Spec com dúvida aberta não passa; os agentes não publicam nada." },
  { t: "Custo sob controle", d: "Turnos, duração e custo de cada execução, por agente, por feature e por mês." },
  { t: "Harness auditável", d: "Convenções, validadores e papéis versionados no repositório. Os agentes não mudam as próprias regras." },
] as const;

export const SEGURANCA = [
  "Entrada por e-mail com código de uso único — sem senhas para vazar",
  "Contas só por convite de um administrador",
  "Papéis por squad: operador, membro ou leitor",
  "Ninguém precisa de conta no GitHub; o console usa um App da organização",
] as const;

/** A landing em Markdown: o mesmo conteúdo da página, para agentes de IA. */
export function landingMarkdown(site: { url: string; empresaUrl: string; email: string; descricao: string }, marca: { empresa: string; produto: string }): string {
  const linhas = [
    `# ${marca.produto} · ${marca.empresa}`,
    "",
    `> ${site.descricao}.`,
    "",
    `**${HERO.titulo}**`,
    "",
    HERO.lead,
    "",
    "## Como funciona",
    "",
    "Spec-Driven Development: a especificação é o contrato, e só você muda o status para aprovado.",
    "",
    ...GATES.map((x) => `- **${x.g} · ${x.t}**: ${x.d}`),
    "",
    "## Tipos de squad",
    "",
    ...TIPOS.map((t) => `- **${t.t}**: ${t.d}`),
    "",
    "## O que vem com a squad",
    "",
    ...RECURSOS_TEXTO.map((r) => `- **${r.t}**: ${r.d}`),
    "",
    "## Segurança",
    "",
    ...SEGURANCA.map((t) => `- ${t}`),
    "",
    "## Links",
    "",
    `- [Página inicial](${site.url}/): apresentação do ${marca.produto}`,
    `- [Solicitar convite](${site.url}/#convite): o acesso é só por convite; respondemos por e-mail`,
    `- [Entrar](${site.url}/login): acesso de quem já tem conta (e-mail + código de uso único)`,
    `- [${marca.empresa}](${site.empresaUrl}): empresa responsável`,
    `- [Contato](mailto:${site.email}): ${site.email}`,
    "",
  ];
  return linhas.join("\n");
}
