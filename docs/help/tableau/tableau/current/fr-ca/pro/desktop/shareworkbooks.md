---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b3a4223988208c442cdc379c82b68b694e13c3c2fcd0490fef4bb2a4bd483ef
title: Partager le contenu Web
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/shareworkbooks.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/shareworkbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e430f864dd15bbc6d7878d33cacb3cd726dd126595e7fa4bd9ec4ee75ffcc49
description: Share workbooks, views, and other content with other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Partager le contenu Web

Partagez des projets, des collections, des classeurs, des vues, des métriques, des sources de données et des flux directement avec d’autres utilisateurs ou en copiant un lien vers le contenu. Pour les vues et les mesures, vous pouvez également copier du code pour les intégrer dans une page Web. (L’ancienne fonctionnalité Métriques a été retirée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Pour plus d’informations, consultez [Créer et résoudre les problèmes liés aux métriques (retiré)](https://help.tableau.com/current/online/fr-ca/metrics_create.htm)().)

## Partager directement avec d’autres utilisateurs

Lorsque vous partagez un contenu directement avec d’autres utilisateurs sur votre site, ils reçoivent une notification incluant un lien vers ce contenu. Le contenu est également ajouté à leur page Partagé avec moi, afin qu’ils puissent facilement le retrouver ultérieurement. Les notifications peuvent être envoyées par courriel, dans le centre de notifications intégré à l’application de Tableau ou dans l’application Tableau pour Slack si le site est connecté à un espace de travail Slack. Pour plus d’informations, consultez [Modifier vos paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-ca/useracct.htm "#change-notification-settings") et [Recevoir des notifications, recherchrz et partager à l’aide de l’application Tableau pour Slack](https://help.tableau.com/current/pro/desktop/fr-ca/slack_tableau.htm).

1. Ouvrez le menu Actions (...) pour accéder au contenu que vous souhaitez partager.
2. Sélectionnez Partager dans le menu.
    
    ![Option de menu Partager](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/share_actions.png)
3. Sous Partager avec d’autres personnes, saisissez au moins un nom d’utilisateur. À mesure de votre saisie, les noms qui correspondent à votre texte apparaissent.
    
    ![Option de menu Partager](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/share_people.png)
4. Sous Message, saisissez une remarque facultative à l’attention de vos destinataires.
5. Cliquez sur le bouton Partager.

## Accorder l’accès au contenu partagé

Pour accéder au contenu que vous partagez avec eux, les utilisateurs doivent être autorisés à afficher ce contenu dans Tableau Server ou Tableau Cloud.

Si vous contrôlez les autorisations pour le contenu, vous pouvez accorder l’accès lorsque vous le partagez. Si l’un des utilisateurs avec lesquels vous avez partagé n’a pas la possibilité d’afficher le contenu, l’option d’accorder l’accès apparaîtra automatiquement après le partage. Vous pouvez uniquement accorder les fonctionnalités du modèle de vue via la boîte de dialogue accorder l’accès. Pour accorder aux utilisateurs d’autres fonctionnalités d’autorisation, suivez les instructions sur [Définir les autorisations](https://help.tableau.com/current/server/fr-ca/permissions.htm#set-permissions).

Si vous n’avez pas la possibilité de définir des autorisations pour le contenu, les utilisateurs avec lesquels vous partagez pourront demander l’accès lors de l’ouverture du lien vers le contenu partagé. Leur demande d’accès est envoyée à l’utilisateur qui contrôle les autorisations pour le contenu.

## Copier un lien à partager

Copiez le lien généré pour un élément de contenu à partager sans envoyer de courriel à des utilisateurs spécifiques.

1. Ouvrez le menu Actions (...) pour accéder au contenu que vous souhaitez partager.
2. Sélectionnez Partager dans le menu.
3. Cliquez sur le bouton Copier le lien , puis collez le lien dans une application pour le partager avec d’autres personnes.
    
    ![Boîte de dialogue Partager le lien](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/share_link.png)

> [!TIP]
> 
> **Conseil :** si vous ne voyez pas l’option Partager via un lien, effacez tous les noms sous Partager avec d’autres personnes.

## Partager et intégrer des vues et des métriques

En plus des options de partage énumérées ci-dessus, les vues disposent d’options uniques lorsque vous cliquez sur le bouton **Partager** dans la barre d’outils d’une vue. Vous pouvez partager une vue que vous avez modifiée, et vous pouvez obtenir le code intégré pour une vue.

![Barre d’outils d’affichage](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/shareview_menu.png)

Vous pouvez également intégrer des métriques en copiant le code d’intégration à partir de la boîte de dialogue partagée.

### Intégrer des vues et des mesures

1. Cliquez sur Partager dans la barre d’outils de la vue que vous souhaitez intégrer ou sur la mesure que vous souhaitez intégrer.
2. Cliquez sur Copier le code intégré pour copier le code, puis collez-le dans le code source de la page Web dans laquelle vous souhaitez intégrer la vue.
    
    ![Copier le code d’intégration dans la boîte de dialogue de partage](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/share_embed_code.png)

Pour plus d’informations, consultez [Intégrer des vues dans des pages Web](https://help.tableau.com/current/pro/desktop/fr-ca/embed.htm) ou [Intégrer des métriques dans des pages Web (retiré)](https://help.tableau.com/current/pro/desktop/fr-ca/embed_metrics.htm).

**Retrait de l’ancienne fonctionnalité Métriques**

L’ancienne fonctionnalité Métriques de Tableau a été retirée dans Tableau Cloud février 2024 et dans Tableau Server version 2024.2. En octobre 2023, Tableau a retiré la possibilité d’intégrer des anciennes métriques dans Tableau Cloud et dans Tableau Server version 2023.3. Avec Tableau Pulse, nous avons conçu une expérience améliorée vous permettant de suivre les métriques et d’interroger vos données. Pour plus d’informations, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm) pour découvrir la nouvelle expérience et [Créer et résoudre les problèmes liés aux métriques (retiré)](https://help.tableau.com/current/online/fr-ca/metrics_create.htm) pour en savoir plus sur la fonctionnalité retirée.

### Partager des vues modifiées ou personnalisées

Si vous modifiez une vue, en sélectionnant des repères ou des filtres, Tableau capture ces modifications en générant un lien unique lorsque vous cliquez sur le bouton Partager. Ce lien unique remplace le lien vers la vue d’origine pour toutes les options de partage et d’intégration. De cette façon, les personnes avec qui vous partagez verront exactement ce que vous avez vu lorsque vous avez partagé.

Le lien généré pour une vue modifiée expire deux ans après son dernier accès, ou deux ans après sa création en cas de non-consultation.

Pour partager une vue personnalisée que vous avez enregistrée, ouvrez simplement la vue personnalisée et utilisez n’importe quelle option de partage.

## Rechercher un contenu partagé avec vous

Vous recevez un message de notification lorsque quelqu’un partage un contenu directement avec vous, soit par courriel, sur votre site Tableau en sélectionnant l’icône en forme de cloche dans le coin supérieur droit, ou dans un espace de travail Slack connecté avec l’application Tableau pour Slack.

La page Partagé avec moi, accessible depuis le volet de navigation, stocke les éléments qui ont été partagés avec vous. Les éléments les plus récemment partagés apparaissent également dans le canal Partagé avec moi sur la page d’accueil. Chaque élément indique par qui il a été partagé, la date de partage et tout message ajouté par l’auteur du partage.

![Page Partagé avec moi](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/shared_with_me.png)

Si un élément vous a été partagé plusieurs fois, les informations affichées concernent le partage le plus récent. Les vues incluent des informations supplémentaires si plusieurs versions de la vue ont été partagées avec vous. Les vues personnalisées, les vues modifiées et la vue d’origine apparaissent toutes avec des détails et des liens uniques sous Versions partagées.

![Liste des versions partagées](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/shared_versions.png)