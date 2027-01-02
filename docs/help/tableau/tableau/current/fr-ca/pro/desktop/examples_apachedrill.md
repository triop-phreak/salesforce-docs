---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6ac2e21d7661d93486a759f05d2f5d93046a64dfa37785cca3ec6997afd4e79
title: Apache Drill
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8556d0bae166a4e76c1a1c02c324cc92b139e60c03db3fc995fdb28bf1aec34a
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

Avant de commencer, rassemblez les informations de connexion suivantes :

- Type de connexion :
    
    - Direct : nom du serveur
    - Zookeeper : quorum et ID de groupement
- Authentification :
    
    - Aucune authentification
    - Nom d’utilisateur et mot de passe

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Apache Drill. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Sélectionnez la méthode de Connexion :
        
        - Direct \- Entrez le nom Serveur.
        - Zookeeper - Entrez le Quorum et l’ID de groupement.
    2. Sélectionnez la méthode d’Authentification :
        
        - Pas d’authentification
        - Nom d’utilisateur et mot de passe - Entrez votre nom d’utilisateur et votre mot de passe.
    3. Sélectionnez Connexion.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans Schéma, sélectionnez un schéma dans la liste déroulante.
    3. Sous Table, sélectionnez une table et faites-la glisser sur l’espace de travail.
        
        Pour plus d’information sur la connexion à plusieurs tables, consultez [Lier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/joining_tables.htm).
    4. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.