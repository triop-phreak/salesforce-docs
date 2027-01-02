---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7893a8e5e478e91d7fee68919606cef4c1c9080e5382c887ca83d02979c628b
title: Connecteur PostgreSQL - Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84bc39f09ad19439889c870d328865ab5df4c5c1e25add5fdcdfbcd696ffe4d1
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# PostgreSQL

Cet article décrit comment connecter Tableau à une base de données PostgreSQL et configurer la source de données.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Le nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter
- Nom de la base de données
- Méthode d’authentification : Authentification intégrée ou nom d’utilisateur et mot de passe
- Vous vous connectez à un serveur SSL?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez PostgreSQL. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter.
    2. Entrez le nom de la base de données.
    3. Sélectionnez le mode de connexion au serveur. Spécifiez si vous voulez utiliser l’Authentification intégrée ou l’option Nom d’utilsateur et mot de passe. Si le serveur est protégé par un mot de passe et que vous n’êtes pas dans un environnement Kerberos, vous devez entrer le nom d’utilisateur et le mot de passe.
        
        **Remarque :** Si vous utilisez un Mac et qu’il n’est pas correctement lié au domaine, le Mac ne sait pas que Kerberos est utilisé dans le domaine, et la liste déroulante Authentification n’est pas disponible.
        
        Cochez la case Nécessite SSL lors de la connexion à un serveur SSL.
    4. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    5. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sous Table, sélectionnez une table ou utilisez la zone de texte pour rechercher une table par son nom.
        
        Depuis Tableau version 2019.2, vous pouvez vous connecter à des colonnes de données spatiales. Pour plus d’informations, consultez [Connexion aux données spatiales dans une base de données](https://help.tableau.com/current/pro/desktop/fr-ca/maps_spatial_sql.htm).
    3. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

**Remarque :** nous vous déconseillons d’utiliser [pgBouncer](https://www.pgbouncer.org/config.html) étant donné que Tableau repose sur des connexions avec état. Si vous devez utiliser pgBouncer avec Tableau, vous devez le configurer de la manière suivante.

server\_reset\_query=DISCARD ALL (valeur par défaut)

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.