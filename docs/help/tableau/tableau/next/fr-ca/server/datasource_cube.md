---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dbdbaa705360df611fe633c56f52285fef005d1ec1dd7a851768003ef277dab
title: Sources de données multidimensionnelles
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6be2c79a071f0414ece75bcb1a114d48ed39b6346a20cb14f89c155973517208
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Passer au contenu principal](#main-content)

# Sources de données multidimensionnelles

Les sources de données multidimensionnelles possèdent certaines caractéristiques qui les rendent uniques dans Tableau.

Les sources de données multidimensionnelles ne prennent pas en charge les passages directs. Cela signifie que lors de la publication d’une source de données multidimensionnelle, vous ne pouvez pas établir de connexion à partir de Tableau Server en utilisant la source de données. Cela signifie également que vous ne pouvez pas créer de classeur en utilisant la source de données dans Tableau Server.

La publication d’une source de données multidimensionnelle dans Tableau Server vous donne la possibilité de stocker la source de données sur le serveur. Toutefois, pour utiliser la source de données, vous devez télécharger la source de données dans Tableau Desktop et l’utiliser en local. Pour télécharger une source de données publiée, vous avez besoin des éléments suivants :

- L’autorisation Télécharger/Enregistrer sous pour la source de données. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/v0.0/server/fr-ca/permissions.htm#permissioncapabilities).
- Les bons pilotes et les ports ouverts sur un ordinateur exécutant Tableau Desktop.

Pour en savoir plus sur les sources de données multidimensionnelles avec Tableau Desktop, consultez [Sources de données multidimensionnelles](https://help.tableau.com/current/pro/desktop/fr-ca/cubes.htm).