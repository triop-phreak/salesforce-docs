---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ef5222ad8c26257fffa465781b5db690f33d11945e9175cc293a65a257aa0a6
title: Utiliser les applications connectées à Tableau pour l’intégration d’applications
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/online/connected_apps.md
canonical_url: https://help.tableau.com/v0.0/online/fr-fr/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5035bf8d4388cb3c8cc75cf69926f11be902eac374e11544700fe827ca62f38
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Passer au contenu principal](#main-content)

# Utiliser les applications connectées à Tableau pour l’intégration d’applications

Depuis le début janvier 2022, les applications connectées à Tableau offrent une expérience d’authentification transparente et sécurisée en facilitant une relation de confiance explicite entre votre site Tableau Cloud et les applications externes dans lesquelles le contenu Tableau est intégré. En juin 2022, les applications connectées à Tableau ont étendu leurs capacités pour prendre en charge l’autorisation API REST. Et depuis octobre 2023, l’autorisation de l’API REST via les applications connectées est prise en considération par l’API Metadata de Tableau. Depuis février 2025, l’autorisation de l’API REST via les applications connectées est prise en considération par le service de données VizQL de Tableau.

**Remarque :** Les applications connectées à Tableau et les applications connectées à Salesforce sont différentes et offrent des fonctionnalités différentes. Aujourd’hui, les applications connectées à Tableau sont optimisées pour intégrer des vues et des métriques Tableau dans des applications externes et utilisées pour autoriser l’accès à l’API REST Tableau. (En octobre 2023, Tableau a supprimé la possibilité d’intégrer des métriques dans Tableau Cloud et Tableau Server version 2023.3.).

Vous pouvez configurer deux types d’authentification pour les applications connectées : la confiance directe ou la confiance OAuth 2.0.

### Approbation directe

La _confiance directe_ vous permet de :

- Restreindre l’accès aux emplacements où un contenu peut être intégré et là où ce contenu peut être intégré
- Offrir aux utilisateurs la possibilité d’accéder au contenu intégré à l’aide de l’authentification unique (SSO) sans avoir à effectuer une intégration avec un fournisseur d’identité (IdP)
- Fournir aux utilisateurs la possibilité de s’authentifier directement depuis votre application externe
- Autoriser par programme l’accès à l’API REST de Tableau (et l’API Metadata depuis Tableau Cloud d’octobre 2023) pour le compte des utilisateurs à l’aide d’un jeton Web JSON (JWT)
- Autoriser par programme l’accès à l’API REST de Tableau et au service de données VizQL de Tableau (depuis Tableau Cloud de février 2025) pour le compte des utilisateurs à l’aide d’un jeton Web JSON (JWT)
- Définir la portée des fonctionnalités de l’API REST Tableau que les utilisateurs ou les applications peuvent exécuter
- Activez des fonctionnalités supplémentaires telles que :
    - Fonctions d’attribut utilisateur (mars 2023)
    - Accès à la demande (octobre 2023)
    - Adhésion dynamique à un groupe à l’aide d’assertions (juin 2024)
    - Jetons externes pour SCIM (juin 2025)

Pour plus d’informations sur ce type d’application connectée, consultez [Configurer les applications connectées avec l’approbation directe](https://help.tableau.com/v0.0/online/fr-fr/connected_apps_direct.htm).

### Approbation OAuth 2.0

La _confiance OAuth 2.0_ vous permet de :

- Restreindre l’accès aux emplacements où un contenu peut être intégré et là où ce contenu peut être intégré
- Offrir aux utilisateurs la possibilité d’accéder au contenu intégré à l’aide de l’authentification unique (SSO) via votre fournisseur d’identité (IdP)
- Fournir un accès à l’aide du protocole standard OAuth 2.0
- Autoriser par programme l’accès à l’API REST de Tableau et l’API Metadata (depuis Tableau Cloud d’octobre 2023) pour le compte des utilisateurs
- Autoriser par programme l’accès à l’API REST de Tableau au service de données VizQL (depuis Tableau Cloud de février 2025) pour le compte des utilisateurs
- Définir la portée des fonctionnalités de l’API REST Tableau que les utilisateurs ou les applications peuvent exécuter
- Activez des fonctionnalités supplémentaires telles que :
    - Fonctions d’attribut utilisateur (mars 2023)
    - Accès à la demande (octobre 2023)
    - Adhésion dynamique à un groupe à l’aide d’assertions (juin 2024)
    - Jetons externes pour SCIM (juin 2025)

Pour plus d’informations sur ce type d’application connectée, consultez [Configurer les applications connectées avec la confiance OAuth 2.0](https://help.tableau.com/v0.0/online/fr-fr/connected_apps_eas.htm).

## Autres articles de cette section