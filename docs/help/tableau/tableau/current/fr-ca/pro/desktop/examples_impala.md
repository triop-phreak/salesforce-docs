---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e01fe11016f5fe4bf840148046c11e609c24d93895497dd77a70cea8ca63df23
title: Impala
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 985ae5f0df74ddd14a18214b44201599686ebf0c6b8bde6fcd24e519956bb75a
description: Connect Tableau to an Impala database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Impala

Cet article décrit comment connecter Tableau à une base de données Impala et configurer la source de données.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom et port du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter
- Méthode d’authentification :
    
    - Pas d’authentification
    - Kerberos
    - Nom d’utilisateur
    - Nom d’utilisateur et mot de passe
    - OAuth 2.0/OIDC
- Type de transport (nom d’utilisateur et authentification par mot de passe seulement) : 
    
    - Binaire
    - SASL
- Les informations d’identification pour la connexion dépendent de la méthode d’authentification que vous choisissez et peuvent inclure les éléments suivants :
    
    - Nom d’utilisateur
    - Mot de passe
    - Domaine
    - Hôte FQDN
    - Nom de service
- Vous vous connectez à un serveur SSL?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

Remarque : Assurez-vous d’utiliser les pilotes disponibles les plus récents. Pour obtenir les pilotes les plus récents, consultez [Impala](http://www.tableau.com/fr-ca/support/drivers) sur la page de téléchargement des pilotes Tableau.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Impala. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur qui héberge la base de données et le numéro du port à utiliser. Le port 21050 est le port par défaut .
    2. Dans la liste déroulante **Authentification**, sélectionnez la méthode d’authentification à utiliser :
        
        - Sélectionnez **Aucune authentification** si le serveur n’exige pas d’informations d’identification pour l’accès
        - Sélectionnez **Kerberos** si votre environnement l’exige
        - Sélectionnez **Nom d’utilisateur** si le serveur n’exige qu’un nom d’utilisateur
        - Sélectionnez **Nom d’utilisateur et mot de passe** si le serveur est protégé par un mot de passe
        - Sélectionnez **Se connecter avec OAuth** pour utiliser OAuth 2.0/OIDC afin de fédérer l’identité d’un IdP externe vers Impala, et sélectionnez le **fournisseur OAuth** que vous avez configuré. Pour plus d’informations sur la configuration de cette option, consultez [Configurer OAuth externe pour Impala](https://help.tableau.com/current/pro/desktop/fr-ca/config_oauth_impala.htm).
    3. Entrez l’information demandée. Les informations qui vous sont demandées dépendent de la méthode d’authentification que vous choisissez.
    4. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    5. Sélectionnez Se connecter.
        
        Cochez la case Nécessite SSL lors de la connexion à un serveur SSL.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit : 
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Schéma, sélectionnez l’icône de recherche ou saisissez le nom du schéma dans la zone de texte et sélectionnez l’icône de recherche, puis sélectionnez le schéma.
    3. Dans la zone de texte Table, sélectionnez l’icône de recherche ou saisissez le nom de la table et cliquez sur l’icône de recherche, puis sélectionnez la table.
    4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).
        
        **Remarque :** Ce type de base de données prend uniquement en charge les opérations de jointure de type Égal à (=).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

## Autres articles de cette section