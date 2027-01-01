---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 3f90b3c2f3478852d8f0cc9cbc34f24a52b0473911db83ae6aae14e9e9bcdaea
title: Verificação de reivindicação
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/reference-diagrams/guides/claim-check.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/claim-check.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: b254af12f4a05e8dc10152ea5b1b1211ee6ebbb25aa0a6234b4de8a42b96a6dd
products:
  - Diagramas de referência
  - Architect Site Content Repo
---
# Verificação de reivindicação

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="a verificação de declaração - mostra um evento sendo publicado quando um registro é modificado. O corpo da mensagem do evento é armazenado em um repositório de dados separado enquanto o cabeçalho, que contém uma verificação de declaração é passado para um assinante. O assinante então usa a verificação de declaração para recuperar o corpo da mensagem quando está pronto para processar as informações quando necessário.">

## Descrição

Este diagrama mostra o padrão de verificação da declaração. Esse padrão publica e compromete um barramento de evento quando um registro é modificado. O corpo da mensagem do evento é armazenado em um repositório de dados separado enquanto o cabeçalho, que contém uma verificação de declaração, é passado para um assinante. O assinante então usa a verificação de declaração para recuperar o corpo da mensagem quando ela está pronta para processar as informações.

## Links para download

- [Lucid](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [Imagem](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
