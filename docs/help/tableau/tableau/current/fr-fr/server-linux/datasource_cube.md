---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7e823f3fe5adacc2716dd89031a8f1a2957d9551edcd7a710972810a83ead6f
title: Sources de données de type cube
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51ace463044f59322fc64122e159faf8392ff907c39c1a5cfacd6fe83cb13fdb
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Passer au contenu principal](#main-content)

# Sources de données de type cube

Les sources de données de type cube possèdent certaines caractéristiques qui les rendent uniques dans Tableau.

Les sources de données de type cube ne prennent pas en charge les passages directs. Cela signifie que lors de la publication d’une source de données de type cube, vous ne pouvez pas établir de connexion à partir de Tableau Server en utilisant la source de données. Cela signifie également que vous ne pouvez pas créer de classeur en utilisant la source de données dans Tableau Server.

La publication d’une source de données de type cube dans Tableau Server vous donne la possibilité de stocker la source de données sur le serveur. Toutefois, pour utiliser la source de données, vous devez télécharger la source de données dans Tableau Desktop et l’utiliser en local. Pour télécharger une source de données publiée, vous avez besoin des éléments suivants :

- L’autorisation Télécharger/Enregistrer sous pour la source de données. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-fr/permissions.htm#permissioncapabilities).
- Les bons pilotes et les ports ouverts sur un ordinateur exécutant Tableau Desktop.

Pour des informations sur les sources de données cube avec Tableau Desktop, consultez [Sources de données de type cube](https://help.tableau.com/current/pro/desktop/fr-fr/cubes.htm).