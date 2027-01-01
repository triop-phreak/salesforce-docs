---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 4f07ba0026683f217b9f123a78df8304ad4a8a5c024f9851c30d9171e7ddeb28
title: Excelência operacional – Padrões
collection: architect
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/architect/current/pt-br/well-architected/guides/operational-excellence-overview.md
canonical_url: https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-overview.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: e4d6b56aa71092e817af1555885c1dfed2e1688d1edb01b0b1436d92ba65e87e
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Excelência operacional – Padrões

O pilar de Excelência operacional se concentra em automação, práticas de DevOps, capacidade de observação, monitoramento e gerenciamento de incidentes para que as operações funcionem sem problemas e sejam recuperadas rapidamente. Esses padrões transformam os princípios de design do pilar em práticas concretas revisáveis: o que procurar em uma solução, o que é bom e os antipadrões que a minam.

## Princípios de design

Esses padrões colocam os princípios de design do pilar de Excelência operacional em prática. Leia-os junto com o [pilar de Excelência Operacional](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence.md) para obter as orientações completas por trás de cada um.

- **Evoluir com a capacidade de observação** — Projetar instrumentação, monitoramento e telemetria a partir da versão inicial em vez de adaptá-la posteriormente após o surgimento de problemas.
- **Padronizar procedimentos operacionais** – configuração de versão e procedimentos operacionais no controle de origem para que funcionem de forma consistente e reduzam o desvio de configuração.
- **Aprenda a cultura DevOps** — quebre silos entre desenvolvimento, operações e equipes de negócios por meio da responsabilidade compartilhada pelos resultados.
- **Automação para eficiência** – automatize tarefas operacionais repetitivas para eliminar o trabalho manual, reduzir erros e permitir a escala de operações.
- **Aprenda com todos os eventos operacionais** — extraia aprendizado de incidentes, quase-erros e sucessos por meio de pós-mortems inocentes e telemetria operacional.

## Como usar estes padrões

Cada categoria combina **padrões** (o que parece bom) com **antipadrões** (o que evitar), organizados para que você possa revisar uma área de solução por área. Comece com o resultado operacional de que você precisa:

- **Obter visibilidade do comportamento do sistema?** Use a **observabilidade** para registro, monitoramento, rastreamento, alerta e visibilidade do sistema.
- **Eliminação de operações manuais?** Use a **Automação** para automação de processos, infraestrutura como código e remoção de trabalho repetitivo.
- **O envio muda com segurança e frequência?** Use o **DevOps** para pipelines CI/CD, controle de versão, automação de teste e estratégias de implementação.
- **Preparando-se para detectar e resolver incidentes?** Use o **Gerenciamento de incidente** para detecção, procedimentos de resposta e pós-mortems.
- **Está melhorando ao longo do tempo?** Use a **melhoria contínua** para métricas DORA, análises operacionais, análises de prontidão e uma cultura de aprendizagem.
- **Agentes operacionais na produção?** Use **Padrões agentes** para gerenciamento de ciclo de vida do agente, automação de implantação e monitoramento operacional.

## Categorias de padrão

### [Padrões agentes](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-agentic-patterns.md)
Padrões de excelência operacional para sistemas agentes, incluindo gerenciamento de ciclo de vida do agente, automação de implantação e monitoramento operacional.

### [Automação](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-automation-patterns.md)
Padrões para automação de processos, infraestrutura como código e eliminação de operações manuais.

### [Melhoramento contínuo](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-continuous-improvement-patterns.md)
Padrões para métricas DORA, revisões retrospectivas e operacionais, análises de prontidão operacional e criação de uma cultura de aprendizagem.

### [DevOps](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-devops-patterns.md)
Padrões para pipelines CI/CD, controle de versão, automação de teste e estratégias de implementação.

### [Gerenciamento de incidentes](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-incident-patterns.md)
Padrões para detecção de incidentes, procedimentos de resposta, trabalhos posteriores e melhoria contínua.

### [Observabilidade](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence-observability-patterns.md)
Padrões para registro, monitoramento, rastreamento, alerta e visibilidade do sistema.

## Recursos relacionados

- [Pilar de Excelência Operacional](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence.md) — os princípios de design e orientação arquitetônica que esses padrões implementam
- [Excelência operacional para a empresa agente](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/agentic-enterprise-operational-excellence.md) – orientação operacional para soluções baseadas em agente
- [Framework bem estruturado](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/framework.md) — como a Excelência Operacional se encaixa junto com os outros pilares
- [Padrões e Antipadrões](https://architect.salesforce.com/docs/architect/pt-br/well-architected/guide/patterns-and-anti-patterns.md) — a biblioteca completa de padrões em todos os pilares
