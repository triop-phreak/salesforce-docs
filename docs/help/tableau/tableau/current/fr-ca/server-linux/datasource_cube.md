---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 876ff4fc5959bc00834e517027f2a4fb202dbb3712d656c7ca92884d82c2c0c2
title: Sources de données multidimensionnelles
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd6e82546d5c102d73d8978d1650572e184d83eac75befe5d8172f140a21dcf6
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Passer au contenu principal](#main-content)

# Sources de données multidimensionnelles

Les sources de données multidimensionnelles possèdent certaines caractéristiques qui les rendent uniques dans Tableau.

Les sources de données multidimensionnelles ne prennent pas en charge les passages directs. Cela signifie que lors de la publication d’une source de données multidimensionnelle, vous ne pouvez pas établir de connexion à partir de Tableau Server en utilisant la source de données. Cela signifie également que vous ne pouvez pas créer de classeur en utilisant la source de données dans Tableau Server.

La publication d’une source de données multidimensionnelle dans Tableau Server vous donne la possibilité de stocker la source de données sur le serveur. Toutefois, pour utiliser la source de données, vous devez télécharger la source de données dans Tableau Desktop et l’utiliser en local. Pour télécharger une source de données publiée, vous avez besoin des éléments suivants :

- L’autorisation Télécharger/Enregistrer sous pour la source de données. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm#permissioncapabilities).
- Les bons pilotes et les ports ouverts sur un ordinateur exécutant Tableau Desktop.

Pour en savoir plus sur les sources de données multidimensionnelles avec Tableau Desktop, consultez [Sources de données multidimensionnelles](https://help.tableau.com/current/pro/desktop/fr-ca/cubes.htm).