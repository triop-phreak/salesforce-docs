---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a03b28ef0228999a309e17ff95d6c32a91d54d006bf4309ce667ddbe9976cf16
title: Source de données Autorisations
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78dfdb233cde3c1dd96bce78dbd6864a1ed537e8c514959ad814e235021698f6
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[Passer au contenu principal](#main-content)

# Source de données Autorisations

Les autorisations contiennent les autorisations explicites pour tous les utilisateurs et le contenu du site. Les administrateurs peuvent utiliser la source de données pour déceler les failles en matière de sécurité des autorisations et s’assurer que seuls les utilisateurs concernés peuvent accéder aux éléments de contenu.

**Remarque :** les rôles sur le site définissent les capacités maximales qu’un utilisateur peut avoir. Par exemple, un utilisateur Viewer ne peut pas effectuer une édition Web, même s’il y est autorisé par une règle d’utilisateur ou de groupe. En fonction de l’ordre d’évaluation des autorisations, les capacités des utilisateurs peuvent être différentes de celles indiquées dans la source de données. Pour plus d’informations, consultez [Autorisations effectives](https://help.tableau.com/current/online/fr-ca/permission_effective.htm).

## Créer des vues personnalisées

Si vous êtes un administrateur de site ou qu’un accès au projet Admin Insights vous a été accordé, vous pouvez accéder aux sources de données Admin Insights directement depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Admin Insights, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).

### Exemple : Quels utilisateurs et groupes ont accès au contenu?

Procédez comme suit pour créer une vue qui indique quels utilisateurs et groupes ont accès au contenu.

1. Connectez-vous à la source de données des autorisations.
2. Dans le volet Données, faites glisser les champs Item type (Type d’élément), Item name (Nom de l’élément), Item Parent Project Name (Nom du projet parent de l’élément) et Controlling Permissions Project Name (Nom du projet contrôlant les autorisations) vers l’étagère Lignes. Cette action crée une vue hiérarchique du contenu de votre site et montre comment les autorisations sont définies, par exemple, au niveau du projet ou sur des éléments de contenu individuels.
3. Dans le volet Données, faites glisser le champ Grantee Name (Nom du bénéficiaire) et Grantee Type (Type de bénéficiaire) vers l’étagère Lignes. L’ajout de ces dimensions affiche les utilisateurs et les groupes ayant accès au contenu.
4. Dans le volet Données, faites glisser le champ Capability Type (Type de capacité) vers l’étagère Lignes. Les capacités des utilisateurs et des groupes s’affichent.

## Projets verrouillés et autorisations héritées

Lorsqu’un projet est verrouillé, les éléments de contenu qu’il contient héritent des autorisations de ce projet. Il s’agit notamment des classeurs, des sources de données et des flux Tableau Prep. En effet, ceux-ci ne disposent pas de leurs propres règles d’autorisation explicites.

Dans la source de données des autorisations, les éléments de contenu d’un projet verrouillé apparaissent sur une seule ligne où Grantee Name et Capability Type sont des valeurs nulles. Dans le cas de valeurs nulles, l’élément hérite des autorisations du projet en contrôle, identifié par le champ Controlling Permissions Project Name. Les valeurs nulles n’indiquent pas une lacune dans les données ni que l’accès est manquant.

Pour trouver les autorisations qui s’appliquent à un élément de contenu, procédez comme suit :

1. Connectez-vous à la source de données des autorisations.
2. Dans le volet Données, faites glisser les champs Item Name, Item Type, Controlling Permissions Project Name, Grantee Name et Capability Type vers l’étagère Lignes.
3. Dans le volet Données, faites glisser le champ Item Name vers l’étagère Filtres et sélectionnez un élément de contenu d’un projet verrouillé. L’élément apparaît avec des valeurs nulles dans les champs Grantee Name et Capability Type.
4. Modifiez le filtre Item Name, puis filtrez par nom de projet dans le champ Controlling Permissions Project Name. La vue affiche les bénéficiaires et les capacités qui s’appliquent à l’élément de contenu.

## Mieux exploiter vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Autorisations à d’autres sources de données Admin Insights sur les champs suivants pour accroître la visibilité de votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure selon la condition « Site LUID = Site LUID ».

- Lier un contenu du site aux autorisations sur « Item LUID = Item LUID » (jointure gauche)
- Lier des autorisations aux utilisateurs TS sur « User LUID = User LUID »
- Lier les autorisations aux groupes sur « Grantee LUID = Grantee LUID » (jointure droite)

> [!TIP]
> 
> **Conseil :** Pour rationaliser l’analyse, supprimez la règle de groupe Tous les utilisateurs ou modifiez-la pour supprimer les autorisations.

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm) dans l’Aide de Tableau Prep.

## Schéma de données

Le tableau suivant répertorie les champs inclus dans la source de données Autorisations. Chaque ligne de données correspond à une combinaison de fonctionnalités pour l’utilisateur, les éléments de contenu et les autorisations.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="3">Capabilities</td><td>Capability Type</td><td>Chaîne</td><td>La capacité d’exécuter une action donnée sur l’élément. Les options incluent l’affichage, le filtrage, le téléchargement ou la suppression et sont propres au type d’élément. Cette valeur est nulle pour les éléments de contenu d’un projet verrouillé.</td></tr><tr><td>Permissions Description</td><td>Chaîne</td><td>Une description de la valeur de l’autorisation.</td></tr><tr><td>Permission Value</td><td>Nombre</td><td>Une représentation numérique des autorisations explicites pour un élément de contenu. Les valeurs inférieures indiquent la priorité. Par exemple, le refus d’une fonctionnalité à un groupe (8) est annulé quand on l’autorise pour un utilisateur du groupe (7).</td></tr><tr><td rowspan="3">Grantees</td><td>Grantee LUID</td><td>Chaîne</td><td>Le LUID du bénéficiaire. Par exemple, le LUID de l’utilisateur ou le LUID du groupe. Principalement utilisé pour référencer du contenu via l’API REST.</td></tr><tr><td>Grantee Name</td><td>Chaîne</td><td>Le nom du bénéficiaire. Par exemple, le courriel de l’utilisateur ou le nom du groupe. Cette valeur est nulle pour les éléments de contenu d’un projet verrouillé.</td></tr><tr><td>Grantee Type</td><td>Chaîne</td><td>Le type du bénéficiaire. Par exemple, un utilisateur ou un groupe.</td></tr><tr><td rowspan="7">Items</td><td>Controlling Permissions Project Name</td><td>Chaîne</td><td>Le nom du projet qui contrôle les autorisations pour le projet imbriqué. Pour les éléments de contenu d’un projet verrouillé, ce champ identifie le projet dont l’élément hérite ses autorisations. Pour plus d’informations, consultez <a href="#locked-projects" class="xref">Projets verrouillés et autorisations héritées</a>.</td></tr><tr><td>Item Hyperlink</td><td>Chaîne</td><td>URL complète de l’élément sur le site. Utile pour créer des liens hypertextes sur un tableau de bord.</td></tr><tr><td>Item LUID</td><td>Chaîne</td><td>Le LUID de l’élément. Le LUID est unique pour chaque type d’élément et chaque site. Principalement utilisé pour référencer du contenu via l’API REST.</td></tr><tr><td>Item Name</td><td>Chaîne</td><td>Nom d’affichage de l’élément.</td></tr><tr><td>Item Parent Project Name</td><td>Chaîne</td><td>Le nom du projet parent de l’élément.</td></tr><tr><td>Item Type</td><td>Chaîne</td><td>Le type d’élément de contenu. Par exemple, une source de données, un flux Prep, un projet ou un classeur.</td></tr><tr><td>Top Parent Project Name</td><td>Chaîne</td><td>Le nom du projet de niveau supérieur de l’élément.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Chaîne</td><td>Le LUID du site Tableau Cloud. Principalement utilisé pour référencer du contenu via l’API REST.</td></tr><tr><td>Site Name</td><td>Chaîne</td><td>Le nom du site Tableau Cloud.</td></tr><tr><td rowspan="5">-</td><td>Admin Insights Published At</td><td>Date-heure</td><td>Date et heure de la dernière publication de la source de données Admin Insights, en UTC.</td></tr><tr><td>User Email</td><td>Chaîne</td><td>L’adresse de courriel de l’utilisateur possédant une autorisation explicite.</td></tr><tr><td>User LUID</td><td>Chaîne</td><td>Le LUID de l’utilisateur possédant une autorisation explicite.</td></tr><tr><td>User Site Role</td><td>Chaîne</td><td>Le rôle sur le site de l’utilisateur.</td></tr><tr><td>Has Permission?</td><td>Champ calculé</td><td>Indique si le bénéficiaire est autorisé à accéder à un élément. Ne prend pas en compte la fonctionnalité Administrateur de site. Les administrateurs de site ont plus d’autorisations que le calcul n’en retient.</td></tr></tbody></table>