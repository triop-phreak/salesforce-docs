---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 828aca20ebf6fe71a9f3ed58bf22ac141f4a90e5afe1cc3fab5c13490d4a2a17
title: Amazon Athena
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8aa3f642694613746ff28c5395a2c2ac2df85cd8de54574ac0e1f34b0c68754
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Amazon Athena

Cet article décrit comment connecter Tableau à des données Amazon Athena et configurer la source de données. Pour plus d’informations sur l’utilisation d’OAuth/OIDC avec Amazon Athena, consultez [Configurer OAuth IAM Amazon Athena](https://help.tableau.com/current/pro/desktop/fr-ca/amazon_athena_idp.htm).

**Remarque :** pour vous connecter à Amazon Athena, vous avez besoin que les ports 443 (ssl) et 444 soient ouverts.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter. Le format doit être le suivant : athena.\[region\].amazonaws.com. Par exemple : `athena.us-east-1.amazonaws.com`
- Entrez le nom du répertoire intermédiaire S3. Par exemple, `s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- Clés d’accès Amazon Web Services (AWS) (ID de clé d’accès et clé d’accès secrète). Pour plus d’informations, consultez [Clés d’accès](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys) sur le site Web d’AWS.
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

> [!TIP]
> 
> **Conseil :** Pour prendre en charge plusieurs utilisateurs et groupes de travail, vous pouvez ajouter un groupe de travail dans le champ du serveur. Par exemple : `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Amazon Athena. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur.
    2. Entrez le nom du répertoire intermédiaire S3.
    3. Entrez votre ID de clé d’accès AWS dans le champ Nom d’utilisateur.
    4. Entrez votre clé d’accès secrète AWS dans le champ Mot de passe.
    5. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    6. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sous **Connexions**, sélectionnez la source de données par défaut.
    2. Sélectionnez le catalogue et la base de données avec lesquels vous souhaitez travailler.
    3. Faites glisser une ou plusieurs tables vers votre espace de travail.
    4. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

> [!TIP]
> 
> **Conseil** : Si vous ne voyez que la valeur par défaut **CatalogueDonnéesAws** dans le menu déroulant Catalogue, vous pouvez ajouter la ligne `MetadataRetrievalMethod=ProxyAPI` ligne vers un fichier athena.properties pour contourner le problème. Pour plus d’informations, consultez [Personnaliser les connexions JDBC en utilisant un fichier de propriétés](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file).

## Personnaliser les connexions JDBC

Amazon Athena utilise une connexion JDBC que vous pouvez personnaliser en utilisant un fichier de propriétés. Pour plus d’informations, consultez [Personnaliser les connexions JDBC en utilisant un fichier de propriétés](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) dans la communauté Tableau.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

- [Se connecter à vos données S3 avec le connecteur Amazon Athena dans Tableau 10.3](https://www.tableau.com/fr-ca/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) (et ultérieur) - Billet du blogue Tableau avec lien vers les ressources Amazon Athena.
- [Tableau Desktop ne parvient pas à se connecter à Amazon Athena via un proxy, avec le code d’erreur 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=fr-ca)  : article de la base de connaissances Tableau incluant les étapes de résolution du problème.

## Autres articles de cette section