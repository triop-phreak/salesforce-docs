---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b1f482b1eef4db8d40812d08e473abbf2a3062a83738d96ae1e8c7766bdced3
title: Sources de données de type cube
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 547aa80f0d41b5ebb97b3be380f01d4bcd5751aac380354198768f842eff4043
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Passer au contenu principal](#main-content)

# Sources de données de type cube

Les sources de données de type cube possèdent certaines caractéristiques qui les rendent uniques dans Tableau.

Les sources de données de type cube ne prennent pas en charge les passages directs. Cela signifie que lors de la publication d’une source de données de type cube, vous ne pouvez pas établir de connexion à partir de Tableau Server en utilisant la source de données. Cela signifie également que vous ne pouvez pas créer de classeur en utilisant la source de données dans Tableau Server.

La publication d’une source de données de type cube dans Tableau Server vous donne la possibilité de stocker la source de données sur le serveur. Toutefois, pour utiliser la source de données, vous devez télécharger la source de données dans Tableau Desktop et l’utiliser en local. Pour télécharger une source de données publiée, vous avez besoin des éléments suivants :

- L’autorisation Télécharger/Enregistrer sous pour la source de données. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/v0.0/server-linux/fr-fr/permissions.htm#permissioncapabilities).
- Les bons pilotes et les ports ouverts sur un ordinateur exécutant Tableau Desktop.

Pour des informations sur les sources de données cube avec Tableau Desktop, consultez [Sources de données de type cube](https://help.tableau.com/current/pro/desktop/fr-fr/cubes.htm).