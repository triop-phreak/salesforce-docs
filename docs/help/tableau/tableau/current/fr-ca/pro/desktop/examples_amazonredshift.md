---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82424594701ce786ef7a2be533a35cf9ae1ff7b68ba73460384a0411c2011847
title: Amazon Redshift
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_amazonredshift.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_amazonredshift.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbd5b6f8f6bbec91ccc453f353996f7ee11e623ad1582895428006ece47b7fbf
description: Connect Tableau to an Amazon Redshift database and set up the data source, including OAuth.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Amazon Redshift

Cet article décrit comment connecter Tableau à une base de données Amazon Redshift et configurer la source de données. Pour obtenir des instructions sur la configuration d’OAuth avec Amazon Redshift, consultez l’article Set Up Amazon Redshift IAM OAuth dans la [documentation de Tableau Server](https://help.tableau.com/current/server/fr-ca/config_oauth_redshift_iam.htm) ou la [documentation de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/config_oauth_redshift_iam.htm). Pour plus d’informations sur l’utilisation d’Identity Center pour l’autorisation, consultez [Configurer l’Oauth pour Amazon Redshift et IAM Identity Center](https://help.tableau.com/current/server/fr-ca/config_oauth_redshift_iam_idc.htm).

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur et numéro de port qui héberge la base de données à laquelle vous souhaitez vous connecter
- Nom de la base de données
- Authentification :
    
    - Nom d’utilisateur et mot de passe
    - Oauth utilisant le type de fédération [IAM](https://help.tableau.com/current/server/fr-ca/config_oauth_redshift_iam.htm)
        - Le fournisseur OAuth doit d’abord être installé
        - Rôle IAM
    
    - Oauth utilisant le type de fédération [IAM IDC](https://help.tableau.com/current/server/fr-ca/config_oauth_redshift_iam_idc.htm)
        - Le fournisseur OAuth doit d’abord être installé
        - Espace de nom IDC (facultatif)
- Vous vous connectez à un serveur SSL?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion avec Redshift

1. Sur la page Connexion, sous À un serveur, sélectionnez Amazon Redshift.
2. Entrez le nom du serveur qui héberge la base de données, le numéro de port, et le nom de la base de données à laquelle vous souhaitez vous connecter.
3. Pour Authentification, sélectionnez soit Nom d’utilisateur et mot de passe soit OAuth comme type d’authentification, puis renseignez les champs d’authentification nécessaires à votre sélection.
    - Nom d’utilisateur et mot de passe : Entrez le nom d’utilisateur et le mot de passe en option.
    - OAuth :
        - Dans le champ Type de fédération, sélectionnez soit Rôle IAM soit Identity Center.
            - Pour Rôle IAM, entrez l’ARN du rôle AWS en option et choisissez si vous utiliserez Fédération de groupe.
            
            **Remarque :** L’ARN du rôle AWS est requis si vous utilisez les modules d’extension d’authentification par défaut.
            
            - Pour Identity Center, entrez l’espace de nom Identity Center.
        - Sélectionnez le fournisseur OAuth préconfiguré que vous allez utiliser.
4. (Facultatif) Cochez la case Afficher les autres bases de données pour activer la possibilité de parcourir d’autres bases de données tout en restant connecté à votre base de données initiale. Cela peut servir à se connecter à des bases de données externes, y compris des partages de données.
    
    **Remarque :**Cette fonctionnalité est disponible à partir de la version 2025.2 et nécessite le pilote Redshift ODBC 2.x. Si vous publiez sur Tableau Cloud, vous devez utiliser Bridge en raison d’un problème avec le pilote.
5. Cochez la case Nécessite SSL lors de la connexion à un serveur SSL.
6. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
7. (Facultatif) Sélectionnez l’onglet Avancé pour entrer les paramètres de pilote personnalisés au besoin pour modifier la connexion.
8. Cliquez sur Se connecter pour lancer la connexion.

Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.

## Configurer la source de données

Dans la page Source de données, procédez comme suit :

1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
2. Dans la liste déroulante Schéma, sélectionnez un schéma ou utilisez la zone de texte pour rechercher un schéma par nom.
3. Sous Table, sélectionnez une table ou utilisez la zone de texte pour rechercher une table par son nom.
4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
    
    Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

### Personnaliser la connexion à l’aide des paramètres du pilote

Il peut arriver que vous souhaitiez modifier la connexion établie avec le connecteur Amazon Redshift. Depuis Tableau 2019.2.1, vous pouvez le faire en ajoutant les paramètres du pilote à la chaîne de connexion dans la zone de texte Paramètres personnalisés du pilote :

**Remarque :** vous ne pouvez pas modifier les paramètres du pilote que Tableau génère ; vous pouvez seulement ajouter des paramètres.

Dans cet exemple, agarcia saisit les paramètres qui permettent l’authentification fédérée à l’aide du fournisseur d’identités :

DbUser=agarcia;AutoCreate=1;AuthType=Plugin;plugin\_name=Ping;IAM=1;idp\_host=idp.business-example.com;idp\_port=443;preferred\_role=arn:aws:iam::12345:role/dev;partner\_spid=urn:amazon:webservices;

Dans cet exemple, vous limitez le nombre de lignes récupérées à 1000 :

Fetch=1000;

Pour plus de détails sur les paramètres du pilote, consultez [Options de configuration du pilote ODBC](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-options.html) sur le site Web Amazon AWS.

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

- [Optimiser votre déploiement Amazon Redshift et Tableau Software pour améliorer les performances](https://www.tableau.com/fr-ca/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - Document technique Tableau (inscription ou authentification requise).
- [Explorer l’analyse de mégadonnées avec Amazon Redshift](https://www.tableau.com/fr-ca/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Webinaire à la demande Tableau (inscription ou authentification requise).