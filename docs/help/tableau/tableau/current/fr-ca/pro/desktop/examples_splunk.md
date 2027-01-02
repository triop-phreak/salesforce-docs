---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1df4d4dba5ad7055bfa5b056376629047e54fa0c44704fd5d31d1194279a9a18
title: Splunk (retiré)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b23c008d9a742faf7d8b08f4ccdebf85186349600961c774156f56bbac4a9a54
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Splunk (retiré)

**Remarque :** Le connecteur Splunk a été retiré. Pour le remplacer, nous vous recommandons d’utiliser le [connecteur Splunk JDBC sur Tableau Exchange](https://exchange.tableau.com/products/931 "Lien vers des renseignements sur le connecteur Splunk dans Tableau Exchange"). Suivez les instructions de la page Exchange pour vous connecter à l’aide du connecteur Splunk.

**Remarque :** le connecteur Splunk ODBC est compatible avec Splunk Enterprise 6.

Vous pouvez toutefois créer une jointure entre bases de données avec des données Splunk et des données issues de différentes bases de données (ou fichiers) à une exception près. Après avoir ajouté une nouvelle connexion à la source de données Tableau, vous devez double-cliquer sur la table dans le volet gauche pour l’ajouter à l’espace de travail. Vous ne pouvez pas faire glisser la table depuis le volet de gauche vers l’espace de travail comme vous le feriez normalement lors de la création d’une jointure entre bases de données. Pour plus d’information sur les jointures entre bases de données, consultez [Lier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/joining_tables.htm#integration).

Remarque : La création de jointures entre bases de données pour des tables Splunk n’est pas prise en charge. Une jointure entre bases de données pour des tables Splunk entraîne la disparition de toutes les connexions dans la source de données Tableau, à l’exception de la dernière connexion Splunk.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.