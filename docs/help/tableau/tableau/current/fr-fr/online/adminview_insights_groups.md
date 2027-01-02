---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11f4a83a7f40334ddb2ac94d82b246e0b070250bc3d500c73f9e9aef558a9eea
title: Source de données Groupes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/fr-fr/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 974f3d2808926e908e46929fd3a0f74620f1c510e0428ac4772e88c8fc2b3f0d
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Passer au contenu principal](#main-content)

# Source de données Groupes

La source de données Groupes identifie l’appartenance à un groupe des utilisateurs sur le site. Il existe une ligne de données pour chaque combinaison unique de jumelage groupes/utilisateurs. Les groupes sans membres et les utilisateurs ne faisant pas partie d’un groupe sont inclus sous forme de ligne de données avec des valeurs null représentées par « NULL ».

## Créer des vues personnalisées

Si vous êtes un administrateur de site, ou qu’un accès au projet Console Administrateur vous a été accordé, vous pouvez accéder aux sources de données Console Administrateur depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Console Administrateur, consultez [Utiliser la Console Administrateur pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm).

### Exemple : quels utilisateurs font partie d’un groupe donné ?

Suivez les étapes suivantes pour créer une vue affichant les utilisateurs dans un groupe.

1. Connectez-vous à la source de données Groupes.
2. Depuis le volet Données, faites glisser Nom du groupe vers l’étagère Lignes.
3. (Facultatif) Dans la vue, sélectionnez les groupes que vous souhaitez explorer, puis sélectionnez Conserver uniquement.
4. Dans le volet Données, faites glisser E-mail utilisateur vers l’étagère Lignes en le plaçant à droite du champ Nom du groupe.

## Aller plus loin avec vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Groupes à d’autres sources de données Console Administrateur sur les champs suivants pour obtenir plus de visibilité sur votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure sur « LUID du site = LUID du site ».

- Liez des groupes aux utilisateurs TS sur « LUID d’utilisateur = LUID d’utilisateur »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm) dans l’Aide utilisateur de Tableau.

## Schéma de dates

La table suivante répertorie les champs inclus dans la source de données Groupes. Chaque ligne de données correspond à une combinaison unique de jumelage groupes/utilisateurs.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>Booléen</td><td>Indique si l’option Attribuer une licence lors de la connexion est activée ou non</td></tr><tr><td>Group LUID</td><td>Chaîne</td><td>Le LUID du groupe associé à l’utilisateur. Principalement utile pour référencer un groupe dans l’API REST.</td></tr><tr><td>Group Minimum Site Role</td><td>Chaîne</td><td>Rôle sur le site minimum associé au groupe. Sera une valeur null si l’option Attribuer une licence lors de la connexion n’est pas activée.</td></tr><tr><td>Group Name</td><td>Chaîne</td><td>Nom du groupe</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Chaîne</td><td>Le LUID du site associé à l’utilisateur. Principalement utile pour référencer un site dans l’API REST.</td></tr><tr><td>Site Name</td><td>Chaîne</td><td>Le nom du site associé à l’utilisateur</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>Chaîne</td><td><p>Adresse e-mail associé au compte de l’utilisateur</p></td></tr><tr><td>User LUID</td><td>Chaîne</td><td>Le LUID de l’utilisateur. Principalement utile pour référencer les utilisateurs dans l’API REST</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Date et heure</td><td>Date et heure de la dernière publication de la source de données Console Administrateur en heure UTC</td></tr><tr><td>Count of Distinct Groups</td><td>Nombre</td><td>Total distinct de groupes sur le site</td></tr><tr><td>Count of Distinct Users</td><td>Nombre</td><td>Total distinct d’utilisateurs sur le site</td></tr></tbody></table>