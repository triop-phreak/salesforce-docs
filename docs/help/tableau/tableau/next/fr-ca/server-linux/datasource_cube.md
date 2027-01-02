---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d76625bf963de24906dac00a997e03dae57f6ca80d7abbd6caa8c2dd09483493
title: Sources de données multidimensionnelles
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6d9e4559547c5fbef2e6a1cf065eac02d828f8c1d3085bc59b48f71f0a82f3b
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Passer au contenu principal](#main-content)

# Sources de données multidimensionnelles

Les sources de données multidimensionnelles possèdent certaines caractéristiques qui les rendent uniques dans Tableau.

Les sources de données multidimensionnelles ne prennent pas en charge les passages directs. Cela signifie que lors de la publication d’une source de données multidimensionnelle, vous ne pouvez pas établir de connexion à partir de Tableau Server en utilisant la source de données. Cela signifie également que vous ne pouvez pas créer de classeur en utilisant la source de données dans Tableau Server.

La publication d’une source de données multidimensionnelle dans Tableau Server vous donne la possibilité de stocker la source de données sur le serveur. Toutefois, pour utiliser la source de données, vous devez télécharger la source de données dans Tableau Desktop et l’utiliser en local. Pour télécharger une source de données publiée, vous avez besoin des éléments suivants :

- L’autorisation Télécharger/Enregistrer sous pour la source de données. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/v0.0/server-linux/fr-ca/permissions.htm#permissioncapabilities).
- Les bons pilotes et les ports ouverts sur un ordinateur exécutant Tableau Desktop.

Pour en savoir plus sur les sources de données multidimensionnelles avec Tableau Desktop, consultez [Sources de données multidimensionnelles](https://help.tableau.com/current/pro/desktop/fr-ca/cubes.htm).