---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 9e5e057e23f9c9dcca63023b3afe46e6e7111cdea76b9f47af613868b2cf7123
title: Confiabilidade – Padrões
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/well-architected/guides/reliability-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: d5e76611c69da64432272771470829f5f115cb2eee9e425d0b927380bdab1f5c
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Confiabilidade – Padrões

O pilar de Confiabilidade foca a disponibilidade do sistema, o desempenho, a recuperação de desastres e a escalabilidade para que suas soluções suportem falhas e sejam dimensionadas conforme a demanda. Esses padrões transformam os princípios de design do pilar em práticas concretas revisáveis: o que procurar em uma solução, o que é bom e os antipadrões que a minam.

## Princípios de design

Esses padrões colocam os princípios de design do pilar de Confiabilidade em prática. Leia-os junto com o [pilar Confiabilidade](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability.md) para obter a orientação completa por trás de cada um.

- **Distribuir a carga de trabalho por meio da massificação** – processe em lotes para que um pico no volume não esgote os limites do regulador.
- **Assuma que tudo falha** — projetar para a falha de cada dependência, não apenas as que você espera.
- **Construir sistemas auto-recuperação** \- recuperar automaticamente de falhas temporárias em vez de exigir intervenção manual.
- **Design para os requisitos de negócios em primeiro lugar** — metas de disponibilidade de terreno e recuperação no impacto de negócios, não números de tempo de atividade arbitrários.
- **Valide a recuperação por meio de exercícios** — prove que seus procedimentos de recuperação de desastres funcionam antes de você precisar deles.

## Como usar estes padrões

Cada categoria combina **padrões** (o que parece bom) com **antipadrões** (o que evitar), organizados para que você possa revisar uma área de solução por área. Comece com o resultado de confiabilidade de que você precisa:

- **Definir ou defender metas de disponibilidade e latência?** Comece com a opção **Disponibilidade e desempenho** para determinar o impacto dos SLOs nos negócios antes de escolher uma arquitetura.
- **Proteger contra perda de dados ou falha regional?** Use a **Recuperação de desastres** para alinhar os procedimentos de backup, failover e continuidade de negócios ao seu RPO/RTO.
- **Lidar com crescimento ou carga picante?** Use a **Escalabilidade** para massificar cargas de trabalho e manter-se dentro dos limites do regulador conforme o volume aumenta.
- **Agentes operacionais na produção?** Use **Padrões agentes** para cadeias de fallback, tratamento de tempo limite e monitoramento de saúde dos agentes.

## Categorias de padrão

### [Padrões agentes](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability-agentic-patterns.md)
Padrões específicos de confiabilidade para sistemas agentes, incluindo estratégias de fallback, tratamento de tempo limite e monitoramento de saúde do agente.

### [Disponibilidade e desempenho](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability-availability-performance-patterns.md)
Padrões para alta disponibilidade, otimização de desempenho, armazenamento em cache e gerenciamento de carga.

### [Recuperação de desastres](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability-disaster-recovery-patterns.md)
Padrões para estratégias de backup, recuperação de dados, continuidade dos negócios e procedimentos de failover.

### [Escalabilidade](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability-scalability-patterns.md)
Padrões para escala horizontal e vertical, gerenciamento de limite do regulador e gerenciamento de crescimento.

## Recursos relacionados

- [Pilar de confiabilidade](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability.md) — os princípios de projeto e orientação arquitetônica que esses padrões implementam
- [Confiabilidade para a empresa agente](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/agentic-enterprise-reliability.md) – orientação de confiabilidade para soluções baseadas em agente
- [Framework bem arquitetado](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/framework.md) — como a confiabilidade se encaixa junto com os outros pilares
- [Padrões e Antipadrões](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/patterns-and-anti-patterns.md) — a biblioteca completa de padrões em todos os pilares
