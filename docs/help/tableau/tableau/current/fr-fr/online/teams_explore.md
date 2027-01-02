---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f502b71f04ab3db1277258cedf1d82f6356a9b93277516de1784ab76d55c28ac
title: Accéder au contenu Tableau dans Microsoft 365
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/fr-fr/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ba18bdf1c134343d81f5b546f5a82d63d38e73019fe53598d6e9fd0f8b61cd9
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Accéder au contenu Tableau dans Microsoft 365

L’application Tableau pour Microsoft 365 est disponible dans Teams, Word et PowerPoint.Avec l’application Teams, vous pouvez interagir avec des vues (visualisations) et des métriques et les partager dans des messages, des canaux et des réunions.Avec les modules complémentaires Word et PowerPoint, vous pouvez ajouter des instantanés d’images de vues et de métriques à vos documents et diapositives et actualiser ces instantanés pour les garder à jour.Avec le module complémentaire Excel, vous pouvez exporter des données depuis des vues Tableau et des sources de données publiées dans une feuille de calcul, les actualiser à la demande et publier des données Excel sur Tableau Cloud.

Pour que l’application Tableau soit disponible dans Microsoft 365, votre administrateur doit la déployer et la connecter à votre site Tableau.Pour plus d’informations sur l’installation de l’application Tableau en tant qu’administrateur, consultez [Configurer l’application Tableau pour Microsoft 365](https://help.tableau.com/current/online/fr-fr/teams_set_up.htm).

Remarque : si vous avez défini la langue dans Tableau ou Microsoft 365 sur une langue prise en charge par Tableau autre que l’anglais (États-Unis), il se peut que des textes non localisés s’affichent en anglais.

## Utiliser l’application Teams

Si votre administrateur n’a pas préinstallé l’application pour vous, mais l’a déployée pour votre organisation, vous pouvez installer l’application vous-même.Pour savoir comment procéder, consultez [Ajouter une application à Microsoft Teams](https://support.microsoft.com/fr-fr/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) dans la documentation Microsoft Teams.

L’application Teams comporte trois onglets : Tableau, Pulse et Configuration.L’onglet Tableau affiche les vues que vous avez ajoutées dans vos favoris.L’onglet Pulse affiche les métriques que vous suivez et un résumé d’insights sur ces métriques.Sachez que l’onglet Pulse n’apparaît que pour les sites Tableau Cloud.L’onglet Configuration vous permet de définir le site que Microsoft Teams vérifie lorsque vous recherchez du contenu et, si vous êtes administrateur de Tableau, d’ajouter et de supprimer des configurations de site.

Si vous n’avez pas de vues favorites ou que vous ne suivez pas de métriques, vous ne verrez aucun contenu dans l’application.Connectez-vous directement à votre site Tableau pour ajouter des vues en tant que favoris et vous abonner à des métriques.Pour plus d’informations, consultez [Marquer les favoris](https://help.tableau.com/current/pro/desktop/fr-fr/favorites.htm) et [S’abonner à des métriques](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#follow-metrics).Bien qu’il soit possible d’ajouter d’autres types de contenu en tant que favoris, aucun de vos contenus favoris, à l’exception des vues, n’apparaît dans l’application Tableau.Si vous souhaitez voir toutes les vues d’un classeur, ajoutez chaque vue individuelle à vos favoris.

### Explorer un contenu dans Teams

Dans l’onglet Tableau ou Pulse, cliquez sur la fiche d’une vue ou d’une métrique pour ouvrir la version interactive complète.La vue ou la métrique interactive vous permet de voir plus de détails sur les données et de filtrer les données en fonction de différentes dimensions ou périodes.

#### Rechercher un contenu

Si vous connaissez le nom d’une vue ou d’une métrique, vous pouvez la rechercher en haut de la boîte de dialogue.Vous pouvez également entrer l’URL d’une vue dans la barre de recherche pour accéder à un contenu spécifique ou à des vues personnalisées.

1. Dans l’onglet Tableau ou Pulse, sélectionnez l’icône de recherche.
    
    ![Point d’entrée dans la recherche de l’application Tableau](/tableau/current/fr-fr/online/fr-fr/Img/teams_app_search.png)
2. Entrez le nom de la vue ou de la métrique.
3. Sélectionnez le bouton Ouvrir en regard du nom de la vue ou de la métrique pour accéder à la version interactive.

#### S’abonner à une métrique

Chaque métrique représente un ensemble unique de filtres.Lorsque vous filtrez une métrique existante, vous créez une nouvelle métrique, s’il n’en n’existe pas déjà une avec cette combinaison de filtres.Abonnez-vous à la nouvelle métrique pour la voir dans votre onglet Pulse et dans votre résumé d’insights.

1. Sur une métrique, sélectionnez l’icône S’abonner (pour vous abonner à cette métrique).
    
    ![Icône S’abonner affichée sur une métrique](/tableau/current/fr-fr/online/fr-fr/Img/teams_app_follow.png)
    
    Vous pouvez annuler l’abonnement à cette métrique en sélectionnant à nouveau le bouton.

#### Partager un contenu

1. Sur une vue ou une métrique, sélectionnez l’icône Partager.
    
    ![Icône Partager](/tableau/current/fr-fr/online/fr-fr/Img/teams_app_share.png)
2. Sélectionnez la personne, le groupe de discussion ou le canal avec qui partager un contenu.
3. Sélectionnez Partager.

#### Changer de site

1. Dans l’onglet Tableau ou Pulse, sélectionnez le nom du site dans le menu fil d’Ariane.Si plusieurs sites sont connectés à l’application Tableau, vous voyez une liste de sites.
    
    ![Options de changement de site](/tableau/current/fr-fr/online/fr-fr/Img/teams_app_switch_site.png)
2. Sélectionnez la site sur lequel vous souhaitez basculer.

### Ajouter un contenu Tableau aux canaux et aux réunions

#### Épingler un contenu dans un onglet de canal

1. Dans le canal où vous souhaitez épingler un contenu Tableau, sélectionnez l’icône + pour ajouter un onglet.
    
    ![Options d’ajout d’onglet de canal](/tableau/current/fr-fr/online/fr-fr/Img/teams_app_channel_tab.png)
2. Dans la liste des applications, sélectionnez l’application Tableau.
3. Sélectionnez le contenu à épingler.Pour épingler une vue personnalisée, sélectionnez le bouton Rechercher et entrez l’URL de la vue.Vous pouvez épingler une vue et jusqu’à cinq métriques par onglet.Pour épingler plus de contenu Tableau, ajoutez un deuxième onglet.
    
    ![Vues et métriques Tableau à épingler](/tableau/current/fr-fr/online/fr-fr/Img/teams_app_pin_content.png)
4. Sélectionnez Enregistrer.
5. Si vous le souhaitez, pour renommer l’onglet, sélectionnez le menu déroulant de l’onglet, puis sélectionnez Renommer.
    
    ![Option Renommer pour l’onglet Tableau](/tableau/current/fr-fr/online/fr-fr/Img/teams_app_rename_tab.png)

#### Ajouter un contenu Tableau à une réunion

Vous devez d’abord créer une réunion, puis ajouter un contenu Tableau.Vous ne pouvez pas ajouter d’applications tierces lors de la création d’une réunion.

1. Dans l’application Calendrier, recherchez la réunion à laquelle vous souhaitez ajouter un contenu Tableau, puis sélectionnez Modifier.
2. Sélectionnez Options supplémentaires.
3. Dans la barre d’outils, sélectionnez Applications.
4. Dans la liste des applications, sélectionnez l’application Tableau.
5. Sélectionnez le contenu à épingler.
6. Sélectionnez Enregistrer.
7. Enregistrez les modifications apportées à la réunion.
8. Après avoir démarré la réunion, sélectionnez l’onglet Tableau.Le contenu Tableau s’ouvre alors dans un panneau latéral visible par vous seul.
9. Sur le panneau latéral, sélectionnez le bouton de partage avec le public.Le contenu devient alors visible pour les autres participants à la réunion.Sachez que le contenu que vous partagez apparaît aux autres tels que vous le voyez, comme pour le partage d’écran.Si la sécurité au niveau des lignes est activée pour les données, tous les participants à la réunion voient votre vue des données.

### Partager un contenu Tableau dans les messages

Si vous connaissez l’URL d’une vue ou d’une métrique, vous pouvez rapidement partager ce contenu en collant l’URL dans un message.L’extension de message Tableau transforme le lien en une fiche affichant le titre du contenu et une image miniature, avec un bouton pour ouvrir la vue interactive complète ou la métrique.Si vous ne connaissez pas l’URL du contenu que vous souhaitez envoyer, vous pouvez rechercher un contenu à partager.

1. Sur un message, sélectionnez l’icône + (Actions et applications).
2. Sélectionnez l’application Tableau.
3. Recherchez sur votre site Tableau la vue ou la métrique que vous souhaitez partager.
4. Sélectionnez la vue ou la métrique.La génération de la fiche de ce contenu prend un certain temps.
    
    ![Fiche Métrique dans un message Teams](/tableau/current/fr-fr/online/fr-fr/Img/teams_app_metric.png)
5. Envoyez le message.

### Recevoir des synthèses et des alertes Tableau Pulse

Si vous suivez des métriques dans Tableau Pulse, vous recevez des synthèses sur ces métriques ainsi que toutes les alertes les concernant.Ces synthèses et alertes sont envoyées dans des messages de conversation depuis l’application Tableau, et ces messages apparaissent également dans l’onglet Activité de l’application Tableau.

Vous configurez vos synthèses Tableau Pulse sur votre site Tableau Cloud, et non dans l’application Teams.La configuration de votre site Tableau s’applique à tous les canaux sur lesquels vous recevez des synthèses.

- Pour trier les métriques dans une synthèse, consultez [Personnaliser votre page d’accueil et vos synthèses](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#Grouping).
- Pour ajuster la fréquence de la synthèse, afficher uniquement les métriques favorites dans une synthèse ou désactiver la synthèse, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#manage-digest).
- Pour désactiver les alertes pour des métriques spécifiques, consultez [Désactiver les alertes pour une métrique](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm#turn-off).

La synthèse contient jusqu’à 10 des métriques que vous suivez.Si vous suivez plus de 10 métriques, accédez à l’onglet Pulse dans l’application Tableau pour voir toutes vos métriques.

## Utiliser les modules complémentaires Word et PowerPoint

Le module complémentaire Tableau apparaît dans l’onglet Accueil de Microsoft Word et PowerPoint.Pour savoir comment accéder à un module complémentaire, consultez [Commencer à utiliser votre complément pour Office](https://support.microsoft.com/fr-fr/office/start-using-your-office-add-in-82e665c4-6700-4b56-a3f3-ef5441996862) dans la documentation Microsoft.Remarque : pour que vous puissiez utiliser l’application Tableau, votre administrateur Microsoft 365 doit d’abord la déployer et la connecter à votre site Tableau.

### Ajouter une visualisation ou une métrique à des documents et des diapositives

Avec le module complémentaire Tableau, vous pouvez ajouter un instantané de visualisation ou de métrique à vos documents et diapositives.Notez que les métriques Tableau Pulse sont disponibles pour Tableau Cloud exclusivement.

Ces images montrent l’heure à laquelle elles ont été ajoutées et l’utilisateur à l’origine de l’ajout, ainsi que les liens des images vers le contenu dans Tableau Cloud ou Tableau Server.L’image est la même pour tous les utilisateurs. Si la sécurité au niveau des lignes est appliquée aux données, l’image montre alors la vue des données spécifique à l’utilisateur qui a ajouté l’image.Si d’autres utilisateurs ouvrent le lien de l’image dans Tableau Cloud ou Tableau Server, ces utilisateurs verront la vue interactive ou la métrique avec application de leurs informations d’identification.

1. Dans l’onglet Accueil, sélectionnez le module complémentaire Tableau.
2. Sélectionnez Insérer une image de visualisation ou Insérer une image Pulse.
    
    ![Insérez des options de visualisation ou de métrique pour le module complémentaire Microsoft 365](/tableau/current/fr-fr/online/fr-fr/Img/microsoft_365_add_in.png)
3. Recherchez le nom de la vue ou de la métrique que vous souhaitez ajouter, ou sélectionnez-la parmi vos vues préférées ou les métriques auxquelles vous êtes abonné.
4. Dans l’aperçu de la vue ou de la métrique, sélectionnez Insérer une image.

Si vous connaissez l’URL du site Tableau pour le contenu que vous souhaitez ajouter, vous pouvez choisir d’insérer un contenu depuis l’URL.

#### Utiliser une vue personnalisée pour afficher des données filtrées

Pour ajouter une vue filtrée des données, insérez une vue personnalisée.

1. Ouvrez la vue dans Tableau Server ou Tableau Cloud.
2. Filtrez la vue pour afficher les données à inclure dans l’instantané, puis créez une vue personnalisée.Pour plus d’informations, consultez [Utiliser les vues personnalisées](https://help.tableau.com/current/server/fr-fr/customview.htm).
3. Ouvrez le module complémentaire Tableau dans Word ou PowerPoint.
4. Sélectionnez Insérer un contenu depuis l’URL, puis collez l’URL de la vue personnalisée.

### Actualiser une visualisation ou une métrique

L’image est un instantané qui est pris au moment où vous l’ajoutez.Si l’image ne représente plus les données les plus récentes, actualisez-la.

1. Dans l’onglet Accueil, sélectionnez le module complémentaire Tableau.
2. Sélectionnez Actualiser les données.Le module complémentaire Tableau identifie toutes les images Tableau dans votre document ou vos diapositives.
3. Sélectionnez le contenu à actualiser, puis l’option Actualiser la sélection.

## Utiliser le module complémentaire Excel

Le module complémentaire Tableau pour Microsoft Excel vous permet de déplacer des données entre Tableau et vos classeurs.Vous pouvez exporter des données depuis des vues Tableau et des sources de données publiées dans une feuille de calcul, les actualiser à la demande et publier des données Excel sur Tableau Cloud.

Le module complémentaire apparaît dans l’onglet Accueil de Microsoft Excel et s’ouvre dans un volet des tâches, tout comme les modules complémentaires Word et PowerPoint.

Remarque : l’importation de données dans Excel et la publication de données Excel sont prises en charge sur Tableau Cloud.La publication sur Tableau Cloud depuis Excel n’est pas prise en charge sur Tableau Server.

Pour commencer, sélectionnez le module complémentaire Tableau dans l’onglet Accueil, choisissez votre site Tableau, puis choisissez d’importer des données depuis Tableau ou d’exporter vos données Excel vers Tableau Cloud.

### Importer des données depuis Tableau

1. Ouvrez Excel et sélectionnez le module complémentaire Tableau dans l’onglet Accueil pour ouvrir le volet des tâches.
2. Choisissez votre site Tableau.
3. Sélectionnez un type de source de données.

Il existe deux chemins d’importation :

Les **importations de sources de données publiées** offrent un générateur de requêtes complet avec des contrôles de sélection et d’agrégation des champs

Les **importations de vues Tableau et d’URL** intègrent les données telles quelles, sans filtrage supplémentaire.

#### Depuis une feuille de calcul ou une vue

1. Recherchez par nom ou collez une URL.
2. Affichez un aperçu des données.
3. Choisissez les lignes à importer.

Les importations sont soumises aux limites standard des feuilles de calcul Excel.Les données au-delà de cette limite sont tronquées.Pour plus d’informations sur les limites des feuilles de calcul Excel, consultez [Spécifications et limites relatives à Excel](https://support.microsoft.com/fr-fr/excel/excel-specifications-and-limits).

Les options de ligne incluent :

- Ajustement auto à la capacité — remplissage jusqu’aux limites standard d’une feuille de calcul Excel.
- N premières lignes
- N dernières lignes

**Remarque** : les tableaux de bord n’exposent que leur première feuille pour l’importation.Pour importer une feuille de calcul spécifique, accédez plutôt directement à cette feuille de calcul.

#### Depuis une URL

1. Collez l’URL et sélectionnez Rechercher.
2. Prévisualisez les données, puis sélectionnez Importer des données depuis Tableau.
3. Sélectionnez OK pour confirmer.

#### Depuis une source de données publiée

1. Vérifiez que la source comporte la balise `Excel`.Seules les sources avec balise s’affichent.
2. Choisissez la source et sélectionnez Créer une nouvelle requête.
3. Choisissez les champs à l’aide du sélecteur de champs (Tout sélectionner ou Ne rien sélectionner).
4. Si vous le souhaitez, sélectionnez Désagréger les données pour obtenir le niveau de détail des lignes.Cette opération peut prendre un certain temps ou entraîner un dépassement de délai, et une fois l’agrégation appliquée, la désagrégation n’est plus disponible.
5. Ajustez les types de champ et l’agrégation selon vos besoins.
6. Sélectionnez Configurer l’importation.
7. Affichez un aperçu, puis sélectionnez Importer des données depuis Tableau.

Les ensembles de champs volumineux peuvent déclencher un avertissement de troncature.Si cela se produit, créez une source de données publiée plus petite contenant uniquement les champs dont vous avez besoin.

#### Gestion des importations volumineuses

Comme les limites standard d’Excel s’appliquent de manière générale, filtrez vos champs dans Tableau, réduisez les champs ou utilisez l’agrégation au lieu des détails au niveau des lignes pour rester dans les limites.

Les mesures reçoivent des agrégations par défaut en fonction de vos sélections dans le sélecteur de champs, à moins que vous ne choisissiez d’abord la désagrégation.

Les ensembles de données volumineux sont actualisés par segments incrémentiels plutôt qu’en une seule requête volumineuse, ce qui évite les dépassements de délai. La progression est visible dans le volet des tâches.Si l’exécution d’une requête demande plus de 30 secondes, une notification s’affiche et le processus se poursuit en arrière-plan.

### Actualiser les données

- Choisissez Mettre à jour les données dans le menu du module complémentaire.
- Sélectionnez les éléments à actualiser.
- Sélectionnez une destination pour les données actualisées.Vous pouvez choisir Actualiser dans une nouvelle feuille ou Actualiser dans la feuille actuelle, ce qui remplace vos données.
- Sélectionnez Actualiser les données.

Le résultat de chaque actualisation (utilisateur, horodatage et état) s’affiche dans le volet des tâches du module complémentaire.

### Exporter des données Excel vers Tableau Cloud

L’exportation de données Excel vers Tableau Cloud s’appuie sur l’API Explorateur dans Tableau pour précharger une session de création Web avec les données de votre feuille de calcul.

1. Ouvrez le module complémentaire dans Excel.
2. Choisissez votre site Tableau Cloud.
3. Sélectionnez Exporter les données
4. Sélectionnez les feuilles à exporter, puis sélectionnez Exporter vers Tableau Cloud.
5. Pour terminer le processus d’exportation, vérifiez les données dans Tableau Cloud en sélectionnant Afficher des données sur Tableau Cloud.
6. Dans Tableau Cloud, sélectionnez Publier pour enregistrer votre nouveau classeur.

**Remarque** : les tableaux croisés dynamiques, les cellules fusionnées et les images d’Excel ne sont pas compatibles avec Tableau Cloud.Le contenu incompatible est grisé et bloque l’exportation jusqu’à ce que vous le supprimiez.

#### Considérations relatives au partage

Le partage d’un classeur incluant un contenu Tableau intégré ne transmet pas les autorisations Tableau.Chaque utilisateur qui souhaite actualiser des images Tableau ou réimporter des données doit disposer des autorisations appropriées sur la source de données ou la vue concernée.Les autorisations de données Tableau sous-jacentes s’appliquent toujours, que le classeur ait été partagé ou non.