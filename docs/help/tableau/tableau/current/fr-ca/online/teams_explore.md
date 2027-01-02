---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c46b566c6a95d7c3e048affb007e830281575b24836e284d7f472162d8e0c536
title: Accéder au contenu Tableau dans Microsoft 365
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/fr-ca/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: daf2b0172656369f162b756b49156f66b1a4f0cad44ea30f2f6eda0f75f7370f
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Accéder au contenu Tableau dans Microsoft 365

L’application Tableau pour Microsoft 365 est disponible dans Teams, Word et PowerPoint.L’application Teams vous permet d’interagir avec des vues (visualisations) et des métriques et de les partager par le biais de messages, de canaux et lors de réunions.Les modules complémentaires Word et PowerPoint vous permettent d’ajouter des instantanés d’images de vues et de métriques à vos documents et diapositives, et d’actualiser ces instantanés pour les garder à jour.Le module complémentaire Excel vous permet d’exporter dans une feuille de calcul les données de vues Tableau et de sources de données publiées, de les actualiser sur demande, puis de publier des données Excel dans Tableau Cloud.

Pour que l’application Tableau soit disponible dans Microsoft 365, votre administrateur doit la déployer et la connecter à votre site Tableau.Pour plus d’informations sur l’installation de l’application Tableau en tant qu’administrateur, consultez [Configurer l’application Tableau pour Microsoft 365](https://help.tableau.com/current/online/fr-ca/teams_set_up.htm).

Remarque : Si vous avez défini la langue dans Tableau ou Microsoft 365 sur une langue prise en charge par Tableau autre que l’anglais (États-Unis), vous pouvez voir du texte en anglais qui n’est pas localisé.

## Utiliser l’application Teams

Si votre administrateur n’a pas préinstallé l’application pour vous, mais l’a déployée pour votre organisation, vous pouvez installer l’application vous-même.Pour savoir comment faire, consultez [Ajouter une application à Microsoft Teams](https://support.microsoft.com/fr-ca/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) dans la documentation de Microsoft Teams.

L’application Teams comporte trois onglets : Tableau, Pulse et Configuration.L’onglet Tableau affiche les vues que vous avez ajoutées à vos favoris.L’onglet Pulse affiche les métriques que vous suivez ainsi qu’un résumé des découvertes sur ces métriques.Sachez que l’onglet Pulse n’apparaît que pour les sites Tableau Cloud.L’onglet Configuration vous permet de définir le site que Microsoft Teams vérifie lorsque vous recherchez du contenu et, si vous êtes administrateur de Tableau, d’ajouter et de supprimer des configurations de site.

Si vous n’avez pas ajouté de vues à vos favoris ni de métriques suivies, vous ne verrez aucun contenu dans l’application.Connectez-vous directement à votre site Tableau pour ajouter des vues à vos favoris et suivre des métriques.Pour plus d’informations, consultez [Marquer les favoris](https://help.tableau.com/current/pro/desktop/fr-ca/favorites.htm) et [Suivre les métriques](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#follow-metrics).Bien qu’il soit possible d’ajouter d’autres types de contenu à vos favoris, seules les vues ajoutées que vous avez mises en favoris apparaissent dans l’application Tableau.Si vous souhaitez voir toutes les vues d’un classeur, ajoutez chaque vue individuelle à vos favoris.

### Explorer le contenu dans Teams

Dans l’onglet Tableau ou Pulse, cliquez sur la fiche d’une vue ou d’une métrique pour ouvrir la version entièrement interactive.La vue ou la mesure interactive vous permet de voir plus d’informations sur les données et de filtrer les données en fonction de différentes dimensions ou périodes.

#### Rechercher du contenu

Si vous connaissez le nom d’une vue ou d’une métrique, vous pouvez la rechercher dans l’application Tableau.Vous pouvez également entrer l’URL d’une vue dans la barre de recherche pour accéder à un contenu spécifique ou à des vues personnalisées.

1. Dans l’onglet Tableau ou Pulse, sélectionnez l’icône de Recherche.
    
    ![Point d’entrée de la recherche dans l’application Tableau](/tableau/current/fr-ca/online/fr-ca/Img/teams_app_search.png)
2. Entrez le nom de la vue ou de la métrique.
3. Sélectionnez le bouton « Ouvrir » situé à côté du nom de la vue ou de la métrique pour accéder à sa version interactive.

#### Suivre une métrique

Chaque métrique représente un ensemble unique de filtres.Lorsque vous filtrez une métrique existante, si aucune métrique n’existe déjà avec cette combinaison de filtres, vous créez une nouvelle métrique.Suivez la nouvelle métrique pour la voir dans votre onglet Pulse et dans votre résumé des connaissances.

1. Sur une métrique, sélectionnez l’icône Suivre (S’abonner à cette métrique).
    
    ![Icône « Suivre » sur une métrique](/tableau/current/fr-ca/online/fr-ca/Img/teams_app_follow.png)
    
    Vous pouvez annuler le suivi de cette métrique en cliquant à nouveau le bouton.

#### Partager du contenu

1. Sélectionnez l’icône « Partager » sur une vue ou une métrique.
    
    ![Icône Partager](/tableau/current/fr-ca/online/fr-ca/Img/teams_app_share.png)
2. Sélectionnez la personne, le groupe de discussion ou le réseau avec lequel vous souhaitez partager.
3. Sélectionnez Partager.

#### Changer de site

1. Dans l’onglet Tableau ou Pulse, sélectionnez le nom du site dans le fil d’Ariane.Si plusieurs sites sont connectés à l’application Tableau, la liste des sites apparaît.
    
    ![Option de changement de site](/tableau/current/fr-ca/online/fr-ca/Img/teams_app_switch_site.png)
2. Sélectionnez le site auquel vous voulez passer.

### Ajouter du contenu Tableau à des réseaux et à des réunions

#### Épingler du contenu dans un onglet de réseau

1. Dans le réseau où vous souhaitez épingler du contenu Tableau, sélectionnez l’icône + pour ajouter un onglet.
    
    ![Options de l’onglet Ajouter un réseau](/tableau/current/fr-ca/online/fr-ca/Img/teams_app_channel_tab.png)
2. Dans la liste des applications, sélectionnez l’application Tableau.
3. Sélectionnez le contenu à épingler.Pour épingler une vue personnalisée, sélectionnez le bouton « Rechercher » et entrez l’URL de la vue.Vous pouvez épingler une vue et jusqu’à cinq métriques par onglet.Pour épingler davantage de contenu Tableau, ajoutez un deuxième onglet.
    
    ![Vues et métriques Tableau à épingler](/tableau/current/fr-ca/online/fr-ca/Img/teams_app_pin_content.png)
4. Sélectionnez Enregistrer.
5. Si vous souhaitez renommer l’onglet, sélectionnez le menu déroulant de l’onglet, puis sélectionnez Renommer.
    
    ![Option Renommer pour l’onglet Tableau](/tableau/current/fr-ca/online/fr-ca/Img/teams_app_rename_tab.png)

#### Ajouter du contenu Tableau à une réunion

Vous devez d’abord créer une réunion, puis y ajouter du contenu Tableau.Vous ne pouvez pas ajouter d’applications tierces lors de la création d’une réunion.

1. Dans l’application Calendrier, recherchez la réunion à laquelle vous souhaitez ajouter du contenu Tableau, puis sélectionnez Modifier.
2. Sélectionnez Plus d’options.
3. Dans la barre d’outils, sélectionnez Applications.
4. Dans la liste des applications, sélectionnez l’application Tableau.
5. Sélectionnez le contenu à épingler.
6. Sélectionnez Enregistrer.
7. Enregistrez les modifications apportées à la réunion.
8. Après avoir démarré la réunion, sélectionnez l’onglet Tableau.Le contenu Tableau s’ouvre alors dans un panneau latéral visible par vous seul.
9. Sur le panneau latéral, sélectionnez le bouton « Partager à la phase ».Le contenu devient alors visible pour les autres participants de la réunion.Sachez que le contenu que vous partagez apparaît aux autres tels que vous le voyez, comme avec le partage d’écran.Si la sécurité est définie au niveau des lignes sur les données, tous les participants à la réunion voient votre vue des données.

### Partager du contenu Tableau dans des messages

Si vous connaissez l’URL d’une vue ou d’une métrique, vous pouvez rapidement partager ce contenu en collant l’URL dans un message.L’extension de message Tableau transforme le lien en une fiche présentant le titre du contenu ainsi qu’une miniature, avec un bouton pour ouvrir la vue interactive complète ou la métrique.Si vous ne connaissez pas l’URL du contenu que vous souhaitez envoyer, vous pouvez rechercher du contenu à partager.

1. Sur un message, sélectionnez l’icône + (Actions et applications).
2. Sélectionnez l’application Tableau.
3. Recherchez sur votre site Tableau la vue ou la métrique que vous souhaitez partager.
4. Sélectionnez la vue ou la métrique.La génération de la fiche de ce contenu prendra un certain temps.
    
    ![Fiche de métrique dans un message Teams](/tableau/current/fr-ca/online/fr-ca/Img/teams_app_metric.png)
5. Envoyez le message.

### Recevoir des synthèses et des alertes Tableau Pulse

Si vous suivez des métriques dans Tableau Pulse, vous recevez des synthèses sur ces métriques, ainsi que toutes les alertes les concernant.Ces synthèses et alertes sont envoyées sous forme de messages de clavardage par l’application Tableau. Ces messages apparaissent également dans l’onglet Activité de l’application Tableau.

Vous configurez vos synthèses Tableau Pulse sur votre site Tableau Cloud, et non dans l’application Teams.La configuration de votre site Tableau s’applique à tous les canaux sur lesquels vous recevez des synthèses.

- Pour trier les métriques dans une synthèse, consultez [Personnaliser votre page d’accueil et vos synthèses](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#Grouping).
- Pour modifier la fréquence de la synthèse, n’y afficher que vos métriques préférées ou désactiver la synthèse, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#manage-digest).
- Pour désactiver les alertes pour certaines métriques, consultez [Désactiver les alertes pour une métrique](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm#turn-off).

La synthèse contient jusqu’à 10 des métriques que vous suivez.Si vous suivez plus de 10 métriques, accédez à l’onglet Pulse dans l’application Tableau pour voir toutes vos métriques.

## Utiliser les modules complémentaires Word et PowerPoint

Le module complémentaire Tableau apparaît dans l’onglet Accueil de Microsoft Word et PowerPoint.Pour savoir comment accéder à un module complémentaire, consultez [Commencer à utiliser votre complément Office](https://support.microsoft.com/fr-fr/office/commencer-%C3%A0-utiliser-votre-compl%C3%A9ment-office-82e665c4-6700-4b56-a3f3-ef5441996862) dans la documentation de Microsoft.Veuillez noter que pour que l’application Tableau soit disponible, votre administrateur Microsoft 365 doit d’abord la déployer et la connecter à un site Tableau.

### Ajouter une visualisation ou une métrique à des documents et des diapositives

Le module complémentaire Tableau vous permet d’ajouter un instantané d’une visualisation ou d’une métrique à vos documents et diapositives.Veuillez noter que les métriques Tableau Pulse ne sont disponibles que pour Tableau Cloud.

Ces images montrent l’heure à laquelle elles ont été ajoutées et l’utilisateur qui les a ajoutées, et les images sont liées au contenu dans Tableau Cloud ou Tableau Server.L’image est la même pour tous les utilisateurs, donc si une sécurité au niveau des lignes est appliquée aux données, l’image montre la vue des données spécifique à l’utilisateur qui a ajouté l’image.Si d’autres utilisateurs ouvrent le lien de l’image dans Tableau Cloud ou Tableau Server, ces utilisateurs verront la vue interactive ou la métrique avec leurs identifiants appliqués.

1. Dans l’onglet Accueil, sélectionnez le module complémentaire Tableau.
2. Sélectionnez Insert Viz Image (Insérer une image de visualisation) ou Insert Pulse Image (Insérer une image Pulse).
    
    ![Options d’insertion de visualisation ou de métrique pour le module complémentaire Microsoft 365](/tableau/current/fr-ca/online/fr-ca/Img/microsoft_365_add_in.png)
3. Recherchez le nom de la vue ou de la métrique que vous souhaitez ajouter, ou sélectionnez-la parmi vos vues favorites ou vos métriques suivies.
4. Dans l’aperçu de la vue ou de la métrique, sélectionnez Insert Image (Insérer une image).

Si vous connaissez l’URL de site Tableau du contenu que vous souhaitez ajouter, vous pouvez choisir Insert Content from URL (Insérer du contenu à partir d’une URL).

#### Utiliser une vue personnalisée pour afficher des données filtrées

Pour ajouter une vue filtrée des données, insérez une vue personnalisée.

1. Ouvrez la vue dans Tableau Server ou Tableau Cloud.
2. Filtrez la vue pour afficher les données à inclure dans l’instantané, puis créez une vue personnalisée.Pour plus d’information, consultez [Utiliser des vues personnalisées](https://help.tableau.com/current/server/fr-ca/customview.htm).
3. Ouvrez le module complémentaire Tableau dans Word ou PowerPoint.
4. Sélectionnez Insert Content from URL (Insérer du contenu à partir d’une URL), puis collez l’URL correspondant à la vue personnalisée.

### Actualiser une visualisation ou une métrique

L’image est un instantané pris au moment où vous l’ajoutez.Si l’image ne représente plus les données les plus récentes, actualisez-la.

1. Dans l’onglet Accueil, sélectionnez le module complémentaire Tableau.
2. Sélectionnez Actualiser les données.Le module complémentaire Tableau identifie toutes les images Tableau dans votre document ou vos diapositives.
3. Sélectionnez le contenu à actualiser, puis sélectionnez Refresh Selected (Actualiser la sélection).

## Utiliser le module complémentaire Excel

Le module complémentaire Tableau pour Microsoft Excel vous permet de déplacer des données entre Tableau et vos classeurs.Vous pouvez extraire des données de vues Tableau et de sources de données publiées dans une feuille de calcul, les actualiser sur demande et publier des données Excel dans Tableau Cloud.

Dans Microsoft Excel, le module complémentaire figure sous l’onglet Accueil et s’ouvre dans un volet des tâches, tout comme ceux de Word et de PowerPoint.

Remarque : L’importation de données dans Excel et la publication de données Excel sont prises en charge sur Tableau Cloud.Tableau Server ne permet pas de publier dans Tableau Cloud depuis Excel.

Pour commencer, sélectionnez le module complémentaire Tableau dans l’onglet Accueil et choisissez votre site Tableau. Vous pouvez ensuite importer des données de Tableau ou exporter vos données Excel vers Tableau Cloud.

### Importer des données depuis Tableau

1. Ouvrez Excel, puis sélectionnez le module complémentaire Tableau dans l’onglet Accueil pour ouvrir le volet des tâches.
2. Choisissez votre site Tableau.
3. Choisissez un type de source de données.

Il existe deux chemins d’importation :

**Pour les sources de données publiées**, l’importation donne accès à un générateur de requêtes complet, qui permet de choisir les champs et de régler l’agrégation

**Les importations de vues Tableau et d’URL** importent les données telles quelles, sans filtrage supplémentaire.

#### Depuis une feuille de calcul ou une vue

1. Recherchez par nom ou collez une URL.
2. Affichez un aperçu des données.
3. Choisissez les lignes à importer.

Les importations respectent les limites standard d’une feuille de calcul Excel.Les données qui dépassent cette limite sont tronquées.Pour plus d’informations sur les limites des feuilles de calcul Excel, consultez [Spécifications et limites d’Excel.](https://support.microsoft.com/fr-ca/excel/excel-specifications-and-limits)

Les options de lignes incluent :

- Ajustement automatique de la capacité : les données occupent la feuille de calcul Excel jusqu’aux limites standard.
- N premières lignes
- N dernières lignes

**Remarque** : Seule la première feuille d’un tableau de bord peut être importée.Pour importer une feuille de calcul spécifique, accédez plutôt directement à cette feuille de calcul.

#### À partir d’une URL

1. Collez l’URL et sélectionnez Rechercher.
2. Prévisualisez les données, puis sélectionnez Importer les données depuis Tableau.
3. Sélectionnez OK pour confirmer.

#### À partir d’une source de données publiée

1. Vérifiez que la source porte l’étiquette `Excel`.Seules les sources étiquetées sont visibles.
2. Choisissez la source, puis sélectionnez Créer une nouvelle requête.
3. Choisissez les champs à l’aide du sélecteur de champs (Tout sélectionner ou Ne rien sélectionner).
4. Vous pouvez aussi sélectionnez Désagréger les données pour obtenir le détail au niveau des lignes.Cette opération peut prendre du temps. De plus, dès une fois appliquée, il n’est plus possible de désagréger les données.
5. Ajustez les types de champs et l’agrégation au besoin.
6. Sélectionnez Configurer l’importation.
7. Prévisualisez, puis sélectionnezImporter les données depuis Tableau.

Si vous sélectionnez de nombreux champs, un avertissement indiquant que les données sont tronquées peut s’afficher.Dans ce cas, créez une source de données publiée plus petite, avec uniquement les champs voulus.

#### Gérer les importations volumineuses

Comme les limites standard d’Excel s’appliquent de manière générale, filtrez vos champs dans Tableau, réduisez le nombre de champs, ou agrégez vos données au lieu d’afficher le détail au niveau des lignes pour respecter les seuils.

Selon les champs que vous choisissez dans le sélecteur de champs, les mesures sont agrégées par défaut, sauf si vous choisissez d’abord la désagrégation.

Pour éviter les dépassements de délai, les grands ensembles de données sont actualisés par tranches successives plutôt qu’en une seule requête volumineuse; la progression s’affiche dans le volet des tâches.Si l’exécution d’une requête demande plus de 30 secondes, une notification s’affiche et le processus se poursuit en arrière-plan.

### Actualiser les données

- Sélectionnez Mettre à jour les données dans le menu du module complémentaire.
- Sélectionnez les éléments à actualiser.
- Sélectionnez une destination pour les données actualisées.Vous pouvez choisir d’actualiser dans une nouvelle feuille ou d’actualiser dans la feuille actuelle, ce qui écrase vos données.
- Sélectionnez Actualiser les données.

Le résultat de chaque actualisation (utilisateur, horodatage et état) s’affiche dans le volet des tâches du module complémentaire.

### Exporter des données Excel vers Tableau Cloud

L’exportation des données Excel vers Tableau Cloud s’appuie sur l’API Explorer dans Tableau pour précharger les données de votre feuille de calcul dans une session de création Web.

1. Ouvrez le module complémentaire dans Excel.
2. Choisissez votre site Tableau Cloud.
3. Sélectionnez Exporter les données
4. Sélectionnez les feuilles à exporter, puis Exporter vers Tableau Cloud.
5. Pour terminer l’exportation, examinez les données dans Tableau Cloud en sélectionnant Afficher les données sur Tableau Cloud.
6. Dans Tableau Cloud, sélectionnez Publier pour enregistrer votre nouveau classeur.

**Remarque** : Les tableaux croisés dynamiques, les cellules fusionnées et les images provenant d’Excel ne sont pas compatibles avec Tableau Cloud.Un contenu non compatible est grisé et bloque l’exportation jusqu’à sa suppression.

#### Considérations relatives au partage

Le partage d’un classeur contenant du contenu Tableau intégré ne transfère pas les autorisations Tableau.Chaque utilisateur qui souhaite actualiser des images Tableau ou réimporter des données doit disposer des autorisations nécessaires sur la source de données ou la vue concernée.Les autorisations d’accès aux données Tableau sous-jacentes s’appliquent toujours, que le classeur ait été partagé ou non.