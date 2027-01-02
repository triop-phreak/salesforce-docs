---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fed3ecf87ebcc0db6e781a5bd097d6101ac358e89cb558f056e2cdc5be62b66
title: Source de données Temps de chargement des visualisations
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/fr-fr/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecb7e81fd3ec7985e539b194338c6263f76f5a41dbf92cefc15ad4037dbb2a37
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Passer au contenu principal](#main-content)

# Source de données Temps de chargement des visualisations

Le graphique de temps de chargement des visualisations contient les informations de temps de chargement des vues sur votre site pour aider les auteurs de contenu à mieux comprendre l’expérience utilisateur lors du chargement des vues.

## Créer des vues personnalisées

Si vous êtes un administrateur de site ou qu’un accès au projet Console Administrateur vous a été accordé, vous pouvez accéder aux sources de données Console Administrateur depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Console Administrateur, consultez [Utiliser la Console Administrateur pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm).

### Exemple : Quelles vues affichent le temps de chargement le plus long ?

Suivez les étapes suivantes pour créer une vue qui affiche les temps de chargement et vous aide ainsi à identifier les vues dont le chargement prend le plus de temps.

1. Connectez-vous à la source de données Temps de chargement des visualisations.
2. Dans le volet Données, faites glisser le champ Nom de l’élément vers l’étagère Ligneset le champ Durée vers l’étagère Colonnes.
3. Dans le volet Données, faites glisser Type de code d’état vers l’étagère Filtres et cochez la case Succès.
4. Dans l’étagère Colonnes, cliquez avec le bouton droit sur Dimensions et sélectionnez Mesure (Total) > Médiane.

## Aller plus loin avec vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Temps de chargement des visualisations à d’autres sources de données Console Administrateur sur les champs suivants afin d’améliorer la visibilité sur votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure sur « LUID du site = LUID du site ».

- Liez les temps de chargement des visualisations aux événements TS et au contenu du site sur « URL du référentiel d’éléments = URL du référentiel d’éléments »
- Liez les temps de chargement des visualisations aux événements TS et au contenu du site sur « Type d’élément = Type d’élément »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm) dans l’Aide utilisateur de Tableau.

## Schéma de dates

La table suivante répertorie les champs inclus dans la source de données Temps de chargement des visualisations. Chaque ligne de données correspond à une demande d’élément de contenu et à la durée de chargement, mesurée en secondes.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>Chaîne</td><td>URL complète de l’élément sur le site</td></tr><tr><td>Item Luid</td><td>Chaîne</td><td>LUID de l’élément (source de données ou vue) qui a été demandé.</td></tr><tr><td>Item Name</td><td>Chaîne</td><td>Nom d’affichage de l’élément</td></tr><tr><td>Item Owner Email</td><td>Chaîne</td><td>L’adresse e-mail du propriétaire de l’élément</td></tr><tr><td>Item Repository URL</td><td>Chaîne</td><td>Nom unique de l’élément (source de données ou vue) auquel la demande est liée, constitué à partir des caractères ASCII figurant dans le nom, et pouvant être utilisé dans les URL pour faire référence à ce classeur.</td></tr><tr><td>Item Type</td><td>Chaîne</td><td>Type d’élément, tel que la source de données ou la vue.</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>Chaîne</td><td><p>Nom du projet contenant l’élément</p></td></tr><tr><td>Project Owner User Name</td><td>Chaîne</td><td>L’adresse e-mail du propriétaire du projet</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>Chaîne</td><td>URI de la demande</td></tr><tr><td>HTTP User Agent</td><td>Chaîne</td><td>Chaîne de l’agent fournie par le client</td></tr><tr><td>Request ID</td><td>Chaîne</td><td>Clé primaire pour la demande</td></tr><tr><td>Request Time</td><td>Date et heure</td><td>La date et l’heure de début de la demande, en heure UTC.</td></tr><tr><td>Request Time (local)</td><td>Date et heure</td><td>La date et l’heure de début de la demande, ajustées par le paramètre Fuseau horaire.</td></tr><tr><td>Status Code</td><td>Nombre</td><td>État renvoyé au client</td></tr><tr><td>Status Code Type</td><td>Chaîne</td><td>Le type de code d’état. Valeur 1 =&nbsp;Réponse informative, 2 =&nbsp;Succès, 3&nbsp;=&nbsp;Redirection, 4&nbsp;=&nbsp;Erreur client et 5&nbsp;=&nbsp;Erreur serveur.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>Chaîne</td><td>Pour les vues, le nom de leur classeur parent qui contient l’élément demandé.</td></tr><tr><td>Workbook Owner User Name</td><td>Chaîne</td><td>Pour les vues, l’adresse e-mail du propriétaire du classeur parent qui contient l’élément demandé.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Date et heure</td><td>Date et heure de la dernière publication de la source de données Console Administrateur en heure UTC</td></tr><tr><td>Timezone</td><td>Chaîne</td><td>Spécifie le fuseau horaire pour l’affichage des dates. Ce champ représente une valeur d’entier utilisée pour déterminer le nombre d’heures de décalage par rapport à l’heure UTC. Il ne tient pas compte des ajustements d’heure d’été.</td></tr></tbody></table>