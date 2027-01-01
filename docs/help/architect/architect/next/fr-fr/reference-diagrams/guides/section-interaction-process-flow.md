---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: c96a4adb3528bb934c2ef81808243c15d79067b123d702b913f421bf3b7a178c
title: Flux de processus d'interaction
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/section-interaction-process-flow.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 78dfce05627c94acd862029b403a42c08e1ee05ce47d81441a147d2318ebcf11
products:
  - Diagrammes de référence
  - Architect Site Content Repo
---
# Flux de processus d'interaction

Les diagrammes de flux de processus d'interaction illustrent la séquence des interactions, des flux de données et des étapes de processus entre les composants système, les services et les utilisateurs. Ces diagrammes aident les architectes et les développeurs à comprendre comment les différentes parties d'un système communiquent, comment les événements se propagent à travers l'architecture et comment les processus asynchrones et synchrones sont orchestrés. Ils fournissent une documentation essentielle pour comprendre le comportement du système, identifier les blocages et optimiser les flux de processus.

Cette section contient 6 diagrammes de référence associés au flux de processus d'interaction :

| Nom du diagramme                                                                                                                        | Description                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Traitement asynchrone via des événements de plate-forme](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/asynchronous-processing-via-platform-events) | Montre le fonctionnement du traitement asynchrone avec les événements de plate-forme. Les événements publiés dans le bus sont consommés par les abonnés pour traitement.                              |
| [Claim Check](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/claim-check)                                                                 | Affiche un événement publié lors de la modification d'un enregistrement. Le corps du message de l'événement est stocké dans une base de données et seule une référence est transmise via le bus de message. |
| [Flux de personnalisation client](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/customer-personalization-flow)                             | Affiche les interactions temporelles impliquées dans le flux d'informations de bout en bout depuis les interactions des clients jusqu'aux systèmes de livraison en passant par les moteurs de personnalisation.             |
| [Intégrations externes via HTTP](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/external-integrations-via-http)                           | Exemple de diagramme d'architecture de solution du guide de décision Building Forms qui montre les intégrations externes utilisant des protocoles HTTP.                                   |
| [Processus de gestion de la fidélité hôtelière](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/hospitality-loyalty-management-process)           | Affiche les interactions temporelles des systèmes dans un processus de gestion de la fidélité hôtelière.                                                                                    |
| [Mise en file d'attente](https://staging.architect.salesforce.com/docs/architect/fr-fr/reference-diagrams/guide/queuing)                                                                         | Affiche un exemple de modèle File d'attente qui représente un événement publié et écrit dans une file d'attente, les abonnés traitant les événements dans l'ordre.                       |
