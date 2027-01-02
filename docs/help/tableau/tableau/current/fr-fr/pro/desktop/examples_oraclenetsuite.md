---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45f8e74a2229e308c54f06c308ad37a6fec0499c67bf440b37ce3aaa1982fee5
title: Oracle NetSuite
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b6a9f32a3a7a491d184e6f098f098f1248d611d4f2a73bf16b0432f4a2d00e5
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

Avant de démarrer, rassemblez les informations de connexion suivantes :

- ID de compte d’environnement.
- Informations d’authentification

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Oracle NetSuite. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :

1. Entrez l’ID de l’application.
2. Entrez les informations d’authentification.
3. Sélectionnez Connexion.
**Remarque** : si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si vous ne parvenez toujours pas à vous connecter, contactez votre administrateur de base de données ou de réseau.

3. Dans le volet Source de données, procédez comme suit :

a. (Facultatif) Sélectionnez le nom de la source de données en haut de la page, puis tapez un nom de source de données unique.

b. Dans la liste déroulante Base de données, sélectionnez une base de données.

c. Sous Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.

d. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.