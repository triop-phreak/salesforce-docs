---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: f3393b5d4c60fbda734edcd205579b5191da95b1e513cf7445c602bc7c3bbb0c
title: Fluxo do processo de interação
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/section-interaction-process-flow.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: a7a752c638789487386d7e15c8eab0d46a29ce3d6c0d2d5098d1ccbcb10e2ffb
products:
  - Diagramas de referência
  - Architect Site Content Repo
---
# Fluxo do processo de interação

Os diagramas de fluxo de processo de interação ilustram a sequência de interações, fluxos de dados e etapas de processo entre componentes do sistema, serviços e usuários. Esses diagramas ajudam arquitetos e desenvolvedores a entender como diferentes partes de um sistema se comunicam, como eventos se propagam pela arquitetura e como processos assíncronos e síncronos são orquestrados. Eles fornecem documentação essencial para entender o comportamento do sistema, identificar gargalos e otimizar fluxos de processo.

Esta seção contém seis diagramas de referência relacionados ao fluxo do processo de interação:

| Nome do diagrama                                                                                                                        | Descrição                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Eventos de processamento assíncrono via plataforma](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/asynchronous-processing-via-platform-events) | Mostra como o processamento assíncrono funciona com eventos de plataforma. Os eventos publicados no barramento são consumidos pelos assinantes para processamento.                              |
| [Verificação de reivindicação](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/claim-check)                                                                 | Mostra um evento sendo publicado quando um registro é modificado. O corpo da mensagem do evento é armazenado em um banco de dados e apenas uma referência é passada pelo barramento de mensagens. |
| [Fluxo de Personalização do Cliente](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/customer-personalization-flow)                             | Mostra interações baseadas em tempo envolvidas no fluxo de informações de ponta a ponta de interações com o cliente por meio de mecanismos de personalização para sistemas de entrega.             |
| [Integrações externas via Http](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/external-integrations-via-http)                           | Um exemplo de diagrama de arquitetura de soluções do Guia de decisão de criação de formulários que mostra integrações externas usando protocolos HTTP.                                   |
| [Processo de gerenciamento de fidelidade de hotelaria](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/hospitality-loyalty-management-process)           | Mostra interações baseadas em tempo de sistemas em um processo de gerenciamento de fidelidade de hotelaria.                                                                                    |
| [Fila](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/queuing)                                                                         | Mostra um exemplo do padrão de enfileiramento que mostra um evento sendo publicado e gravado em uma fila, com assinantes processando eventos em ordem.                       |
