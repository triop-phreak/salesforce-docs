---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 663b9709e53cd9e1a7a2c6b4ca2018c3b5d2e3ebe826db41ff8726d1c0b75449
title: Connexion OLAP Teradata
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc5d4e2f7f66d5027bbfdebbeed4045ed45c1eb29dc4ed71efe6745e90be15ce
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Teradata OLAP Connector

Cette rubrique décrit comment établir une connexion Teradata OLAP.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Nom de connexion
- Nom d’utilisateur et mot de passe

Utilisez ce connecteur avec Tableau Desktop sur un ordinateur Windows.

Lorsque vous vous connectez aux données Teradata OLAP, vous faites votre choix parmi une liste de connexions, dont chacune représente un nom de source de données système (DSN). Une connexion apparaît dans la liste déroulante si un DSN existe pour cette connexion. Vous pouvez utiliser l’utilitaire de l’administrateur de source de données Windows ODBC pour créer un DSN système ou contacter votre administrateur de base de données

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau, et sous Connexion, sélectionnez Connecteur Teradata OLAP. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Sélectionnez une connexion dans la liste déroulante.
    2. Entrez votre nom d’utilisateur et votre mot de passe pour vous connecter au serveur.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur de réseau ou de base de données pour une aide supplémentaire.
    3. Sélectionnez Connexion.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Recherchez ou sélectionnez un catalogue.
    3. Recherchez ou sélectionnez un cube à partir du catalogue.
    4. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Utiliser des données Teradata OLAP

Les ensembles nommés issus d’une source de données Teradata OLAP sont affichés dans la zone Ensembles du volet Données de Tableau. Vous pouvez interagir avec ces ensembles nommés de la même manière qu’avec d’autres ensembles personnalisés dans Tableau. Pour plus d’informations, consultez [Créer des ensembles](https://help.tableau.com/current/pro/desktop/fr-fr/sortgroup_sets_create.htm). À condition que l’administrateur de la base de données ait activé cette fonctionnalité, il est possible de consulter les données de base pour les sources de données Teradata OLAP. Pour plus d’informations, consultez [Afficher les données sous-jacentes](https://help.tableau.com/current/pro/desktop/fr-fr/inspectdata_viewdata.htm).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.