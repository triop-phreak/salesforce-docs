---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c16f8bc49e1c7909c36dc9fb0e9dc1b250b964863af0f9f6f007388d95bb71d
title: Démarrer avec Tableau Mobile
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2213d7115e438df69d54d4ae4b9d3075c35e4fac237678b9b81e20ff796b0638
description: "Conseil : vous souhaitez déployer Tableau Mobile pour votre entreprise? Consultez le Guide de déploiement de Tableau Mobile"
---
[Passer au contenu principal](#main-content)

# Démarrer avec Tableau Mobile

> [!TIP]
> 
> **Conseil :** vous souhaitez déployer Tableau Mobile pour votre entreprise? Consultez le [Guide de déploiement de Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_intro.htm).

## Notes de version

### Ajouté en octobre 2026

#### Contrôler Tableau Mobile avec votre voix

Vous pouvez désormais utiliser des commandes vocales pour parcourir le contenu Tableau et vérifier les notifications et les alertes. Ces commandes sont actuellement disponibles pour iOS uniquement. Pour utiliser ces commandes, activez d’abord VoiceOver pour iOS. Pour la liste complète des commandes vocales, consultez [Parcourir à l’aide des commandes vocales (iOS uniquement)](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_explore.htm#voice).

**Avertissement :** La mise à niveau vers iOS 27 peut vous empêcher de vous connecter à Tableau Server ou Tableau Cloud. Pour plus d’informations, consultez [La connexion à Tableau Mobile peut échouer sous iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1).

### Ajouté en août 2026

#### Comprendre les graphiques de métriques utilisant les résumés pour lecteurs d’écran

Avec le paramètre Résumés générés par l’IA pour les lecteurs d’écran, Tableau Mobile utilise les fonctionnalités de l’IA de votre appareil pour générer une description des graphiques sparkline pour les métriques Tableau Pulse. La description comprend des détails clés sur les éléments visuels du graphique qui vous aident à comprendre vos données lorsque vous utilisez VoiceOver sur iOS ou TalkBack sur Android. Aucune de vos données n’est envoyée au fournisseur d’IA. Ces descriptions sont chiffrées et stockées en toute sécurité sur votre appareil. Pour savoir comment modifier les paramètres de Tableau Mobile, consultez [Modifier les paramètres ou changer de site](#Change).

#### Préparer le retrait de l’application Tableau Mobile pour Workspace ONE

L’application Tableau Mobile pour Workspace ONE destinée aux systèmes de gestion des applications mobiles est en cours de retrait. Si vous utilisez l’application Tableau Mobile pour Workspace ONE, contactez votre administrateur pour obtenir de l’aide pour passer à une autre application. Pour plus d’informations sur le retrait de l’application, consultez [Déployer l’application avec la gestion des applications mobiles](https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management).

### Ajouté en juillet 2026

#### Afficher vos métriques en mode foncé

L’onglet Tableau Pulse utilise désormais le thème que vous avez défini pour Tableau Mobile. Vous pouvez modifier votre thème dans les paramètres de Tableau Mobile.

1. Sélectionnez l’icône de menu (☰) en haut à gauche de l’écran.
2. Sélectionnez Paramètres.
3. Sous Thème, sélectionnez Mode foncé.

![Onglet Pulse avec des métriques en mode foncé](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_dark_mode_mobile.png)

#### Examiner les détails des données

Vous pouvez désormais accéder aux détails des données sur Tableau Mobile. Les détails des données contiennent des informations sur la source de données et les champs utilisés par une vue, ainsi que des informations sur l’utilisation de cette vue. Pour accéder aux détails des données, sur une vue, sélectionnez le menu Actions (⋯), puis sélectionnez Afficher les détails des données.

La description des données fait partie de Tableau Catalog. Pour afficher les détails des données, votre licence Tableau doit inclure la gestion des données, et votre administrateur doit activer Tableau Catalog pour votre site. Pour plus d’informations, consultez [À propos de Tableau Catalog](https://help.tableau.com/current/online/fr-ca/dm_catalog_overview.htm).

![Option de menu Détails des données sur un tableau de bord](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_data_details1.png) ![Détails des données, affichant des vues de la feuille ](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_data_details2.png)

#### Synchroniser vos métriques lorsque l’appareil est verrouillé (iOS uniquement)

Activez le nouveau paramètre Accès au système de Tableau Mobile pour permettre au widget des métriques Pulse de se synchroniser avec vos données, même lorsque votre appareil est verrouillé. Si vous n’activez pas ce paramètre, le widget ne pourra se synchroniser que si votre appareil est déverrouillé. Pour plus d’informations sur le widget, consultez [Configurer le widget Tableau pour afficher les métriques sur votre écran d’accueil](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#widget).

Les administrateurs peuvent appliquer ce paramètre à l’aide du paramètre AppConfig `DisableSystemAccessWhenLocked`. Pour plus d’informations, consultez [Personnaliser Tableau Mobile avec AppConfig](https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_ace.htm).

Ce paramètre concerne les appareils iOS. Les appareils Android peuvent se synchroniser avec vos données lorsqu’ils sont verrouillés, sans configuration supplémentaire.

1. Sélectionnez l’icône de menu (☰) en haut à gauche de l’écran.
2. Sélectionnez Options du widget.
3. Sélectionnez l’icône des paramètres en haut à droite de l’écran.
4. Activez le bouton Accès au système.

![Paramètre d’accès au système sur l’écran des paramètres du widget](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_system_access.png)

### Ajouté en mai 2026

#### Glisser d’une feuille à l’autre dans un classeur

Dans un classeur qui contient plusieurs feuilles, vous pouvez maintenant utiliser vos trois doigts pour passer d’une feuille à l’autre. Si vous souhaitez passer à une feuille spécifique, vous pouvez toujours utiliser l’icône des vues dans l’en-tête pour sélectionner cette feuille.

![Glisser d’une feuille à l’autre dans le classeur Superstore](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_switch_sheets.gif)

### Ajouté en avril 2026

#### Surveillez les métriques Pulse sur votre écran d’accueil

Pour surveiller de plus près vos métriques Pulse préférées, ajoutez le widget Tableau à votre écran d’accueil. Pour que le widget affiche les métriques Pulse, vous devrez ajouter des métriques en tant que favoris et ajuster les paramètres de l’application afin que le widget puisse accéder à vos données. Pour savoir comment configurer les paramètres et sélectionner les métriques pour le widget, consultez [Configurer le widget Tableau pour afficher les métriques sur votre écran d’accueil](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#widget).

![Widget affichant des métriques pour le temps de conversation et l’attente](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_widget.png)

### Ajouté en janvier 2026

#### Désactiver les alertes pour une métrique

Vous recevez une alerte lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable ou présente une nouvelle tendance défavorable. Si vous ne souhaitez pas recevoir d’alertes pour une métrique spécifique, désactivez les alertes pour cette métrique. Pour désactiver les alertes, sélectionnez le menu Actions (⋯) pour cette métrique, puis cliquez sur Désactiver les alertes. Vous pouvez également balayer vers la gauche sur une alerte, puis cliquer sur Désactiver.

![Balayer vers la gauche pour désactiver l’alerte](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_turn_off_alert.png)

Pour consulter la liste des métriques dont vous avez désactivé les alertes, sélectionnez l’icône des alertes en haut à droite de l’écran d’accueil de Pulse, puis cliquez sur l’onglet Alertes désactivées. Si vous décidez que vous souhaitez recevoir des alertes à nouveau, balayez vers la gauche sur une métrique, puis cliquez sur Activer.

### Ajouté en novembre 2025

#### Recevoir des notifications push pour les modifications importantes apportées à vos métriques

Tableau Mobile vous envoie désormais des alertes par notifications poussées lorsqu’il détecte des modifications défavorables des métriques que vous suivez. Ces alertes sont déclenchées lorsqu’une métrique franchit une plage de seuil défavorable et qu’une nouvelle tendance défavorable est détectée. Sélectionnez une alerte pour en savoir plus sur les modifications apportées à vos données.

![Notification mobile pour une tendance défavorable](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_push_notification.png)

Pour recevoir des notifications poussées, vous devez activer les notifications pour l’application Tableau sur votre appareil. Tant que les notifications sont activées, vous les recevrez même si l’application Tableau Mobile est fermée. Si vous avez un appareil Android, ces notifications sont désactivées par défaut lorsque vous installez l’application Tableau.

##### Activer les notifications sur Android

1. Sur votre appareil Android, accédez à Paramètres > Notifications > Notifications de l’application.
2. Dans le menu, sélectionnez Toutes les applications.
3. Sélectionnez Tableau.
4. Sous Catégories de notification, sélectionnez Afficher les catégories inutilisées.
5. Sélectionnez Autre.
6. Vérifiez que le bouton Tableau Pulse est activé.

##### Activer les notifications sur iOS

1. Sur votre appareil iOS, accédez à Paramètres > Notifications.
2. Sélectionnez Tableau.
3. Vérifiez que le bouton Autoriser les notifications est activé.

### Ajouté en août 2025

#### Explorer les recommandations de Tableau Pulse

Consultez la section Recommandations pour vous dans l’onglet Pulse pour explorer les métriques populaires. Sélectionnez l’en-tête « Recommandations » pour accéder à un écran présentant plus de recommandations. Sur les sites disposant d’une édition sous licence Tableau+, vous verrez également des questions recommandées à poser avec la fonctionnalité Q et R enrichies. Pour plus d’informations sur la visibilité de ces recommandations, consultez [Masquer et afficher les recommandations Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#pulse-recommendations).

![Recommandations de métriques Tableau Pulse](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_recommendations.png)

#### Accéder facilement aux visualisations connectées à Snowflake

Pour les visualisations qui vous demandent de vous connecter à une source de données Snowflake, Tableau Mobile gère désormais l’authentification dans l’application. Vous n’avez donc plus besoin d’ouvrir un navigateur pour vous authentifier. Pour plus d’informations sur la configuration d’une connexion Snowflake, consultez [Configurer OAuth pour les connexions Snowflake](https://help.tableau.com/current/pro/desktop/fr-ca/snowflake_oauth.htm).

### Ajouté en mai 2025

#### Ajouter et supprimer des abonnés aux métriques

Vous pouvez désormais gérer les abonnés aux métriques depuis l’onglet Pulse de Tableau Mobile. Auparavant, vous pouviez suivre ou ne plus suivre des métriques, mais vous ne pouviez pas ajouter d’autres utilisateurs comme abonnés.

Lorsque vous modifiez les filtres d’une métrique Tableau Pulse existante, vous créez une nouvelle métrique avec cet ensemble de filtres, s’il n’en existe pas encore. Les abonnés de la métrique précédente ne suivent pas la nouvelle métrique. Ajoutez des abonnés afin que d’autres utilisateurs puissent suivre la nouvelle métrique. Pour en savoir plus, consultez [Gérer les abonnés](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#followers).

### Ajouté en avril 2025

#### Désactiver les métriques de votre résumé de connaissances

Tableau Pulse affiche un résumé des connaissances en haut de l’onglet, qui met en évidence les connaissances clés concernant les métriques que vous suivez. Si vous ne souhaitez pas que Tableau Pulse inclue des informations sur certaines métriques en particulier dans ce résumé, vous pouvez désactiver ces métriques. Les métriques désactivées apparaissent toujours dans la section des métriques suivies et dans les synthèses, et vous pouvez les réactiver à tout moment.

Pour désactiver une métrique, dans l’onglet Tableau Pulse, appuyez sur le menu Actions (...) de la métrique, puis sélectionnez Désactiver dans le résumé des connaissances. La métrique sera désactivée lors de la prochaine actualisation du résumé des connaissances. Cette modification s’applique aux résumés des connaissances qui apparaissent dans les synthèses par courriel et par Slack, ainsi qu’aux résumés affichés sur Tableau Mobile et Tableau Cloud. Pour plus d’informations, consultez [Personnaliser votre page d’accueil et vos synthèses](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#Grouping).

![Option de désactivation de métrique](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_muting.png)

#### Ajuster les filtres pour les métriques

Vous pouvez désormais filtrer par dimension sur les métriques Tableau Pulse. Auparavant, vous pouviez afficher ces filtres sur Tableau Mobile, mais vous ne pouviez pas les ajuster. Pour plus d’informations, consultez [Ajuster les filtres pour les métriques](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#time-filter).

![Ajuster les filtres de métriques](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_filters.png)

### Ajouté en mars 2025

#### Recevoir des alertes pour les nouvelles tendances défavorables

Si Tableau Pulse détecte une nouvelle tendance défavorable dans les données d’une métrique que vous suivez, vous recevrez une notification sur votre appareil mobile. Pour plus d’informations, consultez [Recevoir des alertes sur les connaissances Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm).

![Nouvelle notification de tendance défavorable de Tableau Pulse](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_alert.png)

#### Découvrir davantage de connaissances grâce à la fonctionnalité Q et R enrichies (Tableau+, en anglais uniquement)

La fonctionnalité Q et R enrichies (Découverte) facilite la découverte de connaissances sur des groupes de métriques critiques pour l’entreprise, puis permet d’approfondir la recherche sur la page Découverte. Parce qu’elle est alimentée par IA dans Tableau, vous pouvez poser des questions en utilisant vos propres mots pour obtenir des réponses sur vos données.

Lorsque les métriques de Tableau Pulse sont regroupées par source de données, définition ou plage de temps, Découverte utilise un algorithme statistique pour examiner les métriques regroupées et faire apparaître des connaissances pertinentes, intéressantes et dignes d’être étudiées.

Les Q et R enrichies sont une fonctionnalité haut de gamme de Tableau. Pour accéder aux Q et R enrichies dans Tableau Mobile, sélectionnez Explorez davantage sur un groupe de métriques. Pour plus d’informations, consultez [Poser des questions et découvrir des connaissances dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm).

![Questions et réponses améliorées de Tableau Pulse](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_discover.png)

### Ajouté en décembre 2024

#### Consultez d’autres mesures Pulse sur votre téléphone

Grâce à une mise en page remaniée, l’onglet Pulse affiche davantage de mesures à l’écran afin que vous puissiez obtenir rapidement un aperçu de vos données. Cette disposition compacte est disponible pour les téléphones.

![Onglet Pulse de Tableau Mobile affichant 5 métriques](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Ajouté en octobre 2024

#### Basculer entre les sites Tableau Cloud

Le commutateur de site est désormais disponible pour les utilisateurs qui sont membres de plusieurs sites Tableau Cloud. Pour savoir comment changer de site, consultez [Modifier les paramètres ou changer de site](#Change). Pour savoir comment faciliter la commutation entre les sites que vous administrez, consultez [Make it easy for users to switch sites on Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_sso.htm#switch).

### Ajouté en septembre 2024

#### Personnaliser l'onglet Pulse (Tableau+ uniquement)

Vous pouvez désormais personnaliser l’onglet Pulse en triant et en regroupant les métriques pour trouver facilement celles qui sont les plus importantes pour vous. Pour plus d’information, consultez [Personnaliser l'onglet Pulse](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#sort).

### Ajouté en juillet 2024

#### Configurer Tableau Pulse comme votre page de démarrage

Vous pouvez désormais définir l’onglet Pulse, Explorer ou Accueil comme page de démarrage dans Tableau Mobile. Pour plus d’informations, consultez [Configurer votre page de démarrage](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_explore.htm#start).

#### Modifier le filtre temporel dans les métriques

Lorsque vous consultez une mesure que vous suivez, vous pouvez désormais ajuster le filtre temporel pour voir les données de différentes périodes. Pour plus d'information, consultez [Ajuster les filtres pour les métriques](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#time-filter).

### Ajouté en juin 2024

#### Rappel Tableau Pulse

Oubliez-vous parfois de vérifier vos données? Tableau Mobile envoie désormais un rappel lorsque vous n’avez pas récemment ouvert Tableau Pulse, afin que vous ne manquiez aucune découverte. Vous pouvez activer ou désactiver ce rappel en ajustant les paramètres de notification de votre appareil pour Tableau Mobile.

Ajouté en mars 2024

#### Suivez vos données et faites des découvertes avec Tableau Pulse

Tableau Pulse est disponible dès maintenant pour tous les sites Tableau Cloud. Sur Tableau Mobile, vous verrez les métriques Tableau Pulse que vous suivez, vous donnant accès à des informations personnalisées lorsque vous êtes en déplacement. Pour plus d’informations, consultez [Rester au courant de vos métriques Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#pulse). Notez que pour accéder à Tableau Pulse sur Tableau Mobile, votre administrateur doit activer Tableau Pulse pour votre site.

Ajouté en janvier 2024

#### Essayez la version bêta de Tableau Pulse

Tableau Pulse est désormais disponible en version bêta pour Tableau Mobile. Avec Tableau Pulse, vous pouvez suivre les métriques que vous suivez, découvrir des découvertes et obtenir des réponses aux questions sur vos données. Pour plus d’informations, consultez [Rester au courant de vos métriques Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#pulse).

Ajouté en mars 2023

#### Passez votre thème en mode sombre

Nous avons ajouté un nouveau thème en mode sombre à Tableau Mobile. Pour activer le mode sombre, sélectionnez Paramètres > Thème. Choisissez parmi les paramètres par défaut du système, qui respectent vos préférences pour le mode sombre s’ils sont définis au niveau du système, le mode clair et le mode sombre.

![Réglage des thèmes](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_dark_mode.png)

#### Interagir avec les données sous-jacentes

Lorsque vous affichez les données sous-jacentes d’une visualisation dans Tableau Mobile, vous obtenez désormais un tableau interactif que vous pouvez filtrer par champ. Pour afficher les données sous-jacentes, depuis le menu des actions (…) d’une vue, sélectionnez Télécharger > Données.

Les options de la Vue de données sur Tableau Mobile sont les mêmes que celles de Tableau Cloud ou Tableau Server, mais elles sont optimisées pour un écran mobile. Vous devez être connecté à Tableau Cloud ou Tableau Server version 2023.1 ou versions ultérieures pour expérimenter la nouvelle Vue de données. Pour en savoir plus sur les données affichées par la Vue de données et sur la façon de les personnaliser, consultez [Afficher les données sous-jacentes](https://help.tableau.com/current/pro/desktop/fr-ca/inspectdata_viewdata.htm).

Ajouté en octobre 2022

#### Un moyen plus rapide d’ouvrir des liens

Désormais, lorsque vous ouvrez un lien vers une vue ou une mesure, vous aurez automatiquement la possibilité de vous connecter au site concerné avant d’être redirigé vers le contenu. Auparavant, si vous n’étiez pas connecté, une erreur s’affichait et vous deviez vous connecter manuellement au site. Pour plus d’informations, consultez [Ouvrir des liens externes vers des vues et des métriques](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#deep-links).

## À propos de Tableau Mobile

Tableau Mobile est l’application complémentaire de Tableau Cloud et Tableau Server, qui vous donne accès à votre site Tableau lors de vos déplacements. Disponible pour Android et iOS, Tableau Mobile vous permet d’interagir avec le contenu de votre site et d’accéder aux enseignements des données, même si vous êtes hors ligne.

![Écran d’accueil Mobile](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_home.png)

Tableau Mobile permet d’afficher des visualisations mais pas de les créer. Pour créer une visualisation, utilisez Tableau Cloud ou Tableau Server dans un navigateur Web.

### Obtenir Tableau Mobile

[![Obtention sur Google Play](https://help.tableau.com/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp&hl=fr&gl=US) [![Téléchargement sur l’App Store](https://help.tableau.com/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/mobile_app_store.png)](https://apps.apple.com/fr/app/tableau-mobile/id434633927)

Consultez [Caractéristiques techniques de Tableau Mobile](https://www.tableau.com/fr-ca/products/techspecs#mobile) pour voir les exigences du système d’exploitation et de la version Tableau.

## Connexion

Pour utiliser Tableau Mobile, vous devez vous connecter à un compte sur Tableau Server ou Tableau Cloud. Si vous n’avez pas de compte, vous pouvez vous [inscrire à une version d’évaluation de Tableau Cloud](https://www.tableau.com/fr-ca/products/cloud-bi).

Avant de vous connecter, vérifiez que vous êtes connecté à votre VPN d’entreprise, si nécessaire. Si vous rencontrez des difficultés répétées à vous connecter, contactez votre administrateur Tableau. La façon dont vous vous authentifiez peut varier selon votre environnement Tableau.

### Tableau Server contre Tableau Cloud

À l’aide d’un navigateur Web, visitez votre site Tableau. Pour déterminer si vous utilisez Tableau Server ou Tableau Cloud, comparez l’URL de la barre d’adresse aux exemples suivants.

- Un site sur Tableau Server: `https://my-server/#/site/my-site/home`
- Un site sur Tableau Cloud: `https://10az.online.tableau.com/#/site/my-site/home`

Vous ne pouvez pas vous connecter à Tableau Public (https://public.tableau.com) avec l’application Tableau Mobile. Vous pouvez par contre visiter le [site Web de Tableau Public](https://public.tableau.com) à l’aide d’un navigateur mobile.

### Connectez-vous à Tableau Server

1. Dans Tableau Mobile, sélectionnez Mise en route, si vous ne voyez pas l’écran de connexion.
2. Dans le champ URL du serveur, entrez l’adresse de votre Tableau Server. Elle commence par `https://` ou `http://` et se termine avant le symbole `/#`. Par exemple, `https://my-server`.
    
    **Remarque:** si vous omettez `https://` ou `http://` dans votre URL, Tableau Mobile ne tentera que des connexions sécurisées (HTTPS).
    
    HTTP n’est pas utilisé lorsque vous omettez `http://` parce qu’il manque la vérification du serveur et la possibilité d’assurer la confidentialité des communications. Si votre serveur utilise HTTP, vous devez entrer `http://` au début de votre URL pour vous connecter à ce serveur.
    
    Vous pouvez également voir une liste des serveurs personnalisés ajoutés par votre administrateur. Sélectionnez l’un de ces serveurs pour vous connecter.
3. Sélectionnez Connexion au serveur.
    
    Vous êtes dirigé sur l’écran de connexion de votre serveur. Si vous n’êtes pas en mesure de vous connecter, contactez votre administrateur Tableau pour obtenir de l’aide.

### Connectez-vous à Tableau Cloud

1. Dans Tableau Mobile, sélectionnez Mise en route, si vous ne voyez pas l’écran de connexion.
2. Sélectionnez Se connecter à Tableau Cloud.
3. Vous êtes dirigé sur l’écran de connexion de Tableau Cloud. Si vous n’êtes pas en mesure de vous connecter, contactez votre administrateur Tableau pour obtenir de l’aide.

## Modifier les paramètres ou changer de site

1. Sélectionnez l’icône de menu en haut à gauche de l’écran.
2. Sélectionnez Paramètres pour modifier les paramètres par défaut de l’application.
    
    ![Ouverture des paramètres de Tableau Mobile](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/tableau_mobile_settings.gif)
3. Sélectionnez Changer de site, puis sélectionnez le site vers lequel basculer. Si le site vers lequel vous souhaitez basculer n'est pas répertorié, sélectionnez Se déconnecter, puis connectez-vous au nouveau site.
    
    ![Option de menu Changer de site](/tableau/current/fr-ca/mobile/mobile-user/fr-ca/Img/tableau_mobile_site_switch.png)