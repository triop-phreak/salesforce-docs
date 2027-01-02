---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98c94f3d519a735601f82cbbad9ab39ecfd66007d39b5222a8d224851d60928c
title: SAP SuccessFactors
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aeb0ef7f364189b68b50ad302c44b608600141c24e2fde9033167f03a467a87
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# SAP SuccessFactors

Cet article décrit comment connecter Tableau à une application SAP SuccessFactors et configurer la source de données.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- ID de compte d’environnement
- Informations d’authentification

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez SuccessFactors. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez l’ID de l’application.
    2. Entrez les informations d’authentification.
    3. Sélectionnez **Connexion**.
    
    **Remarque** : si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si vous ne parvenez toujours pas à vous connecter, contactez votre administrateur de réseau ou de base de données.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention d’appellation de la source de données qui aide d’autres utilisateurs à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante **Base de données**, sélectionnez une base de données.
    3. Sous **Table**, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.
    
    ## Voir également
    
    - [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
    - [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.