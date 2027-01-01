---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 82eca1e26bf713ec750d0bd040a8984fa95462285cfb396345a5be7b8d41cb1c
title: Controllo della richiesta
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/reference-diagrams/guides/claim-check.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/claim-check.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: de68745980dd82ead8ed7d54eaa64f5afcb0495b0c6523cd1a6450b2f2c8a8b2
products:
  - Diagrammi di riferimento
  - Architect Site Content Repo
---
# Controllo della richiesta

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="controllo della richiesta: mostra un evento che viene pubblicato quando un record viene modificato. Il corpo del messaggio dell&apos;evento viene memorizzato in un archivio dati separato mentre l&apos;intestazione, che contiene un controllo della richiesta, viene passata a un abbonato. L&apos;abbonato utilizza quindi il controllo della richiesta per recuperare il corpo del messaggio quando è pronto per elaborare le informazioni quando necessario.">

## Descrizione

Questo diagramma mostra lo schema di controllo della richiesta. Questo schema pubblica ed evento in un bus degli eventi quando un record viene modificato. Il corpo del messaggio dell'evento viene memorizzato in un archivio dati separato mentre l'intestazione, che contiene un controllo della richiesta, viene passata a un abbonato. L'abbonato utilizza quindi il controllo della richiesta per recuperare il corpo del messaggio quando è pronto per elaborare le informazioni.

## Link scaricabili

- [Lucid](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [Immagine](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
