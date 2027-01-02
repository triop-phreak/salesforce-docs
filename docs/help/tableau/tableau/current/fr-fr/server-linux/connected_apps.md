---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8efb409d03359f893912e82cf381b10be4992acce170ebe5df7df63681eb265a
title: Utiliser les applications connectées à Tableau pour l’intégration d’applications
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed85dc5b96f929dbd492dbebfccc7c63ea468b2b71d757dac2831adf3e10b6c4
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Passer au contenu principal](#main-content)

# Utiliser les applications connectées à Tableau pour l’intégration d’applications

Depuis Tableau Server 2022.1,, les applications connectées à Tableau offrent une expérience d’authentification transparente et sécurisée en facilitant une relation de confiance explicite entre votre site Tableau Server et les applications externes dans lesquelles le contenu Tableau est intégré. , les applications connectées à Tableau ont étendu leurs capacités pour prendre en charge l’autorisation API REST. Et depuis octobre 2023, l’autorisation de l’API REST via les applications connectées est prise en considération par l’API Metadata de Tableau. Depuis février 2025, l’autorisation de l’API REST via les applications connectées est prise en considération par le service de données VizQL de Tableau.

**Remarque :** Les applications connectées à Tableau et les applications connectées à Salesforce sont différentes et offrent des fonctionnalités différentes. Aujourd’hui, les applications connectées à Tableau sont optimisées pour intégrer des vues et des métriques Tableau dans des applications externes et utilisées pour autoriser l’accès à l’API REST Tableau. (En octobre 2023, Tableau a supprimé la possibilité d’intégrer des métriques dans Tableau Cloud et Tableau Server version 2023.3.).

Vous pouvez configurer deux types d’authentification pour les applications connectées : la confiance directe ou la confiance OAuth 2.0.

### Approbation directe

La _confiance directe_ vous permet de :

- Restreindre l’accès aux emplacements où un contenu peut être intégré et là où ce contenu peut être intégré
- Offrir aux utilisateurs la possibilité d’accéder au contenu intégré à l’aide de l’authentification unique (SSO) sans avoir à effectuer une intégration avec un fournisseur d’identité (IdP)
- Fournir aux utilisateurs la possibilité de s’authentifier directement depuis votre application externe
- Autoriser par programme l’accès à l’API REST de Tableau (et l’API Metadata depuis Tableau Server d’octobre 2023) pour le compte des utilisateurs à l’aide d’un jeton Web JSON (JWT)
- Autoriser par programme l’accès à l’API REST de Tableau et au service de données VizQL de Tableau (depuis Tableau Server de février 2025) pour le compte des utilisateurs à l’aide d’un jeton Web JSON (JWT)
- Définir la portée des fonctionnalités de l’API REST Tableau que les utilisateurs ou les applications peuvent exécuter
- Activez des fonctionnalités supplémentaires telles que :
    - Adhésion dynamique à un groupe à l’aide d’assertions (à compter de Tableau Server 2024.2)
    - Fonctions d’attribut utilisateur (depuis Tableau Server 2025.1)
    - Jetons externes pour SCIM (à partir de Tableau Server 2025.3)

Pour plus d’informations sur ce type d’application connectée, consultez [Configurer les applications connectées avec l’approbation directe](https://help.tableau.com/current/server-linux/fr-fr/connected_apps_direct.htm).

### Approbation OAuth 2.0

La _confiance OAuth 2.0_ vous permet de :

- Restreindre l’accès aux emplacements où un contenu peut être intégré et là où ce contenu peut être intégré
- Offrir aux utilisateurs la possibilité d’accéder au contenu intégré à l’aide de l’authentification unique (SSO) via votre fournisseur d’identité (IdP)
- Fournir un accès à l’aide du protocole standard OAuth 2.0
- Autoriser par programme l’accès à l’API REST de Tableau et l’API Metadata (depuis Tableau Server d’octobre 2023) pour le compte des utilisateurs
- Autoriser par programme l’accès à l’API REST de Tableau au service de données VizQL (depuis Tableau Server de février 2025) pour le compte des utilisateurs
- Définir la portée des fonctionnalités de l’API REST Tableau que les utilisateurs ou les applications peuvent exécuter
- Activez des fonctionnalités supplémentaires telles que :
    - Adhésion dynamique à un groupe à l’aide d’assertions (à compter de Tableau Server 2024.2)
    - Fonctions d’attribut utilisateur (depuis Tableau Server 2025.1)
    - Jetons externes pour SCIM (à partir de Tableau Server 2025.3)

Pour plus d’informations sur ce type d’application connectée, consultez [Configurer les applications connectées avec la confiance OAuth 2.0](https://help.tableau.com/current/server-linux/fr-fr/connected_apps_eas.htm).

## Autres articles de cette section