---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da9ef5fc0789f8f0bbe494efbba4a5f68be765d6bbd0a3ededb34d3a08a4e3fc
title: Databricks
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5417a19a1bf7334a0e2c533904bf1d1abc0e2b76375b99e670220fa590ed6cc3
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Databricks

Cet article décrit comment connecter Tableau à une base de données Databricks et configurer la source de données.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter
- Chemin d’accès HTTP à la source de données
- Méthode d’authentification :
    - Connexion à Databricks (recommandé)
    - Jeton d’accès personnel
    - Principal de service
- Identifiants de connexion liés à la méthode d’authentification choisie :
    - Informations de connexion Databricks (OAuth)
    - Mot de passe de jeton d’accès personnel
    - Principal de service : ID client et secret
- Obtenez les détails de connexion pour une ressource de calcul Databricks.
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Databricks. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le Nom d’hôte du serveur.
    2. Entrez le Chemin d’accès HTTP de la source de données.
    3. Sélectionnez la méthode d’Authentification : Connexion à Databricks (recommandé), Jeton d’accès personnel ou Principal de service.
        
        Remarque : l’authentification de base à l’aide d’un nom d’utilisateur et d’un mot de passe Databricks a atteint sa fin de vie en juillet 2024. Pour plus d’informations, voir [End of life for Databricks-managed passwords](https://docs.databricks.com/en/security/auth/password-deprecation.html) (Fin de vie des mots de passe gérés par Databricks)
    4. Entrez les informations d’identification pour la méthode d’authentification que vous avez choisie :
        
        - Pour une connexion Databricks, connectez-vous avec votre application OAuth configurée. Pour plus d’informations, voir [Configure Databricks sign-on from Tableau Server](https://docs.databricks.com/en/integrations/configure-oauth-tableau.html) (Configurer la connexion à Databricks depuis Tableau Server).
        - Pour un jeton d’accès personnel, tapez le **Mot de passe** correspondant. (Voir [Personal Access Tokens](https://docs.databricks.com/aws/en/dev-tools/auth/pat) (Jetons d’accès personnels) sur le site Web de Databricks pour plus d’informations sur les jetons d’accès.)
        - Pour le principal de service, fournissez un ID client et un secret. (Pour plus d’informations sur la gestion des principaux de service Databricks, consultez [Gérer les principaux de service](https://docs.databricks.com/aws/en/admin/users-groups/manage-service-principals) sur le site Web Databricks.)
    5. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, voir [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-fr/connect_basic_initialsql.htm).
    6. Sélectionnez Connexion.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur de réseau ou de base de données pour une aide supplémentaire.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sous Schéma, sélectionnez une table ou utilisez la zone de texte pour rechercher un schéma par son nom.
    3. Sous Table, sélectionnez une table ou utilisez la zone de texte pour rechercher une table par son nom.
    4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, voir [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-fr/customsql.htm).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine qualifié complet, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Meilleures pratiques et résolution des problèmes Databricks

Pour en savoir plus sur l’optimisation de vos classeurs, de vos connexions et des performances générales de Tableau, de nombreux conseils sont disponibles dans [Optimiser les performances du classeur](https://help.tableau.com/current/pro/desktop/fr-fr/performance_tips.htm).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.

- Pour plus d’informations sur les meilleures pratiques et la résolution des problèmes lors de l’utilisation de Tableau avec des clusters Databricks, consultez la rubrique [Connecter Tableau et Databricks](https://docs.databricks.com/user-guide/bi/tableau.html) dans la documentation de Databricks.