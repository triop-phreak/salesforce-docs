---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aea81607b5456231f546b872ea4f32e97ecd998cb75b5509dc44fc4e9cb493d2
title: Jira
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fffec851af59ba34f8d43fdbbb70c12dfdd9e695f87b5f814cd7a4936bb0abf7
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Jira

Cet article décrit comment connecter Tableau à Jira et configurer la source de données.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- URL du point de terminaison Jira
- Nom d’utilisateur
- Jeton ou mot de passe de l’API

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Jira. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez l’**URL** et l’**utilisateur** du point de terminaison Jira.
    2. Sélectionnez un **schéma d’authentification** et entrez le jeton d’API ou le mot de passe requis.
    3. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit : 
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Base de données, sélectionnez l’icône de recherche, ou saisissez le nom du schéma dans la zone de texte et sélectionnez l’icône de recherche, puis sélectionnez le schéma.
    3. Dans la zone de texte Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table.
    4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.