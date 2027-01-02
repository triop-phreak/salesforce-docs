---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae7e8bf911b974315bba6d0e06edb37a6847636acd6f5989ee937d6d45c480d5
title: Utiliser les applications connectées Tableau pour l’intégration d’applications
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2bf6fad734a7638ddfb707fa3ba2c4c0c6d11e71f76103060fab2294403e1b74
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Passer au contenu principal](#main-content)

# Utiliser les applications connectées Tableau pour l’intégration d’applications

Depuis la version 2022.1 de Tableau Server, les applications connectées à Tableau permettent une expérience d’authentification transparente et sécurisée en facilitant une relation de confiance explicite entre votre site Tableau Server et les applications externes dans lesquelles le contenu Tableau est intégré. , les applications connectées à Tableau ont étendu leurs capacités pour prendre en charge l’autorisation API REST. Et à partir d’octobre 2023, l’autorisation API REST à l’aide des applications connectées est respectée par l’API de métadonnées Tableau. Depuis février 2025, l’autorisation API REST utilisant des applications connectées est respectée par le service de données Tableau VizQL.

**Remarque :** les applications connectées à Tableau et les applications connectées à Salesforce sont différentes et offrent des fonctionnalités différentes. Aujourd’hui, les applications connectées à Tableau sont optimisées de manière à intégrer des vues et des métriques Tableau dans des applications externes et utilisées pour autoriser l’accès à l’API REST de Tableau. (En octobre 2023, Tableau a retiré la possibilité d’intégrer des métriques dans Tableau Cloud et Tableau Server version 2023.3.).

Il existe deux types d’applications connectées que vous pouvez configurer : la confiance directe ou la confiance OAuth 2.0.

### Confiance directe

À l’aide _de la confiance directe_, vous pouvez :

- Restreindre l’accès aux emplacements où un contenu peut être intégré et là où ce contenu peut être intégré
- Offrir aux utilisateurs la possibilité d’accéder au contenu intégré à l’aide de l’authentification unique (SSO) sans avoir à effectuer une intégration avec un fournisseur d’identité (IdP)
- Offrir aux utilisateurs la possibilité de s’authentifier directement depuis votre application externe
- Autoriser par programme l’accès à l’API REST de Tableau (et à l’API de métadonnées Tableau à partir Tableau Serverd’octobre 2023) au nom des utilisateurs à l’aide d’un jeton JSON Web Token (JWT)
- Autoriser par programmation l’accès à l’API REST de Tableau et au service de données Tableau VizQL au nom des utilisateurs à l’aide d’un jeton JSON Web Token (JWT) (depuis Tableau Server février 2025)
- Étendre les fonctionnalités de l’API REST de Tableau que les utilisateurs ou les applications peuvent exécuter
- Activer des fonctionnalités supplémentaires telles que :
    - Membres de groupe dynamique utilisant des assertions (à partir de Tableau Server 2024.2)
    - Fonctions d’attribut utilisateur (depuis Tableau Server 2025.1)
    - Jetons externes pour SCIM (depuis Tableau Server 2025.3)

Pour plus d’informations sur ce type d’application connectée, consultez [Configurer les applications connectées avec Direct Trust](https://help.tableau.com/current/server-linux/fr-ca/connected_apps_direct.htm).

### Confiance Oauth 2.0

Grâce à _Oauth 2.0 trust_, vous pouvez :

- Restreindre l’accès aux emplacements où un contenu peut être intégré et là où ce contenu peut être intégré
- Offrir aux utilisateurs la possibilité d’accéder au contenu intégré à l’aide de l’authentification unique (SSO) avec votre fournisseur d’identité (IdP)
- Fournir un accès à l’aide du protocole standard Oauth 2.0
- Autoriser par programme l’accès à l’API REST de Tableau et à l’API de métadonnées Tableau (à partir de Tableau Server ocotbre 2023) au nom des utilisateurs
- Autoriser par programmation l’accès à l’API REST de Tableau et au service de données VizQL au nom des utilisateurs (depuis Tableau Server février 2025)
- Étendre les fonctionnalités de l’API REST de Tableau que les utilisateurs ou les applications peuvent exécuter
- Activer des fonctionnalités supplémentaires telles que :
    - Membres de groupe dynamique utilisant des assertions (à partir de Tableau Server 2024.2)
    - Fonctions d’attribut utilisateur (depuis Tableau Server 2025.1)
    - Jetons externes pour SCIM (depuis Tableau Server 2025.3)

Pour plus d’informations sur ce type d’application connectée, consultez [Configurer les applications connectées à l’aide de la confiance Oauth 2.0](https://help.tableau.com/current/server-linux/fr-ca/connected_apps_eas.htm).

## Autres articles de cette section