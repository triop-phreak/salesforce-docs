---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8900a1afdf70d3e1a78c5221a01ccf9178e7fff9f43cc7d197d42c3aa25ef2c
title: Oracle NetSuite
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21cb12b9b42bed23b13f98c3294fe23ef726fa06645caec5c726252ad0f15146
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Oracle NetSuite

Cet article décrit comment connecter Tableau à Oracle NetSuite et configurer la source de données.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- ID de compte d’environnement.
- Informations d’authentification

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Oracle NetSuite. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :

1. Entrez l’ID de l’application.
2. Entrez l’information d’authentification.
3. Sélectionnez Se connecter.
**Remarque :** Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si vous ne parvenez toujours pas à vous connecter, contactez votre administrateur de base de données ou de réseau.

3. Dans la page Source de données, procédez comme suit :

a. (Facultatif) Sélectionnez le nom de la source de données en haut de la page, puis tapez un nom de source de données unique.

b. Dans la liste déroulante Base de données, sélectionnez une base de données.

c. Sous Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.

d. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.