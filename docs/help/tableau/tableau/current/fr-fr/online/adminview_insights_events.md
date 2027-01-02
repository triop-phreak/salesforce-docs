---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f238205b107f169619324daf2815280b38646806dd9abe5edce3f04889cb6cf
title: Source de données Événements TS
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/fr-fr/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a5d66eea2d693322b384aac61a4651bcfea2e498b09a27a4ffde94bd95ac415
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Passer au contenu principal](#main-content)

# Source de données Événements TS

La source de données Événements TS fonctionne comme une source de données d’audit principale. Elle contient des données sur les différents événements qui ont lieu sur votre site, y compris la connexion aux vues, leur publication et leur consultation.

## Créer des vues personnalisées

Si vous êtes un administrateur de site, ou qu’un accès au projet Console Administrateur vous a été accordé, vous pouvez accéder aux sources de données Console Administrateur depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Console Administrateur, consultez [Utiliser la Console Administrateur pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm).

### Exemple : quelles sont les vues les plus populaires ?

Suivez les étapes suivantes pour créer une vue qui affiche les vues les plus populaires sur le site.

1. Connectez-vous à la source de données Événements TS.
2. Dans le volet Données, faites glisser le champ Nom de l’élément vers l’étagère Ligneset le champ Nombre d’événements vers l’étagère Colonnes.
3. Dans le volet Données, faites glisser Type d’élément vers l’étagère Filtres et cochez la case Vue.

## Aller plus loin avec vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Événements TS à d’autres sources de données Console Administrateur sur les champs suivants pour obtenir plus de visibilité sur votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure sur « LUID du site = LUID du site ».

- Liez les événements TS aux utilisateurs TS sur « ID de l’utilisateur acteur = ID de l’utilisateur »
- Liez les événements TS au contenu du site sur « ID d’élément = ID d’élément » et « Type = Type d’élément »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm) dans l’Aide utilisateur de Tableau.

## Schéma de dates

La table suivante répertorie les champs inclus dans la source de données Événements TS. Chaque ligne de données correspond à un seul événement ayant lieu sur le site Tableau Cloud.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>Chaîne</td><td>Le rôle de licence de l’utilisateur qui a initié l’événement&nbsp;: Creator, Explorer ou Viewer.</td></tr><tr><td>Actor Site Role</td><td>Chaîne</td><td>Le rôle sur le site de l’utilisateur qui a initié l’événement</td></tr><tr><td>Actor User Id</td><td>Nombre</td><td>L’ID de l’utilisateur qui a initié l’événement.</td></tr><tr><td>Actor User Name</td><td>Chaîne</td><td>L’adresse e-mail de l’utilisateur qui a initié l’événement</td></tr><tr><td>Target User Id</td><td>Nombre</td><td>L’ID utilisateur de l’utilisateur qui était la cible de l’événement.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>Chaîne</td><td>Le nom de la source de données ou du classeur où l’événement a été exécuté, au moment de son exécution.</td></tr><tr><td>Historical Item Repository Url</td><td>Chaîne</td><td><p>Chemin unique de type URL vers la source de données, le classeur ou la vue où l’événement a été exécuté.</p><p>Cette valeur conserve le chemin historique d’un élément pendant la période où l’événement a été exécuté.</p></td></tr><tr><td>Historical Project Name</td><td>Chaîne</td><td>Le nom du projet dans lequel l’événement a eu lieu, tel qu’il était nommé au moment de l’événement.</td></tr><tr><td>Item Id</td><td>Nombre</td><td>L’ID de la source de données, du classeur ou de la vue où l’événement a été exécuté.</td></tr><tr><td>Item LUID</td><td>Chaîne</td><td>Le LUID de la source de données, du classeur ou de la vue où les événements ont été exécutés.</td></tr><tr><td>Item Type</td><td>Chaîne</td><td>Si l’événement a été exécuté sur le contenu, la valeur est Source de données, Classeur ou Vue. Le type d’élément sera NULL si l’événement n’a pas été exécuté sur le contenu.</td></tr><tr><td>Item Name</td><td>Chaîne</td><td><p>Nom d’affichage de l’élément inclus dans l’abonnement.</p><p>Le nom actuel de la source de données ou du classeur où l’événement a été exécuté.</p></td></tr><tr><td>Item Owner Email</td><td>Chaîne</td><td><p>L’adresse e-mail du propriétaire de l’élément.</p><p>L’e-mail de l’utilisateur qui possède actuellement la vue, la source de données ou le classeur où l’événement a été exécuté.</p></td></tr><tr><td>Item Owner Id</td><td>Nombre</td><td>L’ID de l’utilisateur qui possède actuellement la vue, la source de données ou le classeur où l’événement a été exécuté.</td></tr><tr><td>Item Repository Url</td><td>Chaîne</td><td><p>Un chemin unique de type URL vers la source de données, le classeur ou la vue où l’événement a été exécuté.</p><p>Cette valeur décrit le chemin ACTUEL sur lequel un élément est disponible. Il sera NULL si l’événement n’a pas été exécuté sur l’un des trois éléments répertoriés ci-dessus, ou si l’élément a été supprimé depuis.</p></td></tr><tr><td>Project Name</td><td>Chaîne</td><td>Le nom actuel du projet dans lequel l’événement a eu lieu, s’il a été exécuté sur le contenu.</td></tr><tr><td>Site Luid</td><td>Chaîne</td><td>Le LUID du site où l’événement a eu lieu</td></tr><tr><td>Site Name</td><td>Chaîne</td><td>Le nom du site sur lequel l’événement a eu lieu</td></tr><tr><td>Workbook Name</td><td>Chaîne</td><td>Le nom du classeur sur lequel l’événement a été exécuté, au moment où l’événement a été exécuté.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>Date et heure</td><td>La date et l’heure auxquelles l’événement en question a eu lieu, en heure UTC.</td></tr><tr><td>Event Date (local)</td><td>Date et heure</td><td><p>La date et l’heure auxquelles l’événement en question a eu lieu, ajustées par le paramètre Fuseau horaire que vous avez défini.</p><p><b>Remarque&nbsp;:</b> pour les données plus anciennes, un simple ajustement de ce type ne sera pas précis si votre fuseau horaire utilise l’heure d’été.</p></td></tr><tr><td>Event Id</td><td>Nombre</td><td>Identifiant unique de l’événement.</td></tr><tr><td>Event Name</td><td>Chaîne</td><td>Nom de l’événement qui s’est produit.</td></tr><tr><td>Event Type</td><td>Chaîne</td><td>Les événements sont regroupés en types d’action, par exemple Création, Accès, Mise à jour et Suppression.</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Date et heure</td><td>Date et heure de la dernière publication de la source de données Console Administrateur en heure UTC</td></tr><tr><td>Count of Distinct Actors</td><td>Champ calculé</td><td>Mesure représentant le nombre d’acteurs uniques (utilisateurs initiant les événements).</td></tr><tr><td>Number of Events</td><td>Champ calculé</td><td>Mesure représentant le nombre total d’événements</td></tr></tbody></table>