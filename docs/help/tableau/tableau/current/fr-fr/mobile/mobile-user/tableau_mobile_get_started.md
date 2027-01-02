---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11daec5337f44a422019688a37bf407cde7ccb5b6cfd60da3231499c1ddd1f60
title: Prise en main de Tableau Mobile
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3663b3c563f9dddbf266806eed690d52da1bfda22e5e953217262892886cc9f7
description: "Conseil : vous souhaitez déployer Tableau Mobile pour votre entreprise ?Consultez le Guide de déploiement de Tableau Mobile"
---
[Passer au contenu principal](#main-content)

# Prise en main de Tableau Mobile

> [!TIP]
> 
> **Conseil :** vous souhaitez déployer Tableau Mobile pour votre entreprise ?Consultez le [Guide de déploiement de Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/fr-fr/admin_mobile_intro.htm).

## Notes de version

### Ajouté en octobre 2026

#### Contrôler Tableau Mobile à la voix

Vous pouvez désormais utiliser des commandes vocales pour parcourir le contenu Tableau et consulter les notifications et les alertes.Ces commandes sont actuellement disponibles uniquement pour iOS.Pour utiliser ces commandes, activez d’abord VoiceOver pour iOS.Pour obtenir la liste complète des commandes vocales, consultez [Navigation à l’aide de commandes vocales (iOS uniquement)](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_explore.htm#voice).

**Avertissement :** la mise à niveau vers iOS 27 peut vous empêcher de vous connecter à Tableau Server ou Tableau Cloud.Pour plus d’informations, consultez [La connexion à Tableau Mobile peut échouer sur iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1).

### Ajouté en août 2026

#### Comprendre les graphiques de métriques avec les résumés de lecteur d’écran

Avec le paramètre Résumés IA pour les lecteurs d’écran, Tableau Mobile utilise les capacités IA de votre appareil pour générer une description des graphiques sparkline pour les métriques Tableau Pulse.La description inclut des détails clés sur les éléments visuels du graphique afin que vous puissiez comprendre vos données tout en utilisant VoiceOver sur iOS ou TalkBack sur Android.Aucune de vos données n’est envoyée au fournisseur d’IA.Ces descriptions sont cryptées et stockées en toute sécurité sur votre appareil.Pour savoir comment ajuster les paramètres pour Tableau Mobile, consultez [Modifier les paramètres d’application ou changer de site](#Change).

#### Préparation à la suppression de l’application Tableau Mobile pour Workspace ONE

L’application Tableau Mobile pour Workspace ONE destinée aux systèmes de gestion des applications mobiles est supprimée.Si vous utilisez l’application Tableau Mobile pour Workspace ONE, contactez votre administrateur afin d’obtenir de l’aide pour la transition vers une autre application.Pour plus d’informations sur la suppression de l’application, consultez [Déployer l’application avec la gestion des applications mobiles](https://help.tableau.com/current/mobile/mobile-admin/fr-fr/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management).

### Ajouté en juillet 2026

#### Voir vos métriques en mode Foncé

L’onglet Tableau Pulse utilise désormais le thème que vous avez défini pour Tableau Mobile.Vous pouvez modifier votre thème dans les paramètres de Tableau Mobile.

1. Sélectionnez l’icône de menu (☰) en haut à gauche de l’écran.
2. Sélectionnez Paramètres.
3. Sous Thème, sélectionnez Mode Foncé.

![Onglet Pulse avec des métriques en mode Foncé](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_dark_mode_mobile.png)

#### Examiner les détails des données

Vous pouvez désormais accéder aux détails des données sur Tableau Mobile.Les détails des données contiennent des informations sur la source de données et les champs utilisés par une vue, ainsi que les informations d’utilisation de cette vue.Pour accéder aux détails des données, dans une vue, sélectionnez l’option Actions (⋯), puis sélectionnez Afficher les détails des données.

Les détails des données font partie de Tableau Catalog.Pour afficher les détails des données, votre licence Tableau doit inclure Data Management et votre administrateur doit activer Tableau Catalog pour votre site.Pour plus d’informations, consultez [À propos de Tableau Catalog](https://help.tableau.com/current/online/fr-fr/dm_catalog_overview.htm).

![Option de menu Détails des données sur un tableau de bord](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_data_details1.png)![Détails des données montrant des vues de la feuille](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_data_details2.png)

#### Synchroniser vos métriques lorsque votre appareil est verrouillé (iOS uniquement)

Activez le nouveau paramètre Tableau Mobile pour l’accès au système afin que le widget Métrique Pulse se synchronise avec vos données même lorsque votre appareil est verrouillé.Si vous n’activez pas ce paramètre, le widget ne peut se synchroniser que lorsque votre appareil est déverrouillé.Pour plus d’informations sur le widget, consultez [Configurer le widget Tableau pour afficher les métriques sur votre écran d’accueil](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#widget).

Les administrateurs peuvent appliquer ce paramètre à l’aide du paramètre `DisableSystemAccessWhenLocked` AppConfig.Pour plus d’informations, consultez [Personnaliser Tableau Mobile avec AppConfig](https://help.tableau.com/current/mobile/mobile-admin/fr-fr/admin_mobile_ace.htm).

Ce paramètre concerne les appareils iOS.Les appareils Android peuvent se synchroniser avec vos données lorsqu’ils sont verrouillés sans configuration supplémentaire.

1. Sélectionnez l’icône de menu (☰) en haut à gauche de l’écran.
2. Sélectionnez Options de widget.
3. Sélectionnez l’icône de paramètres en haut à droite de l’écran.
4. Activez le bouton bascule Accès système.

![Paramètre Accès système sur l’écran des paramètres du widget](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_system_access.png)

### Ajouté en mai 2026

#### Balayer pour passer d’une feuille à l’autre dans un classeur

Sur un classeur comportant plusieurs feuilles, vous pouvez désormais utiliser trois doigts pour balayer et passer d’une feuille à l’autre.Si vous souhaitez passer à une feuille spécifique, vous pouvez continuer d’utiliser l’icône des vues dans l’en-tête pour sélectionner cette feuille.

![Balayer pour passer d’une feuille à l’autre dans le classeur Hypermarché](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_switch_sheets.gif)

### Ajouté en avril 2026

#### Surveiller les métriques Pulse sur votre écran d’accueil

Pour surveiller de plus près vos métriques Pulse préférées, ajoutez le widget Tableau à votre écran d’accueil.Pour que le widget affiche les métriques Pulse, vous devrez ajouter des métriques en tant que favoris et ajuster les paramètres de l’application afin que le widget puisse accéder à vos données.Pour savoir comment configurer les paramètres et sélectionner les métriques pour le widget, consultez [Configurer le widget Tableau pour afficher les métriques sur votre écran d’accueil](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#widget).

![Widget affichant des mesures pour le temps de conversation et d’attente](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_widget.png)

### Ajouté en janvier 2026

#### Désactiver les alertes pour une métrique

Vous recevez une alerte lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable ou présente une nouvelle tendance défavorable.Si vous ne souhaitez pas recevoir d’alertes pour une métrique spécifique, désactivez les alertes pour cette métrique.Pour désactiver les alertes, sélectionnez le menu Actions (⋯) pour cette métrique, puis sélectionnez Désactiver les alertes.Sinon, faites glisser votre doigt vers la gauche sur une alerte, puis sélectionnez Désactiver.

![Balayez l’écran vers la gauche pour désactiver l’alerte.](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_turn_off_alert.png)

Pour voir la liste des métriques pour lesquelles vous avez désactivé les alertes, sélectionnez l’icône d’alertes en haut à droite de l’écran d’accueil de Pulse, puis sélectionnez l’onglet Alertes désactivées.Si vous décidez que vous souhaitez à nouveau recevoir des alertes, balayez l’écran vers la gauche sur une métrique, puis sélectionnez Activer.

### Ajouté en novembre 2025

#### Recevoir des notifications « push » pour les changements importants intervenus dans vos métriques

Tableau Mobile vous envoie désormais des alertes sous forme de notifications push lorsqu’il détecte des changements défavorables dans les métriques que vous suivez.Ces alertes se déclenchent lorsqu’une métrique franchit une plage de seuil défavorable et qu’une nouvelle tendance défavorable est détectée.Appuyez sur une alerte pour en savoir plus sur les changements intervenus dans vos données.

![Notification mobile en cas de tendance défavorable](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_push_notification.png)

Pour recevoir des notifications push, vous devez activer les notifications pour l’application Tableau sur votre appareil.Vous recevez ces notifications même si l’application Tableau Mobile est fermée, tant que les notifications sont activées.Si vous avez un appareil Android, lorsque vous installez l’application Tableau, ces notifications sont désactivées par défaut.

##### Activer les notifications sur Android

1. Sur votre appareil Android, accédez à Paramètres > Notifications > Notifications d’application.
2. Dans le menu, sélectionnez Toutes les applications.
3. Sélectionnez Tableau.
4. Sous Catégories de notification, sélectionnez Afficher les catégories inutilisées.
5. Sélectionnez Autre.
6. Assurez-vous que le bouton-bascule Tableau Pulse est activé.

##### Activer les notifications sur iOS

1. Sur votre appareil iOS, accédez à Paramètres > Notifications.
2. Sélectionnez Tableau.
3. Assurez-vous que le bouton-bascule Autoriser les notifications est activé.

### Ajouté en août 2025

#### Explorer les recommandations de Tableau Pulse

Consultez la section Recommandations dans l’onglet Pulse pour explorer les métriques de tendances.Pour accéder à un écran contenant plus de recommandations, sélectionnez l’en-tête de recommandations.Sur les sites sur lesquels une édition sous licence Tableau+ est déployée, vous voyez également les questions recommandées à poser avec la fonction Q&R avancé.Pour plus d’informations sur la visibilité de ces recommandations, consultez [Masquer et afficher les recommandations Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#pulse-recommendations).

![Recommandations de métriques Tableau Pulse](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_recommendations.png)

#### Accéder facilement aux visualisations connectées à Snowflake

Pour les visualisations qui vous invitent à vous connecter à une source de données Snowflake, Tableau Mobile gère désormais l’authentification dans l’application, de sorte que vous n’avez pas besoin d’ouvrir un navigateur pour vous authentifier.Pour plus d’informations sur la configuration d’une connexion Snowflake, consultez [Configurer OAuth pour les connexions Snowflake](https://help.tableau.com/current/pro/desktop/fr-fr/snowflake_oauth.htm).

### Ajouté en mai 2025

#### Ajouter et supprimer des abonnés à des métriques

Vous pouvez désormais gérer les abonnés à des métriques dans l’onglet Pulse de Tableau Mobile.Auparavant, vous pouviez suivre ou arrêter les métriques vous-même, mais vous ne pouviez pas ajouter d’autres personnes en tant qu’abonnés.

Lorsque vous modifiez les filtres d’une métrique Tableau Pulse existante, vous créez une nouvelle métrique avec cet ensemble de filtres, s’il n’en existe pas déjà un.Les abonnés à la métrique précédente ne sont pas reportés sur la nouvelle métrique.Ajoutez des abonnés afin que d’autres personnes puissent suivre la nouvelle métrique.Pour plus d’informations, consultez [Gérer les abonnés](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#followers).

### Ajouté en avril 2025

#### Désactiver les métriques dans votre résumé d’insights

Tableau Pulse affiche un résumé d’insights en haut de l’onglet pour mettre en évidence les insights clés des métriques que vous suivez.Si vous ne souhaitez pas que Tableau Pulse inclue des informations sur des métriques spécifiques dans ce résumé, vous pouvez désactiver ces métriques.Les métriques désactivées apparaissent toujours dans la section des métriques suivies et dans les synthèses, et vous pouvez les réactiver à tout moment.

Pour désactiver une métrique, dans l’onglet Tableau Pulse, appuyez sur le menu Actions (...) de la métrique, puis sélectionnez Désactiver dans le résumé d’insights.La métrique sera désactivée lors de la prochaine actualisation du résumé d’insights.Cette modification s’applique aux résumés d’insights dans vos synthèses par e-mail et Slack, ainsi qu’aux résumés affichés sur Tableau Mobile et Tableau Cloud.Pour plus d’informations, consultez [Personnaliser votre page d’accueil et vos synthèses](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#Grouping).

![Option de désactivation de métrique](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_muting.png)

#### Ajuster les filtres de métriques

Vous pouvez désormais filtrer les métriques Tableau Pulse par dimension.Auparavant, vous pouviez afficher ces filtres sur Tableau Mobile, mais vous ne pouviez pas les ajuster.Pour plus d’informations, consultez [Ajuster les filtres de métriques](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#time-filter).

![Ajustement des filtres de métriques](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_filters.png)

### Ajouté en mars 2025

#### Recevoir des alertes pour les nouvelles tendances défavorables

Si Tableau Pulse détecte une nouvelle tendance défavorable dans les données d’une métrique que vous suivez, vous recevez une notification sur votre appareil mobile.Pour plus d’informations, consultez [Recevoir des alertes concernant les insights Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm).

![Nouvelle notification de tendance défavorable de Tableau Pulse](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_alert.png)

#### Découvrir des insights supplémentaires grâce à la fonctionnalité Q&R avancé (Découverte) (Tableau+, en anglais uniquement)

La fonctionnalité Q&R avancé (Découverte) facilite l’exploration des insights dans des groupes de métriques critiques pour l’entreprise, puis permet de les approfondir dans la page Découverte.Du fait qu’elle est optimisée par IA dans Tableau, vous pouvez poser des questions avec vos propres mots pour obtenir des réponses sur vos données.

Lorsque les métriques de Tableau Pulse sont regroupées par source de données, définition ou plage de temps, la fonctionnalité Découverte utilise un algorithme statistique pour examiner les métriques regroupées et révéler des insights pertinents, intéressants et méritant d’être examinés.

La fonctionnalité Q&R avancé (Découverte) est disponible en tant que fonctionnalité premium de Tableau.Pour accéder à la fonctionnalité Q&R avancé (Découverte) sur Tableau Mobile, sélectionnez Explorer plus sur un groupe de métriques.Pour plus d’informations, consultez [Poser des questions et découvrir des insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm).

![Fonctionnalité Q&R avancé de Tableau Pulse](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_discover.png)

### Ajouté en décembre 2024

#### Voir un plus grand nombre de métriques Pulse sur votre téléphone

Une disposition remaniée pour l’onglet Pulse permet d’afficher un plus grand nombre de métriques à l’écran afin de vous fournir rapidement un aperçu de vos données.Cette disposition compacte est disponible pour les téléphones.

![Onglet Pulse de Tableau Mobile affichant 5 métriques](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Ajouté en octobre 2024

#### Basculer entre les sites Tableau Cloud

Le sélecteur de site est désormais disponible pour les utilisateurs qui sont membres de plusieurs sites Tableau Cloud.Pour savoir comment changer de site, consultez [Modifier les paramètres d’application ou changer de site](#Change).Pour savoir comment changer plus facilement de site entre ceux que vous administrez, consultez [Faciliter le changement de site pour les utilisateurs sur Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/fr-fr/admin_mobile_sso.htm#switch).

### Ajouté en septembre 2024

#### Personnaliser l’onglet Pulse (Tableau+ uniquement)

Vous pouvez désormais personnaliser l’onglet Pulse en triant et en regroupant les métriques pour trouver facilement celles qui sont les plus importantes pour vous.Pour plus d’informations, consultez [Personnaliser l’onglet Pulse](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#sort).

### Ajouté en juillet 2024

#### Définir Pulse comme votre page de démarrage

Vous pouvez désormais définir l’onglet Pulse, Explorer ou Accueil comme page de démarrage dans Tableau Mobile.Pour plus d’informations, consultez [Configurer votre page de démarrage](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_explore.htm#start).

#### Modifier le filtre temporel sur les métriques

Lorsque vous consultez une métrique à laquelle vous êtes abonné, vous pouvez désormais ajuster le filtre temporel pour voir les données de différentes périodes.Pour plus d’informations, consultez [Ajuster les filtres de métriques](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#time-filter).

### Ajouté en juin 2024

#### Rappel Tableau Pulse

Avez-vous déjà oublié de vérifier vos données ?Tableau Mobile envoie désormais un rappel lorsque vous n’avez pas ouvert Tableau Pulse récemment, pour vous éviter de passer à côté d’un insight.Vous pouvez activer ou désactiver ce rappel en ajustant les paramètres de notification de votre appareil pour Tableau Mobile.

Ajouté en mars 2024

#### Suivre vos données et découvrir des insights avec Tableau Pulse

Tableau Pulse est disponible pour tous les sites Tableau Cloud.Sur Tableau Mobile, vous verrez les métriques Tableau Pulse que vous suivez, vous donnant accès à des insights personnalisés lorsque vous êtes en déplacement.Pour plus d’informations, consultez la section [Rester à jour avec vos métriques Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#pulse).Notez que, pour que vous puissez accéder à Tableau Pulse sur Tableau Mobile, votre administrateur doit activer Tableau Pulse pour votre site.

Ajouté en janvier 2024

#### Essayez la version bêta de Tableau Pulse

Tableau Pulse est désormais disponible en version bêta pour Tableau Mobile.Avec Tableau Pulse, vous pouvez suivre les métriques auxquelles vous êtes abonné, découvrir des informations et obtenir des réponses aux questions sur vos données.Pour plus d’informations, consultez la section [Rester à jour avec vos métriques Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#pulse).

Ajouté en mars 2023

#### Activer le mode sombre pour votre thème

Nous avons ajouté un nouveau thème en mode sombre à Tableau Mobile.Pour activer le mode sombre, sélectionnez Paramètres > Thème.Choisissez parmi les paramètres par défaut du système, qui respecteront vos préférences pour le mode sombre s’ils sont définis au niveau du système, en mode clair et en mode sombre.

![Paramètres des thèmes](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_dark_mode.png)

#### Interagir avec les données sous-jacentes

Lorsque vous affichez les données sous-jacentes d’une visualisation dans Tableau Mobile, vous obtenez désormais une table interactive que vous pouvez filtrer par champ.Pour afficher les données sous-jacentes, à partir des actions (…) sur une vue, sélectionnez Télécharger > Données.

Les options pour Afficher les données sur Tableau Mobile sont les mêmes que celles de Tableau Cloud ou Tableau Server mais optimisées pour un écran mobile.Vous devez être connecté à Tableau Cloud ou Tableau Server version 2023.1 ou ultérieure pour voir la nouvelle expérience d’affichage des données.Pour plus d’informations sur les données affichées par Afficher les données et sur la façon de les personnaliser, voir [Afficher les données sous-jacentes](https://help.tableau.com/current/pro/desktop/fr-fr/inspectdata_viewdata.htm).

Ajouté en octobre 2022

#### Ouvrir les liens plus rapidement

Désormais, lorsque vous ouvrez un lien vers une vue ou une métrique, vous voyez automatiquement l’option de connexion au site pertinent avant d’être dirigé vers le contenu.Auparavant, si vous n’étiez pas connecté, une erreur s’affichait et vous deviez vous connecter manuellement au site.Pour plus d’informations, consultez [Ouvrir des liens externes vers des vues et des métriques](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#deep-links).

## À propos de Tableau Mobile

Tableau Mobile est l’application complémentaire de Tableau Cloud et Tableau Server qui vous permet d’accéder à votre site Tableau où que vous soyez.Disponible pour Android et iOS, Tableau Mobile vous permet d’interagir avec le contenu de votre site et d’accéder aux enseignements des données, même si vous êtes hors ligne.

![Écran d’accueil mobile](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_home.png)

Tableau Mobile permet d’afficher des visualisations mais pas de les créer.Pour créer une visualisation, utilisez Tableau Cloud ou Tableau Server dans un navigateur Web.

### Obtenir Tableau Mobile

[![Obtention sur Google Play](https://help.tableau.com/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![Téléchargement sur l’App Store](https://help.tableau.com/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

Consultez [Caractéristiques techniques de Tableau Mobile](https://www.tableau.com/fr-fr/products/techspecs#mobile) pour voir les exigences du système d’exploitation et de la version Tableau.

## Connexion

Pour utiliser Tableau Mobile, vous devez vous connecter à un compte sur Tableau Server ou Tableau Cloud.Si vous n’avez pas de compte, vous pouvez vous [inscrire à une version d’évaluation de Tableau Cloud](https://www.tableau.com/fr-fr/products/cloud-bi).

Avant de vous connecter, vérifiez que vous êtes connecté à votre VPN d’entreprise, si nécessaire.Si vous rencontrez des difficultés répétées à vous connecter, contactez votre administrateur Tableau.La façon dont vous vous authentifiez peut varier selon votre environnement Tableau.

### Tableau Server versus Tableau Cloud

À l’aide d’un navigateur Web, visitez votre site Tableau.Pour déterminer si vous utilisez Tableau Server ou Tableau Cloud, comparez l’URL de la barre d’adresse aux exemples suivants.

- Un site sur Tableau Server : `https://my-server/#/site/my-site/home`
- Un site sur Tableau Cloud : `https://10az.online.tableau.com/#/site/my-site/home`

Vous ne pouvez pas vous connecter à Tableau Public (https://public.tableau.com) avec l’application Tableau Mobile.Vous pouvez par contre visiter le [site Web de Tableau Public](https://public.tableau.com) à l’aide d’un navigateur mobile.

### Connexion à Tableau Server

1. Dans Tableau Mobile, sélectionnez Mise en route, si vous ne voyez pas l’écran de connexion.
2. Dans le champ URL du serveur, entrez l’URL de votre instance Tableau Server.Elle commence par `https://` ou `http://` et se termine avant le symbole `/#`.Par exemple, `https://my-server`.
    
    **Remarque :** si vous omettez `https://` ou `http://` dans votre URL, Tableau Mobile ne tentera que des connexions sécurisées (HTTPS).
    
    HTTP n’est pas utilisé lorsque vous omettez `http://` parce qu’il manque la vérification du serveur et la possibilité d’assurer la confidentialité des communications.Si votre serveur utilise HTTP, vous devez entrer `http://` au début de votre URL pour vous connecter à ce serveur.
    
    Vous pouvez également voir une liste des serveurs personnalisés ajoutés par votre administrateur.Sélectionnez l’un de ces serveurs pour vous connecter.
3. Sélectionnez Connexion au serveur.
    
    Vous êtes dirigé sur l’écran de connexion de votre serveur.Si vous n’êtes pas en mesure de vous connecter, contactez votre administrateur Tableau pour obtenir de l’aide.

### Connexion à Tableau Cloud

1. Dans Tableau Mobile, sélectionnez Mise en route, si vous ne voyez pas l’écran de connexion.
2. Sélectionnez Connexion à Tableau Cloud.
3. Vous êtes dirigé sur l’écran de connexion de Tableau Cloud.Si vous n’êtes pas en mesure de vous connecter, contactez votre administrateur Tableau pour obtenir de l’aide.

## Modifier les paramètres d’application ou changer de site

1. Sélectionnez votre icône de menu en haut à gauche de la page.
2. Sélectionnez Paramètres pour modifier les paramètres par défaut de l’application.
    
    ![Ouverture des paramètres de Tableau Mobile](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/tableau_mobile_settings.gif)
3. Sélectionnez Changer de site, puis sélectionnez le site vers lequel basculer.Si le site vers lequel vous souhaitez basculer n’est pas répertorié, sélectionnez Déconnexion, puis connectez-vous au nouveau site.
    
    ![Option de menu Changer de site](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/tableau_mobile_site_switch.png)