---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 778e30026bd4077dbeda192c2d63c624f90961cff95351f25720f3310c3f2a29
title: Mapeamento de estrutura legado
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 3d135415689d68c512c8303e9665c9866c5ec840f1cddf27ed807c015e8c2f3c
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Mapeamento de estrutura legado

<br/>

O Legacy Well-Architected Framework foi organizado em torno de três recursos — **Confiável**, **Fácil** e **Adaptable** — cada um com seus próprios subpilares. A estrutura atual reorganiza essa orientação em cinco pilares. Esta página mapeia cada subpilar legado para o único arquivo onde sua orientação agora é **mais diretamente abordada**, para que você possa pular diretamente de um conceito existente para sua página inicial atual.

Cada destino é vinculado a uma página ativa. A nova estrutura divide vários subpilares em mais de um pilar, assim, vinculamos a página inicial principal (mais endereçada) e chamamos todas as páginas iniciais secundárias nas notas.

<div style="width: 95%; margin: 0 auto;">

## Confiável

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Subpilar</th><th style="width: 33%;">Agora mais endereçado em</th><th style="width: 45%;">Notas</th></tr>
</thead>
<tbody>
<tr><td><strong>Seguro</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust">Trust</a></td><td>Segurança organizacional, de sessão e de dados; expandida com autenticação de agente-usuário e exposição de dados do Agentforce.</td></tr>
<tr><td><strong>Confiável</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability">Confiabilidade</a></td><td>Disponibilidade, desempenho e escalabilidade; adiciona o Centro de escala e o ApexGuru. Aspectos de ciclo de vida de dados também aparecem em <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization">Otimização de recurso e custo</a>.</td></tr>
<tr><td><strong>Conformidade</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness">Justiça</a></td><td>Padrões éticos, equidade de IA, acessibilidade e direitos de privacidade. A adesão legal e permanência de dados em <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust">Trust</a>.</td></tr>
</tbody>
</table>

## Fácil

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Subpilar</th><th style="width: 33%;">Agora mais endereçado em</th><th style="width: 45%;">Notas</th></tr>
</thead>
<tbody>
<tr><td><strong>Intencional</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence">Excelência operacional</a></td><td>Estratégia, priorização e governança. Manutenção e legibilidade ao vivo na <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization">Otimização de recursos e custos</a>.</td></tr>
<tr><td><strong>Automatizado</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence">Excelência operacional</a></td><td>Design de processos e integridade de dados. Massificação/mecanica de consulta e negócio-valor/ROI passam para a <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization">Otimização de recursos e custo</a>.</td></tr>
<tr><td><strong>Engajamento</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness">Justiça</a></td><td>UX relevante para a participação – equivalência de formato/dispositivo, carga cognitiva de formulários, orientação no aplicativo deliberada – está em Fairness.</td></tr>
</tbody>
</table>

## Adaptável

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Subpilar</th><th style="width: 33%;">Agora mais endereçado em</th><th style="width: 45%;">Notas</th></tr>
</thead>
<tbody>
<tr><td><strong>Resistente</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence">Excelência operacional</a></td><td>Gerenciamento de ciclo de vida do aplicativo, resposta de incidente operacional. Recuperação de desastres/continuidade passa para <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability">Confiabilidade</a>; resposta a incidentes de segurança para <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust">Trust</a>.</td></tr>
<tr><td><strong>Composto</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization">Otimização de recursos e custos</a></td><td>Separação de preocupações e eficiência da arquitetura. O gerenciamento de mensagens/eventos e API funciona em <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/integration-patterns">Padrões de integração</a>; empacotamento em <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence">Excelência operacional</a>.</td></tr>
</tbody>
</table>

</div>

---

## Como ler este mapa

- **"Now Most Addressed In"** é o único arquivo onde a maior parte da orientação desse subpilar agora reside — o melhor primeiro clique. Não é o único lugar em que o tópico aparece.
- **As divisões** são chamadas em Notas quando um subpilar foi deliberadamente dividido entre pilares (por exemplo, adesão legal: infraestrutura/segurança em Trust, direitos pessoais em Fairness).
- **Engagement (simplificado e útil)** contribui com sua orientação relevante para equity para Fairness (equivalência responsiva/form-factor, carga cognitiva de formulários e orientação no aplicativo deliberada).
