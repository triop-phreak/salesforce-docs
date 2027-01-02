---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10a42bbd0b33adea4bab85477f05b9d3ac529fcca2feb8afd22f7fbc4b06015c
title: Oracle NetSuite
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3283ccfcdab63d67fa29e81649649ac3cb94db4c8f5f3916296ff73fe199126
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

- [Configurer des sources de données](https://help.tableau.com/v0.0/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/v0.0/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.