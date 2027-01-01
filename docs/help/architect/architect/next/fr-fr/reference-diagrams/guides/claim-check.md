---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 6087dd261a5528e800e58f47bb75b6d47f1af0844d09252955b1e063297556e4
title: Contrôle de réclamation
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/reference-diagrams/guides/claim-check.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/claim-check.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 03fbb3cc4185e08d93971abbbd8a41b679658b75dfb93f4f5446acb28d3e7c58
products:
  - Diagrammes de référence
  - Architect Site Content Repo
---
# Contrôle de réclamation

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="Contrôle de réclamation : indique qu&apos;un événement est publié lors de la modification d&apos;un enregistrement. Le corps du message de l&apos;événement est stocké dans un magasin de données séparé, tandis que l&apos;en-tête, qui contient un contrôle de réclamation, est transmis à un abonné. L&apos;abonné utilise ensuite le contrôle de réclamation pour récupérer le corps du message lorsqu&apos;il est prêt à traiter l&apos;information si nécessaire.">

## Description

Ce diagramme montre le modèle du jeton de réclamation. Ce modèle publie et événement dans un bus d'événement lorsqu'un enregistrement est modifié. Le corps du message de l'événement est stocké dans un magasin de données séparé, tandis que l'en-tête, qui contient un contrôle de réclamation, est transmis à un abonné. L'abonné utilise ensuite le contrôle de réclamation pour récupérer le corps du message lorsqu'il est prêt à traiter les informations.

## Liens téléchargeables

- [Lucid](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [Image](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
