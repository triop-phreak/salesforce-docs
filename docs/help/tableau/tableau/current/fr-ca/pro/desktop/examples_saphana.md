---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e548dcf1517061ea1dbd7d173ee5b98fd53d9299c5d553a70c797c3bc5ee616f
title: SAP HANA
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_saphana.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_saphana.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 783768a58d9b7fad432eba2bb9994866186a1b4e11c181ec7222ef4c7a692391
description: Connect Tableau to an SAP HANA database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# SAP HANA

Cet article décrit comment connecter Tableau à une base de données SAP HANA et configurer la source de données.

**Remarque :** ce connecteur utilise des pilotes JDBC pour Mac, Linux et Windows. Utilisez le pilote JDBC version 2.7.15 ou ultérieure pour éviter les problèmes de connexion.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Effectuez-vous une connexion sur un seul nœud ou sur plusieurs nœuds?
    - Un seul nœud : nom du serveur de base de données et numéro de port.
    - Plusieurs nœuds : nom du serveur de base de données, nom d’hôte et numéros de port.

- Authentification :
    - Authentification Windows (Windows uniquement)
    - Kerberos (Mac uniquement)
    - Nom d’utilisateur et mot de passe
    - Oauth 2.0/OIDC. Pour plus d’informations sur la configuration, consultez [Configurer OAuth externe pour SAP HANA](https://help.tableau.com/current/pro/desktop/fr-ca/config_oauth_hana.htm).
- Vous vous connectez à un serveur SSL?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez SAP HANA.
    
    1. Sélectionnez le type de connexion :
        
        - Un seul nœud : Entrez le nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter, et le numéro de port si vous utilisez un port autre que le port par défaut.
        - Plusieurs nœuds : Entrez le nom d’hôte et le numéro de port de chaque serveur, en les séparant par une virgule. Par exemple :
            
            `host1:30015,host2:30015,host3:30015`
    2. Sélectionnez le mode de connexion au serveur :
        
        **Windows :**
        
        - Sélectionnez Utiliser l’authentification Windows si votre environnement prend en charge l’authentification unique (SSO).
        - Si le serveur est protégé par un mot de passe et que vous n’êtes pas dans un environnement Kerberos, sélectionnez Utiliser un nom d’utilisateur et un mot de passe spécifiques. Vous devez entrer le nom d’utilisateur et le mot de passe.
        - Sélectionnez Se connecter avec OAuth pour utiliser OAuth 2.0/OIDC afin de fédérer l’identité d’un IdP externe vers HANA, et sélectionnez le fournisseur OAuth que vous avez configuré. Pour plus d’informations sur la configuration, consultez [Configurer OAuth externe pour SAP HANA](https://help.tableau.com/current/pro/desktop/fr-ca/config_oauth_hana.htm).
        
        **Mac :**
        
        - Sélectionner Kerberos
        - Sélectionnez Utiliser un nom d’utilisateur et un mot de passe spécifiques.
        - Sélectionnez Se connecter avec OAuth pour utiliser OAuth 2.0/OIDC afin de fédérer l’identité d’un IdP externe vers HANA, et sélectionnez le fournisseur OAuth que vous avez configuré. Pour plus d’informations sur la configuration, consultez [Configurer OAuth externe pour SAP HANA](https://help.tableau.com/current/pro/desktop/fr-ca/config_oauth_hana.htm).
    3. Cochez la case Nécessite SSL lors de la connexion à un serveur SSL.
    4. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    5. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Schéma, sélectionnez l’icône de recherche ou saisissez le nom du schéma dans la zone de texte et sélectionnez l’icône de recherche, puis sélectionnez le schéma.
    3. Dans la zone de texte Table, sélectionnez l’icône de recherche ou saisissez le nom de la table et cliquez sur l’icône de recherche, puis sélectionnez la table.
        
        Tableau Desktop prend également en charge la connexion aux fonctions de table SAP HANA, qui apparaissent sous Procédures stockées dans le volet gauche de la page Source de données.
    4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        L’affichage par défaut est celui des étiquettes de colonne.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).
        
        Remarque : Lorsque vous créez une jointure automatique avec une vue analytique, si une des tables contient des variables, assurez-vous que la table contenant les variables se trouve à gauche. Dans le cas contraire, la jointure risque de ne pas retourner les résultats attendus.

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Convertir une hiérarchie de niveaux SAP HANA en une hiérarchie utilisateur

Lorsque vous créez une source de données ou un classeur SAP HANA, vous pouvez créer votre propre hiérarchie à utiliser uniquement dans Tableau. Tableau prend en charge les hiérarchies de niveaux créées dans SAP HANA à partir de la version 2019.4. Lorsque vous connectez Tableau à une vue de calcul SAP HANA comportant une hiérarchie de niveaux, la structure de la hiérarchie de niveaux SAP HANA apparaît dans le volet Données. Si vous souhaitez modifier la hiérarchie de niveaux SAP HANA dans Tableau, vous devez convertir la hiérarchie de niveaux SAP HANA en une hiérarchie utilisateur.

> [!WARNING]
> 
> **Avertissement :** Après avoir converti une hiérarchie de niveaux SAP HANA en une hiérarchie utilisateur, vous ne pouvez pas l’annuler. Si vous décidez d’utiliser la hiérarchie de niveaux SAP HANA au lieu de la hiérarchie utilisateur, vous devez recommencer.

Pour convertir en une hiérarchie utilisateur, procédez comme suit :

1. Dans le volet Données, sélectionnez la hiérarchie.
2. Dans le menu déroulant, sélectionnez Convertir dans la hiérarchie des utilisateurs.

![Groupe de champs de dimension avec l’option permettant de convertir dans la hiérarchie des utilisateurs.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/sap_hana_hierarchy.png)

## Personnaliser les connexions JDBC

Sur Mac et Linux, SAP HANA utilise une connexion JDBC. Vous pouvez personnaliser la connexion JDBC en utilisant un fichier .properties. Pour plus d’informations, consultez [Personnaliser les connexions JDBC en utilisant un fichier .properties](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) dans la communauté Tableau.

## Installer les certificats SSL approuvés sur un Mac

Si vous souhaitez utiliser SSL/TLS pour chiffrer les communications entre Tableau Desktop et votre base de données, vous devez ajouter des certificats au magasin de confiance des certificats Java. Cette opération est requise si votre base de données utilise des certificat autosignés. Pour connecter Tableau Desktop à votre base de données à l’aide de SSL/TLS, procédez comme suit :

1. Démarrez l’application Terminal et accédez au répertoire Java Home. Il se trouve dans /Library/Internet Plug-Ins/JavaAppletPlugin.plugin/Contents/Home, sauf si vous avez installé le JDK ou défini la variable d’environnement JAVA\_HOME.
2. Exécutez la commande suivante :
    
    bin/keytool -importcert -keystore cacerts -alias <certificate name>  -file <path to certificate file>

**Remarque :** depuis Tableau version 2020.2, vous pouvez importer un certificat personnalisé dans la chaîne de clé « Système ». Pour plus d’informations, consultez [SSL unilatéral pour les connexions JDBC](https://help.tableau.com/current/pro/desktop/fr-ca/jdbc_ssl_config.htm).

## Sélectionner des variables et des paramètres d’entrée

Si la table que vous utilisez comporte des variables ou des paramètres requis ou facultatifs, la boîte de dialogue Variables et paramètres d’entrée s’ouvre. Dans Tableau Prep, vous devez entrer ces données dans la section Variables et paramètres de l’onglet Paramètres de l’étape de saisie pour définir ces valeurs. Pour plus d’informations, consultez la rubrique« Se connecter aux données SAP HANA » dans [Se connecter aux données](https://help.tableau.com/current/prep/fr-ca/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

![Fenêtre de saisie de valeurs pour des variables et paramètres ou pour l’ajout d’une nouvelle variable.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example_variables_input_parameters.png)

- Les variables et les paramètres requis affichent leur valeur actuelle ou la valeur **\*Requis**.
- Les variables et les paramètres facultatifs affichent leur valeur actuelle ou sont laissés vides.
- La variable est demandée lorsque le classeur est ouvert en sélectionnant la case à cocher sous Invite.

Sélectionnez une variable ou un paramètre, puis affectez-lui une valeur. Répétez cette opération pour chaque valeur nécessaire et pour toute valeur optionnelle que vous souhaitez inclure, puis sélectionnez **OK**.

Remarque : vous pouvez utiliser les invites SAP HANA basées sur les requêtes SQL.

## Prise en charge de l’authentification unique (SSO) pour SAP HANA

Vous pouvez accéder aux données, publier des sources de données et publier des classeurs sur Tableau Server sans avoir à ressaisir votre nom d’utilisateur et votre mot de passe en configurant SAP HANA pour prendre en charge l’authentification unique (SSO). Pour utiliser l’authentification unique, vous devez publier les sources de données et les classeurs sur Tableau Server avec l’authentification Identifiants de l’utilisateur Viewer. Pour activer l’authentification Identifiants de l’utilisateur Viewer, vous devez vous connecter à SAP HANA en utilisant l’authentification Windows sur un ordinateur Windows ou l’authentification Kerberos sur un Mac. Pour plus d’informations, consultez [Publier sur le serveur](#hana_publish_sso).

- Tableau Desktop nécessite la version 1.00.85 du pilote SAP HANA ou une version ultérieure.
- Vous devez configurer Tableau Server pour prendre en charge l’authentification unique pour SAP HANA. Pour plus d’informations, consultez [Configurer SAP HANA pour l’authentification unique](https://help.tableau.com/current/server/fr-ca/help.htm#config_sap_hana_sso.htm "SSO SAP HANA") dans l’aide de Tableau Server.

### Connexion au serveur

Vous pouvez vous connecter au serveur SAP HANA en saisissant le nom du serveur. Sinon vous pouvez sélectionner Utiliser l’authentification Windows sur un ordinateur Windows ou l’authentification Kerberos sur un Mac. Pour terminer, cliquez sur Se connecter.

### Publier sur le serveur

Vous n’avez pas à saisir vos identifiants pour accéder à une source de données ou à un classeur si vous les publiez sur Tableau Server en activant l’authentification unique. Pour activer l’authentification unique lorsque vous publiez une source de données ou un classeur sur Tableau Server, procédez comme suit :

1. Sélectionnez Serveur, Publier la source de données ou Serveur, Publier le classeur.
2. Dans **Sources de données**, sélectionnez Modifier.
3. Dans la boîte de dialogue Gérer les sources de données, suivez la procédure suivante :
    
    - Sélectionnez le type de publication : Intégré dans le classeur ou Publié séparément.
    - Sélectionnez Identifiants du Viewer pour l’Authentification.
4. Sélectionnez Publier.

## Comment actualiser les extraits HANA lorsque vous utilisez SSO

Vous pouvez utiliser l’utilitaire d’extrait de données Tableau pour automatiser la tâche d’actualisation d’extrait. Par exemple, la commande suivante actualise un extrait SAP HANA publié portant le nom "mydatasource". Cette commande spécifie ce qui suit :

- Nom de votre serveur Tableau Server
- Nom de la source de données à actualiser

`C:\Program Files\Tableau\Tableau 10.2\bin>tableau refreshextract --server https://mytableauserver --datasource mydatasource`

Pour plus d’information sur l’utilitaire, consultez [Utilitaire de ligne de commande Tableau Data Extract](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_TDE.htm).

## Conseils de performance

### Utiliser la collection de métadonnées de colonnes

Tableau prend en charge la collection de métadonnées de colonne, ce qui améliore le temps de chargement de certaines vues.

Lorsque Tableau lit les métadonnées de colonne pour une table ou une vue, elle utilise une requête préparée sur la table par défaut.

**Remarque :** la collecte de métadonnées de colonne est généralement l’option la plus précise, mais son traitement peut prendre un certain temps.

Vous pouvez désactiver les métadonnées de requête préparées à l’aide d’un fichier TDC. Lorsque vous utilisez la collection de métadonnées de colonne, Tableau utilise l’API ODBC, SQLColumns. Bien que cette méthode soit plus rapide, elle peut ne pas être aussi précise. Utilisez cette option avec prudence et seulement si elle semble être une approche adaptée à vos données. Utilisez les fonctionnalités suivantes pour activer les métadonnées de colonne par le biais de SQLColumns :

- CAP\_ODBC\_METADATA\_SUPPRESS\_EXECUTED\_QUERY
- CAP\_ODBC\_METADATA\_SUPPRESS\_PREPARED\_QUERY

**Remarque :** pour appliquer ces fonctionnalités à des tables temporaires, vous devez installer Tableau Server 2019.3.6 ou ultérieur.

### Exemple de TDC pour SAP HANA

Votre fichier TDC peut se présenter comme dans l’exemple suivant.

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='saphana' enabled='true' version='9.3'>
<vendor name='saphana' />
<driver name='saphana' />
<customizations>
<customization name='CAP\_ODBC\_QUERY\_USE\_PREPARE\_PARAMETER\_MARKER' value='yes' />
</customizations>
</connection-customization>

Pour plus d’information sur l’utilisation des fichiers TDC, consultez « Créer un fichier TDC » dans la rubrique [Personnalisation et réglage de connexions ODBC.](https://help.tableau.com/current/pro/desktop/fr-ca/odbc_customize.htm)

> [!IMPORTANT]
> 
> **Important :** Assurez-vous que enabled=’true’ fait partie de votre ligne connection-customization.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

- [Configurer OAuth externe pour SAP HANA](https://help.tableau.com/current/pro/desktop/fr-ca/config_oauth_hana.htm) - Configurez votre connexion pour utiliser un IdP externe.
- [Configurer SSL pour les connexions JDBC :](https://help.tableau.com/current/pro/desktop/fr-ca/jdbc_ssl_config.htm) information générale sur l’installation de certificats SSL de confiance pour les connexions JDBC.
- [Personnaliser les connexions SAP HANA pour activer le chiffrement SAML :](https://community.tableau.com/s/question/0D54T00000G54siSAB/customize-sap-hana-connections-to-enable-saml-encryption) article portant sur l’activation du chiffrement en créant un fichier TDC.
- [Tableau et JDBC :](https://help.tableau.com/current/pro/desktop/fr-ca/jdbc_tableau.htm) conseils d’utilisation et de dépannage des pilotes JDBC avec Tableau.
- [Personnalisation et optimisation des connexions](https://help.tableau.com/current/pro/desktop/fr-ca/connect_customize.htm) : décrit comment utiliser les fichiers TDC et .properties pour personnaliser les connexions.
- [Utilisation d’un fichier TDC avec Tableau Server :](https://kb.tableau.com/articles/howto/using-a-tdc-file-with-tableau-server?lang=fr-ca) article de la Base de connaissances Tableau sur l’utilisation d’un fichier TDC avec Tableau Server.

## Autres articles de cette section