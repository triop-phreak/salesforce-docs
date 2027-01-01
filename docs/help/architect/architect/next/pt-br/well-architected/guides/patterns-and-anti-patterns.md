---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 62c0f3c168b3329c61c3d99e7a6abd2648d947212ec4c50e76f83be289acca2b
title: Padrões e antipadrões
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/well-architected/guides/patterns-and-anti-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/patterns-and-anti-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 6d3c24134d67051f15aea115b45a5bd0df44d49195c6211d48a89b2f2d69f72b
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Explorador de padrões e antipadrões


Padrões arquitetônicos comprovados (✅) e armadilhas comuns a evitar (⚡️) organizados pelos seis pilares da Estrutura bem arquitetada.

---

## Trust

Proteja sua solução, seus dados e seus usuários por meio de segurança moderna, acesso de privilégio mínimo, controles de privacidade e governança clara.

<table>
<tr>
<th colspan="3">Trust - Padrões e antipadrões</th>
</tr>
<tr>
<td><b>Identidade &amp; Acesso</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust-identity-access-patterns">Autenticação, Autorização, Contas de impacto crítico, Ciclo de vida da identidade</a></li></ul></td>
<td><b>Proteção de Dados &amp; Privacidade</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust-data-protection-patterns">Classificação de Dados, Criptografia, Mascaramento, Privacidade por Design, Residência de Dados</a></li></ul></td>
<td><b>Conformidade e governança</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust-compliance-patterns">Conformidade regulatória, Trilhas de auditoria, Posição de segurança, Gestão de risco</a></li></ul></td>
</tr>
<tr>
<td><b>Resposta a incidentes</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust-incident-response-patterns">Detecção, Triagem, Investigação Forense, Recuperação, Revisão pós-Incidente</a></li></ul></td>
<td><b>Responsabilidade compartilhada</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust-shared-responsibility-patterns">Plataforma vs. Responsabilidades do cliente, Certificações, Limites de conformidade</a></li></ul></td>
<td></td>
</tr>
</table>

---

## Confiabilidade

Projetado para disponibilidade contínua, recuperação rápida de interrupção e capacidade de escala sob demanda inesperada.

<table>
<tr>
<th colspan="3">Confiabilidade – Padrões e antipadrões</th>
</tr>
<tr>
<td><b>Disponibilidade &amp; Desempenho</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability-availability-performance-patterns">Gerenciamento de riscos, mitigação de falhas, SLOs, alta disponibilidade, latência, taxa de transferência</a></li></ul></td>
<td><b>Escalabilidade &amp; Capacidade</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability-scalability-patterns">Modelação de dados, Volume de dados, Cargas em massa, Limites do regulador, Escalonamento horizontal</a></li></ul></td>
<td><b>Recuperação de desastres</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability-disaster-recovery-patterns">Backup e restauração, Continuidade de negócios, RPO/RTO, Redundância</a></li></ul></td>
</tr>
</table>

---

## Excelência operacional

Crie observabilidade abrangente em sua solução e gerencie-a por meio de procedimentos e automação bem definidos.

<table>
<tr>
<th colspan="3">Excelência operacional – Padrões e antipadrões</th>
</tr>
<tr>
<td><b>DevOps &amp; Gerenciamento de versão</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-devops-patterns">Desenvolvimento orientado pela fonte, Estratégia ambiental, Gerenciamento de lançamento, CI/CD, Testes, Embalagem</a></li></ul></td>
<td><b>Automação e eficiência</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-automation-patterns">KPIs, Lógica Operacional, Projeto de Processos, Integridade de Dados, Manipulação de Erros</a></li></ul></td>
<td><b>Observabilidade</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-observability-patterns">Monitoramento, Registro, Alerta, SLIs/SLOs, Integridade da plataforma</a></li></ul></td>
</tr>
<tr>
<td><b>Gerenciamento de incidentes</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-incident-patterns">Detecção, Em chamada, Escalonamento, Revisão pós-incidente, Manuais de execução</a></li></ul></td>
<td></td>
<td></td>
</tr>
</table>

---

## Otimização de recurso e custo

Use recursos de modo eficiente, minimize a latência, mantenha os sistemas compatíveis, mantenha o desempenho ao longo do tempo e alinhe o que você gasta com o valor comercial que você fornece.

<table>
<tr>
<th colspan="3">Otimização de recurso e custo – Padrões e antipadrões</th>
</tr>
<tr>
<td><b>Qualidade e manutenção do código</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization-code-quality-patterns">Padrão vs Custom, Dívida técnica, Padrões de design, Documentação, Governança</a></li></ul></td>
<td><b>Arquitetura &amp; Composibilidade</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization-architecture-patterns">Unidades funcionais, Separação de preocupações, Gestão do Estado, Gerenciamento de API, Mensagens</a></li></ul></td>
<td><b>Otimização de licença</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization-license-patterns">Tamanho certo, Complementos, Governança, Contratos, Impacto em várias organizações</a></li></ul></td>
</tr>
<tr>
<td><b>Armazenamento &amp; API</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization-storage-api-patterns">Ciclo de vida dos dados, Armazenamento de arquivos, Estratégia de sandbox, Eficiência da API</a></li></ul></td>
<td><b>Gerenciamento de custos</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization-governance-patterns">Monitoramento, Orçamentos, FinOps, Construir vs Comprar</a></li></ul></td>
<td><b>Padrões agentes</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization-agentic-patterns">Projete agentes para eficiência de recursos e custos</a></li></ul></td>
</tr>
</table>

---

## Fairness

Garanta que sua solução seja acessível, não discriminatória e transparente, com a supervisão humana adequada de decisões conduzidas por IA.

<table>
<tr>
<th colspan="2">Fairness – Padrões e antipadrões</th>
</tr>
<tr>
<td><b>Acessibilidade e experiência do usuário</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness-accessibility-patterns">Conformidade com WCAG, Suporte para leitor de tela, Navegação por teclado, Design visual, Testes de acessibilidade</a></li></ul></td>
<td><b>Ética e governança de IA</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness-ai-ethics-patterns">Detecção de abusos, mitigação, explicabilidade, supervisão humana, não discriminação, consentimento, conformidade regulatória, trilhas de auditoria</a></li></ul></td>
</tr>
</table>

---

