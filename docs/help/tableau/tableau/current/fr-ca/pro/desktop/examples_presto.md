---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42d1d2303817e4cf433adcb2264254d733cad8b81cf2ef86442553da028aa0ca
title: Presto
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_presto.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_presto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c28e8e77e5ec182eef7929c34387b79aad3c270623cb3169debb209530be222f
description: Connect Tableau to a Presto database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Presto

Cet article décrit comment connecter Tableau à une base de données Presto et configurer la source de données.

Tableau se connecte à Presto 141t depuis Teradata et à Presto localement et aux instances Amazon EMR Presto pour les versions Presto 0.148 et ultérieures.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter
- Catalog
- Méthode d’authentification :
    
    - Nom d’utilisateur
    - LDAP
        
        Remarque : l’authentification LDAP est disponible à partir de Tableau Desktop version 10.3.2.
- Informations de connexion. Vos choix dépendent de la méthode d’authentification que vous sélectionnez et peuvent inclure les éléments suivants :
    
    - Nom d’utilisateur
    - Mot de passe
- Vous vous connectez à un serveur SSL?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

**Remarque :** si vous vous connectez à PrestoDB, téléchargez le pilote approprié à partir de la page PrestoDB. Si vous vous connectez à Trino (anciennement PrestoSQL), téléchargez le pilote approprié à partir de la page Trino. Le pilote Trino ne fonctionne que dans les versions Tableau 2021.3, 2021.2.2, 2021.1.5, 2020.4.8, 2020.3.12 et ultérieures.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Presto. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur auquel vous souhaitez vous connecter.
    2. Entrez le nom du catalogue.
    3. Sélectionnez la méthode : Authentification Nom d’utilisateur ou LDAP, et entrez les identifiants qui vous sont demandés.
        
        Cochez la case Nécessite SSL lors de la connexion à un serveur SSL.
    4. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    5. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Schéma, sélectionnez l’icône de recherche ou saisissez le nom du schéma dans la zone de texte et sélectionnez l’icône de recherche, puis sélectionnez le schéma.
    3. Dans la zone de texte Table, sélectionnez l’icône de recherche ou saisissez le nom de la table et cliquez sur l’icône de recherche, puis sélectionnez la table.
    4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

- [SSL unilatéral pour les connexions JDBC](https://help.tableau.com/current/pro/desktop/fr-ca/jdbc_ssl_config.htm) - Configurez l’approbation pour un certificat auto-signé ou d’autorité de certification lorsque vous utilisez SSL à sens unique avec un connecteur JDBC.