---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7115716561e60616d389c6c4df5f82bdf53759e08a52854fd83de23b1e6abddb
title: SAP SuccessFactors
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b11e434022fe1f1c2cc24b81bb188d805cc2a14b32540ebe186fe896af98de2
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# SAP SuccessFactors

Cet article décrit comment connecter Tableau à une application SAP SuccessFactors et configurer la source de données.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- ID de compte d’environnement
- Informations d’authentification

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez SuccessFactors. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez l’ID de l’application.
    2. Entrez l’information d’authentification.
    3. Sélectionnez **Se connecter**.
    
    **Remarque :** Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si vous ne parvenez toujours pas à vous connecter, contactez votre administrateur de réseau ou de base de données.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention d’appellation de la source de données qui aide d’autres utilisateurs à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante **Base de données**, sélectionnez une base de données.
    3. Sous **Table**, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.
    
    ## Voir également
    
    - [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
    - [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.