---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 21d0a2100dee0c11aed488bcae4c3828ccf646a499a28bd4933fdee6fe78f4fd
title: Processamento assíncrono por meio de eventos de plataforma
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 3db58cf70a78a6999ba6c7ba9dad288925c2c0eff84eb9a3ebc133704006aef5
products:
  - Diagramas de referência
  - Architect Site Content Repo
---
# Processamento assíncrono por meio de eventos de plataforma

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="Processamento assíncrono por meio de eventos de plataforma - mostra como o processamento assíncrono funciona com eventos de plataforma.Os eventos publicados no barramento são entregues em ordem por meio de publicação após confirmação e então processados em massa por um fluxo em um contexto síncrono separado.">

## Descrição

O diagrama ilustra um fluxo de processo de interação para processamento assíncrono usando eventos de plataforma, mostrando como os eventos são publicados no barramento de eventos como parte de um padrão de arquitetura mais amplo. Esse padrão é projetado para cenários em que um processo precisa acionar o trabalho a jusante sem bloquear a transação principal, permitindo que o Salesforce lide com o trabalho pesado de modo assíncrono.

## Links para download:

- [Lucid](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [Imagem](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
