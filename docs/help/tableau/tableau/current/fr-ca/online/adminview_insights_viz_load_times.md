---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 017d81696acc50f25d9b1fca3505f9f6adc1c02048ddc431878f505c419a357c
title: Source de données Temps de chargement des visualisations
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8f46471d6ee5a55a01352f0bd244099fb52299e50b72c9797dd6fc89447ee76
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Passer au contenu principal](#main-content)

# Source de données Temps de chargement des visualisations

Les temps de chargement des visualisations contiennent l’information relative au temps de chargement des vues sur votre site pour aider les auteurs de contenu à mieux comprendre l’expérience utilisateur lors du chargement des vues.

## Créer des vues personnalisées

Si vous êtes un administrateur de site ou qu’un accès au projet Admin Insights vous a été accordé, vous pouvez accéder aux sources de données Admin Insights directement depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Admin Insights, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).

### Exemple : Quelles vues prennent le plus de temps à se charger?

Procédez comme suit pour créer une vue qui affiche les temps de chargement, afin d’identifier facilement les vues qui prennent le plus de temps à se charger.

1. Connectez-vous à la source de données Temps de chargement des visualisations.
2. Dans le volet Données, faites glisser le champ Item Name vers l’étagère Lignes et le champ Durée vers l’étagère Colonnes.
3. Dans le volet Données, faites glisser le champ Status Code Type vers l’étagère Filtres et cochez la case Succès.
4. Dans l’étagère Colonnes, cliquez avec le bouton droit sur le champ Dimensions et sélectionnez Mesurer (Compter) > Médiane.

## Mieux exploiter vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Temps de chargement des visualisations à d’autres sources de données Admin Insights sur les champs suivants pour accroître la visibilité de votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure selon la condition « Site LUID = Site LUID ».

- Joignez les temps de chargement des visualisations aux événements TS et au contenu du site sur « Item Repository URL = Item Repository URL »
- Joignez les temps de chargement des visualisations aux événements TS et au contenu du site sur « Item Type = Item Type »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm) dans l’Aide de Tableau Prep.

## Schéma de données

Le tableau suivant répertorie les champs inclus dans la source de données Temps de chargement des visualisations. Chaque ligne de données correspond à un élément de contenu demandé et à la durée de chargement, mesurée en secondes.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>Chaîne</td><td>URL complète de l’élément sur le site</td></tr><tr><td>Item Luid</td><td>Chaîne</td><td>LUID de l’élément (source de données ou vue) qui a été demandé.</td></tr><tr><td>Item Name</td><td>Chaîne</td><td>Nom d’affichage de l’élément</td></tr><tr><td>Item Owner Email</td><td>Chaîne</td><td>Adresse de courriel du propriétaire de l’élément</td></tr><tr><td>Item Repository URL</td><td>Chaîne</td><td>Un nom unique pour l’élément (source de données ou vue) auquel la requête est liée, dérivé des caractères ASCII dans le nom, pouvant être utilisé dans les URL qui pointent sur lui.</td></tr><tr><td>Item Type</td><td>Chaîne</td><td>Le type d’élément, par exemple une source de données ou une vue.</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>Chaîne</td><td><p>Le nom du projet contenant l’élément</p></td></tr><tr><td>Project Owner User Name</td><td>Chaîne</td><td>Adresse de courriel du propriétaire du projet</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>Chaîne</td><td>L’URI de la requête</td></tr><tr><td>HTTP User Agent</td><td>Chaîne</td><td>La chaîne de l’agent fournie par le client</td></tr><tr><td>Request ID</td><td>Chaîne</td><td>Clé primaire pour la requête</td></tr><tr><td>Request Time</td><td>Date-heure</td><td>La date et l’heure de début de la requête, en UTC.</td></tr><tr><td>Request Time (local)</td><td>Date-heure</td><td>La date et l’heure de début de la requête, ajustées suivant le paramètre Fuseau horaire.</td></tr><tr><td>Status Code</td><td>Nombre</td><td>Le statut renvoyé au client</td></tr><tr><td>Status Code Type</td><td>Chaîne</td><td>Le type de code de statut. La valeur&nbsp;1 = Réponse d’information, 2 = Succès, 3 = Redirection, 4 = Erreur client et 5 = Erreur serveur.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>Chaîne</td><td>Pour les vues, le nom de leur classeur parent qui contient l’élément demandé.</td></tr><tr><td>Workbook Owner User Name</td><td>Chaîne</td><td>Pour les vues, l’adresse de courriel du propriétaire du classeur parent qui contient l’élément demandé.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Date-heure</td><td>Date et heure de la dernière publication de la source de données Admin Insights, en UTC</td></tr><tr><td>Timezone</td><td>Chaîne</td><td>Spécifie le fuseau horaire pour l’affichage des dates. Ce champ représente une valeur entière utilisée pour déterminer le nombre d’heures décalées par rapport à l’heure UTC. Il n’applique pas les ajustements de l’heure d’été.</td></tr></tbody></table>