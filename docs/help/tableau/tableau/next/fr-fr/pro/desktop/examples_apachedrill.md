---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d8ed00891703f420ef2a8cfa12e3d822d9b3e06925444521ad13efec7278b68
title: Apache Drill
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7f8e90156e76e779e4a847db9d4fe401a896ebcee0ae1b95763afe47d8721c6
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Apache Drill

Cet article décrit comment connecter Tableau à des données Apache Drill et configurer la source de données.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Type de connexion :
    
    - Direct : nom du serveur
    - Zookeeper : quorum et ID de cluster
- Authentification :
    
    - Pas d’authentification
    - Nom d’utilisateur et mot de passe

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Apache Drill. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Sélectionnez la méthode de Connexion :
        
        - Direct \- Entrez le nom Serveur.
        - Zookeeper - Entrez le Quorum et l’ID de cluster.
    2. Sélectionnez la méthode d’Authentification :
        
        - Pas d’authentification
        - Nom d’utilisateur et mot de passe - Entrez votre nom d’utilisateur et votre mot de passe.
    3. Sélectionnez Connexion.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans Schéma, sélectionnez un schéma dans la liste déroulante.
    3. Sous Table, sélectionnez une table et faites-la glisser sur le canevas.
        
        Pour plus d’informations sur la connexion à plusieurs tables, voir [Lier vos données](https://help.tableau.com/v0.0/pro/desktop/fr-fr/joining_tables.htm).
    4. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, voir [Se connecter à une requête SQL personnalisée](https://help.tableau.com/v0.0/pro/desktop/fr-fr/customsql.htm).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine qualifié complet, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/v0.0/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/v0.0/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.