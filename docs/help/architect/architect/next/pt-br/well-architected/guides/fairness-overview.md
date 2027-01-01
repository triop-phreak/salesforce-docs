---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 425edd620ac170fb36f98dc8e48d461ba9eab362ab38f874526b5b194b155e65
title: Fairness – Padrões
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/well-architected/guides/fairness-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: b738fd3572e992e2f3693d6e10adc69ced774248621a5cdb18f7fe64fc5cfc94
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Fairness – Padrões

O pilar de Fairness foca a acessibilidade, a ética de IA, a supervisão humana, a mitigação de viés e o design equitativo para que as soluções atendam todos os usuários de maneira justa. Esses padrões transformam os princípios de design do pilar em práticas concretas revisáveis: o que procurar em uma solução, o que é bom e os antipadrões que a minam.

## Princípios de design

Esses padrões colocam os princípios de design do pilar de Fairness em prática. Os princípios informam decisões de arquitetura, mas não produzem resultados justos por conta própria – leia-os junto com o [pilar de Justiça](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness.md) para obter a orientação completa por trás de cada um.

- **Design para padrões de acessibilidade do Lightning** – crie com SLDS e Componentes da Web Lightning padrão testados para WCAG 2.2 AA e valide qualquer componente personalizado por meio de testes de tecnologia assistiva.
- **Reduza e monitore o viés com as ferramentas certas para cada tipo de modelo** – valide as saídas do modelo para resultados justos antes da implantação e continuamente na produção, usando a instrumentação adequada a cada tipo de modelo.
- **Leverage Shield Platform Encryption para controles de proteção de dados** — Proteja atributos confidenciais e encaminhe registros de Monitoramento de evento para um SIEM para rastreamentos de auditoria prováveis de falsificação.
- **Projete fluxos de trabalho de revisão para previsões de alto interesse** – configure processos de aprovação e limites de confiança para que as previsões consequentes recebam uma revisão humana adequada.
- **Aplicar padrões para toda a organização (OWD) e segurança em nível de campo (FLS) para não discriminação** – restrinja o acesso por padrão e conceda apenas o que cada papel precisa, evitando a exposição de atributos confidenciais.
- **Habilite a agência do usuário por meio do consentimento de plataforma** – rastreie o consentimento de IA granular por caso de uso e permita que os usuários recusem recursos orientados por IA com alternativas humanas quando possível.

## Como usar estes padrões

Cada categoria combina **padrões** (o que parece bom) com **antipadrões** (o que evitar), organizados para que você possa revisar uma área de solução por área. Comece com o resultado de fairness de que você precisa:

- **Para tornar a experiência útil para todos?** Use a **acessibilidade** para conformidade com WCAG, suporte a tecnologia assistiva e design inclusivo.
- **Construindo IA responsável e equitativa?** Use a **Ética de IA** para mitigação de viés, métricas de equidade, supervisão humana, não discriminação e consentimento.
- **Agentes operacionais na produção?** Use **Padrões agentes** para detecção de viés, IA transparente e comportamento equitativo dos agentes.

## Categorias de padrão

### [Acessibilidade](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness-accessibility-patterns.md)
Padrões para conformidade com o WCAG, suporte a tecnologia assistiva, design inclusivo e experiências de usuário acessíveis.

### [Padrões agentes](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness-agentic-patterns.md)
Padrões de imparcialidade para sistemas agentes, incluindo detecção de viés, IA transparente e comportamento equitativo do agente.

### [Ética da IA](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness-ai-ethics-patterns.md)
Padrões para desenvolvimento de IA ética, mitigação de viés, métricas de equidade, supervisão humana, não discriminação, consentimento e práticas de IA responsável.

## Recursos relacionados

- [Pilar de equidade](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness.md) — os princípios de design e orientação arquitetônica que esses padrões implementam
- [Equidade para a Empresa Agente](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/agentic-enterprise-fairness.md) – Orientação de equidade para soluções baseadas em agente
- [Quadro bem-arquitetado](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/framework.md) — como a Justiça se encaixa junto com os outros pilares
- [Padrões e Antipadrões](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/patterns-and-anti-patterns.md) — a biblioteca completa de padrões em todos os pilares
