---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7930d71990eb4d170e9c2a5f48ffc5c5a7a73f830ee8b97a979b7b79577ccae
title: Source de données Événements TS
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ad93d38e3f0931ba06c91366cdee45c980ecc8e1af0d8958502748dd2be6682
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Passer au contenu principal](#main-content)

# Source de données Événements TS

La source de données Événements TS fonctionne comme une source de données d’audit principale. Elle contient des données sur les différents événements qui ont lieu sur votre site, y compris les connexions, les publications et les vues consultées.

## Créer des vues personnalisées

Si vous êtes un administrateur de site ou qu’un accès au projet Admin Insights vous a été accordé, vous pouvez accéder aux sources de données Admin Insights directement depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Admin Insights, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).

### Exemple : Quelles sont les vues les plus populaires?

Procédez comme suit pour créer une vue qui affiche les vues les plus populaires sur le site.

1. Connectez-vous à la source de données Événements TS.
2. Dans le volet Données, faites glisser le champ Item Name vers l’étagère Lignes et le champ Number of Events vers l’étagère Colonnes.
3. Dans le volet Données, faites glisser le champ Item Type vers l’étagère Filtres et cochez la case Vue.

## Mieux exploiter vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Événements TS à d’autres sources de données Admin Insights sur les champs suivants pour accroître la visibilité de votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure selon la condition « Site LUID = Site LUID ».

- Liez les événements TS aux utilisateurs TS sur « Actor User ID = User ID »
- Liez les événements TS au contenu du site sur « Item ID = Item ID » et « Item Type = Item Type »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm) dans l’Aide de Tableau Prep.

## Schéma de données

Le tableau suivant répertorie les champs inclus dans la source de données Événements TS. Chaque ligne de données correspond à un événement unique qui se produit sur le site Tableau Cloud.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>Chaîne</td><td>Le rôle de licence de l’utilisateur qui a lancé l’événement&nbsp;: Creator, Explorer ou Viewer.</td></tr><tr><td>Actor Site Role</td><td>Chaîne</td><td>Le rôle sur le site de l’utilisateur qui a lancé l’événement</td></tr><tr><td>Actor User Id</td><td>Nombre</td><td>L’identifiant utilisateur de l’utilisateur qui a lancé l’événement.</td></tr><tr><td>Actor User Name</td><td>Chaîne</td><td>L’adresse de courriel de l’utilisateur qui a lancé l’événement</td></tr><tr><td>Target User Id</td><td>Nombre</td><td>L’identifiant utilisateur de l’utilisateur visé par l’événement.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>Chaîne</td><td>Le nom de la source de données ou du classeur pour lequel ou laquelle l’événement a été exécuté, au moment où l’événement a été exécuté.</td></tr><tr><td>Historical Item Repository Url</td><td>Chaîne</td><td><p>Un chemin unique de type URL vers la source de données, le classeur ou la vue pour lequel ou laquelle l’événement a été exécuté.</p><p>Cette valeur conserve le chemin d’historique d’un élément au moment où l’événement a été exécuté.</p></td></tr><tr><td>Historical Project Name</td><td>Chaîne</td><td>Le nom du projet dans lequel l’événement a eu lieu, tel qu’il se nommait au moment de l’événement.</td></tr><tr><td>Item Id</td><td>Nombre</td><td>L’identifiant de la source de données, du classeur ou de la vue pour lequel ou laquelle l’événement a été exécuté.</td></tr><tr><td>Item LUID</td><td>Chaîne</td><td>Le LUID de la source de données, du classeur ou de la vue pour lequel ou laquelle les événements ont été exécutés.</td></tr><tr><td>Item Type</td><td>Chaîne</td><td>Si l’événement a été exécuté pour le contenu, la valeur est Source de données, Classeur ou Vue. Le type d’élément sera NULL si l’événement n’a pas été exécuté pour le contenu.</td></tr><tr><td>Item Name</td><td>Chaîne</td><td><p>Nom d’affichage de l’élément inclus dans l’abonnement.</p><p>Le nom actuel de la source de données ou du classeur pour lequel ou laquelle l’événement a été exécuté.</p></td></tr><tr><td>Item Owner Email</td><td>Chaîne</td><td><p>Adresse de courriel du propriétaire de l’élément.</p><p>Le courriel de l’utilisateur qui possède actuellement la vue, la source de données ou le classeur pour lequel ou laquelle l’événement a été exécuté.</p></td></tr><tr><td>Item Owner Id</td><td>Nombre</td><td>L’identifiant de l’utilisateur qui possède actuellement la vue, la source de données ou le classeur pour lequel ou laquelle l’événement a été exécuté.</td></tr><tr><td>Item Repository Url</td><td>Chaîne</td><td><p>Un chemin unique de type URL vers la source de données le classeur ou la vue pour lequel ou laquelle l’événement a été exécuté.</p><p>Cette valeur décrit le chemin ACTUEL sur lequel un élément est disponible. Elle sera NULL si l’événement n’a pas été exécuté pour l’un des trois éléments répertoriés ci-dessus, ou si l’élément a depuis été supprimé.</p></td></tr><tr><td>Project Name</td><td>Chaîne</td><td>Le nom actuel du projet dans lequel l’événement s’est produit, s’il a été exécuté pour le contenu.</td></tr><tr><td>Site Luid</td><td>Chaîne</td><td>Le LUID du site où l’événement s’est produit</td></tr><tr><td>Site Name</td><td>Chaîne</td><td>Le nom du site où l’événement s’est produit</td></tr><tr><td>Workbook Name</td><td>Chaîne</td><td>Le nom du classeur pour lequel l’événement a été exécuté, au moment où l’événement a été exécuté.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>Date-heure</td><td>La date et l’heure de survenue de l’événement concerné, en UTC.</td></tr><tr><td>Event Date (local)</td><td>Date-heure</td><td><p>La date et l’heure de survenue de l’événement concerné, ajustées suivant le paramètre Fuseau horaire que vous avez défini.</p><p><b>Remarque&nbsp;:</b> Pour les données plus anciennes, un simple ajustement comme celui-ci ne sera pas précis si vous utilisez l’heure d’été.</p></td></tr><tr><td>Event Id</td><td>Nombre</td><td>Identifiant unique de l’événement.</td></tr><tr><td>Event Name</td><td>Chaîne</td><td>Le nom de l’événement spécifique qui s’est produit.</td></tr><tr><td>Event Type</td><td>Chaîne</td><td>Les événements sont regroupés en types d’actions, tels que Créer, Accéder, Mettre à jour et Supprimer.</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Date-heure</td><td>Date et heure de la dernière publication de la source de données Admin Insights, en UTC</td></tr><tr><td>Count of Distinct Actors</td><td>Champ calculé</td><td>Mesure représentant le nombre d’intervenants uniques (utilisateurs à l’origine des événements).</td></tr><tr><td>Number of Events</td><td>Champ calculé</td><td>Mesure représentant le nombre total d’événements</td></tr></tbody></table>