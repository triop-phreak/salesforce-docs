---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 0e2138d7e7c58186aa22ec28771fe0527c076397ecbc2c901ec8aabccb72b6e4
title: Traitement asynchrone via des événements de plate-forme
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 55e9cfc5a5338ebef186e0907746d2c7e0bf5f9697feeff8e3d03415de813ddd
products:
  - Diagrammes de référence
  - Architect Site Content Repo
---
# Traitement asynchrone via des événements de plate-forme

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="Traitement asynchrone via des événements de plate-forme : montre le fonctionnement du traitement asynchrone avec des événements de plate-forme. Les événements publiés dans le bus sont livrés dans l&apos;ordre via publish after commit, puis traités en masse par un flux dans un contexte synchrone séparé.">

## Description

Le diagramme illustre un flux de processus d'interaction pour le traitement asynchrone en utilisant des événements de plate-forme, montrant comment les événements sont publiés dans le bus d'événements dans le cadre d'un schéma d'architecture plus large. Ce schéma est conçu pour les scénarios dans lesquels un processus doit déclencher un travail en aval sans bloquer la transaction principale, laissant Salesforce gérer le gros du travail de façon asynchrone.

## Liens téléchargeables :

- [Lucid](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [Image](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
