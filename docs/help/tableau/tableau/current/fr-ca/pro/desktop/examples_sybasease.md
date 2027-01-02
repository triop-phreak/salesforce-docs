---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 183962cdf32f58077c034579b3fcc25c2de7e616565053faaf14d3811404d76a
title: SAP Sybase ASE
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_sybasease.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_sybasease.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81d5c2f0b577f07c6dfc7983eb3e758e84995b8f424ea69110d0eea7770d1d3d
description: Connect Tableau to an SAP Sybase ASE database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# SAP Sybase ASE

Cet article décrit comment connecter Tableau à une base de données SAP Sybase ASE et configurer la source de données.

Tableau se connecte à la version 15.2 et ultérieures de Sybase ASE.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur auquel vous souhaitez vous connecter, numéro de port, et si vous utilisez l’authentification unique, nom du service
- Méthodes d’authentification : authentification intégrée (authentification unique), ou nom d’utilisateur et mot de passe
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

Utilisez ce connecteur avec Tableau Desktop sur un ordinateur Windows.

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez SAP Sybase ASE. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur auquel vous souhaitez vous connecter et précisez le port à utiliser. Vous pouvez aussi entrer le nom du service. Si vous utilisez l’authentification unique, vous devez entrer le nom du service.
    2. Sélectionnez la méthode d’Authentification :
        
        Authentification - Sélectionnez cette option si votre environnement est configuré pour l’authentification unique (SSO).
        
        Nom d’utilisateur et mot de passe - Entrez votre nom d’utilisateur et votre mot de passe pour vous connecter au serveur.
    3. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    4. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Base de données, sélectionnez une base de données ou utilisez la zone de texte pour rechercher une base de données par nom.
    3. Dans la liste déroulante Schéma, sélectionnez un schéma ou utilisez la zone de texte pour rechercher un schéma par nom.
    4. Sous Table, sélectionnez une table ou utilisez la zone de texte pour rechercher une table par son nom.
        
        Vous pouvez également spécifier une procédure stockée dans la base de données. Pour accéder aux procédures stockées, il convient de configurer la base de données de manière appropriée avec un serveur lié. Il peut s’agir d’un serveur distant ou d’un pointeur vers la base de données elle-même (appelé aussi _bouclage_). Pour plus d’informations, consultez [Utiliser une procédure stockée](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_stored_procedures.htm).
    5. Faites glisser une table ou une procédure stockée vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour commencer l’analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

Remarque : l’authentification Kerberos pour SAP Sybase ASE ne prend pas en charge la délégation. Cela signifie que si vous avez sélectionné Authentification intégrée, vous ne pouvez pas utiliser Informations d’identification du Viewer comme méthode d’Authentification lorsque vous publiez un classeur ou une source de données sur Tableau Server. Vous pouvez uniquement utiliser Compte Exécuter en tant que serveur, et le compte Exécuter en tant qu’utilisateur Tableau Server doit avoir un compte dans la base de données SAP Sybase ASE.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.