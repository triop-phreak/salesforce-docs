---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21a619e1711daa980e2bd430d16cf35d5774f8cc8c4baaa3b9b96e6d0aaaf6d0
title: Source de données Groupes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fedea23a7d3d79fd64ec8d4076c37cf99d524f74753ff197d8d03f058033e70a
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Passer au contenu principal](#main-content)

# Source de données Groupes

La source de données Groupes identifie l’appartenance à un groupe des utilisateurs sur le site. Il existe une ligne de données pour chaque combinaison unique de groupe et d’association d’utilisateurs. Les groupes sans membres et les utilisateurs ne faisant pas partie d’un groupe sont inclus sous forme de ligne de données avec des valeurs Null représentées par « NULL ».

## Créer des vues personnalisées

Si vous êtes un administrateur de site ou qu’un accès au projet Admin Insights vous a été accordé, vous pouvez accéder aux sources de données Admin Insights directement depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Admin Insights, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).

### Exemple : Quels utilisateurs font partie d’un groupe donné?

Procédez comme suit pour créer une vue qui affiche les utilisateurs d’un groupe.

1. Connectez-vous à la source de données Groupes.
2. Dans le volet Données, faites glisser le champ Group Name vers l’étagère Lignes.
3. (Facultatif) Dans la vue, sélectionnez les groupes que vous souhaitez explorer, puis sélectionnez Conserver uniquement.
4. Dans le volet Données, faites glisser le champ User Email vers l’étagère Lignes, en le plaçant à droite du champ Group Name.

## Mieux exploiter vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Groupes à d’autres sources de données Admin Insights sur les champs suivants pour accroître la visibilité de votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure selon la condition « Site LUID = Site LUID ».

- Lier des groupes à des utilisateurs TS selon la condition « User LUID = User LUID »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm) dans l’Aide de Tableau Prep.

## Schéma de données

Le tableau suivant répertorie les champs inclus dans la source de données Groupes. Chaque ligne de données correspond à une combinaison unique de groupe et d’association d’utilisateurs.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>Booléen</td><td>Que l’option Attribuer une licence lors de la connexion soit activée ou non</td></tr><tr><td>Group LUID</td><td>Chaîne</td><td>LUID du groupe associé à l’utilisateur. Principalement utile pour référencer un groupe dans l’API REST.</td></tr><tr><td>Group Minimum Site Role</td><td>Chaîne</td><td>Rôle sur le site minimum associé au groupe. Sera nul si l’option Attribuer une licence lors de la connexion n’est pas activée.</td></tr><tr><td>Group Name</td><td>Chaîne</td><td>Nom du groupe</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Chaîne</td><td>LUID du site associé à l’utilisateur. Principalement utile pour référencer un site dans l’API REST.</td></tr><tr><td>Site Name</td><td>Chaîne</td><td>Nom du site associé à l’utilisateur</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>Chaîne</td><td><p>Adresse de courriel associée au compte de l’utilisateur</p></td></tr><tr><td>User LUID</td><td>Chaîne</td><td>LUID de l’utilisateur. Principalement utile pour référencer des utilisateurs dans l’API REST</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Date-heure</td><td>Date et heure de la dernière publication de la source de données Admin Insights, en UTC</td></tr><tr><td>Count of Distinct Groups</td><td>Nombre</td><td>Nombre de valeurs distinctes de groupes sur le site</td></tr><tr><td>Count of Distinct Users</td><td>Nombre</td><td>Nombre de valeurs distinctes d’utilisateurs sur le site</td></tr></tbody></table>