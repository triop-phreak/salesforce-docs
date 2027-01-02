---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f087984ff915b49ba5802f66058b721f06cb8ecd85b97e85a7bb4149187ce5ba
title: Splunk (retiré)
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be73c122234158f3c2bdb13929f621ef7f6f05ed4378ce7d40d75d0f6f60fecc
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Splunk (retiré)

**Remarque :** Le connecteur Splunk a été retiré. Pour le remplacer, nous vous recommandons d’utiliser le [connecteur Splunk JDBC sur Tableau Exchange](https://exchange.tableau.com/products/931 "Lien vers des renseignements sur le connecteur Splunk dans Tableau Exchange"). Suivez les instructions de la page Exchange pour vous connecter à l’aide du connecteur Splunk.

**Remarque :** le connecteur Splunk ODBC est compatible avec Splunk Enterprise 6.

Vous pouvez toutefois créer une jointure entre bases de données avec des données Splunk et des données issues de différentes bases de données (ou fichiers) à une exception près. Après avoir ajouté une nouvelle connexion à la source de données Tableau, vous devez double-cliquer sur la table dans le volet gauche pour l’ajouter à l’espace de travail. Vous ne pouvez pas faire glisser la table depuis le volet de gauche vers l’espace de travail comme vous le feriez normalement lors de la création d’une jointure entre bases de données. Pour plus d’information sur les jointures entre bases de données, consultez [Lier vos données](https://help.tableau.com/v0.0/pro/desktop/fr-ca/joining_tables.htm#integration).

Remarque : La création de jointures entre bases de données pour des tables Splunk n’est pas prise en charge. Une jointure entre bases de données pour des tables Splunk entraîne la disparition de toutes les connexions dans la source de données Tableau, à l’exception de la dernière connexion Splunk.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/v0.0/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/v0.0/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.