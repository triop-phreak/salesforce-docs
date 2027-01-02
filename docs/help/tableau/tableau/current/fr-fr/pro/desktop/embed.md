---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2185dd5c43efb390c73d1d92bf19a6335e76f09c88ace6135449a8d604d1c70
title: Intégrer des vues dans des pages Web
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/embed.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/embed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b954d58779cbeaff99ff39c4ee57498f5c7e9409c8373d9cde04dbbdb0aee4e2
description: Copy the embed code to embed Tableau views into webpages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Intégrer des vues dans des pages Web

> [!TIP]
> 
> Le code d’intégration pour Tableau Server 2022.3 et versions ultérieures et Tableau Cloud a changé de manière à utiliser Embedding API v3. Cette rubrique fournit des explications de base sur l’intégration. Pour des conseils complets sur l’intégration des vues Tableau, consultez l’[aide de Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/fr-fr/index.html). Pour savoir comment d’une ancienne version d’Embedding API à une version plus récente, consultez [Migrer depuis JSAPI Embedding v1 ou v2 à API Embedding v3](https://github.com/tableau/embedding-api-v3-guide/blob/main/README.md).

Vous pouvez intégrer des vues Tableau interactives dans des pages Web, des blogs, des wikis, des applications Web et des portails Intranet. Les vues intégrées sont mises à jour au fur et à mesure que les données de base sont modifiées ou que leurs classeurs sont mis à jour sur Tableau Server ou Tableau Cloud.

Les vues intégrées suivent les mêmes restrictions de licences et d’autorisations utilisées sur Tableau Server et Tableau Cloud. Pour voir une vue Tableau intégrée dans une page Web, la personne accédant à la vue doit également posséder un compte sur le site Tableau depuis lequel elle est intégrée. Pour plus d’informations, voir [Authentification et vues intégrées](https://help.tableau.com/current/api/embedding_api/fr-fr/docs/embedding_api_auth.html).

Une exception à la restriction de compte s’applique si votre organisation utilise une licence basée sur les cœurs sur Tableau Server avec un compte Invité. Les utilisateurs peuvent alors afficher les vues Tableau intégrées dans les pages Web et interagir avec elles sans devoir s’authentifier sur le serveur. Contactez votre administrateur Tableau pour vérifier si l’utilisateur invité est activé pour votre site Tableau.

**Remarque :** votre administrateur Tableau peut limiter les sites où l’intégration est autorisée ou désactiver complètement l’intégration. Si votre vue intégrée ne se charge pas, contactez votre administrateur pour vérifier que le site sur lequel vous l’avez intégrée figure sur la liste d’autorisations d’intégration. Pour plus d’informations, consultez [Paramètres du site Tableau pour l’intégration](https://help.tableau.com/current/api/embedding_api/fr-fr/docs/embedding_api_site.html).

## Copier le code d’intégration

Le moyen le plus rapide d’intégrer une vue est de copier le code d’intégration fourni par Tableau Server ou Tableau Cloud. Vous pouvez accéder à ce code à partir de la boîte de dialogue de partage d’une vue.

1. Avec le classeur ouvert, cliquez sur le bouton Partager dans la barre d’outils.
    
    ![Barre d’outils de la vue](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/shareview_menu.png)
2. Cliquez sur Copier le code d’intégration, puis collez le code dans votre page Web. Pour personnaliser votre vue intégrée, utilisez les options documentées dans [Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/fr-fr/index.html).
    
    ![Personnaliser](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/share_embed_code.png)

## Utiliser Embedding API

Pour modifier le code d’intégration de base que vous avez copié à partir de la boîte de dialogue de partage ou pour créer des applications intégrées personnalisées, utilisez [Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/fr-fr/index.html). Vous pouvez utiliser l’API pour activer l’authentification unique (SSO) pour le contenu intégré et pour les actions suivantes : personnaliser et contrôler l’accès des utilisateurs aux données avec les applications connectées Tableau, contrôler les options de la barre d’outils, appliquer des filtres, déclencher des actions pour les événements, activer la création Web intégrée, etc.