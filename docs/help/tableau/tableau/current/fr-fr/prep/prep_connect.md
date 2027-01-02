---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7cb52bc3b5f6dcf6287f75a1e38e780de7bf9e21ead60bc20079e3ff1dd43fc
title: Connecter Tableau Prep à vos données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_connect.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 284604833dad8307029dfc4da9f39c2ae35c232a03673507bc3cfefd24daf0f7
description: Connect Tableau Prep to your data using built-in, custom, and published connectors.
---
[Passer au contenu principal](#main-content)

# Se connecter aux données

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Tableau Prep vous aide à nettoyer et à organiser vos données pour l’analyse.La première étape de ce processus consiste à identifier les données avec lesquelles vous allez travailler.

Les informations de cette rubrique s’appliquent à toutes les plates-formes, sauf mention spécifique.Pour plus d’informations sur la création de flux sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm) dans l’aide de Tableau Server.

Vous pouvez vous connecter à vos données en utilisant l’un des éléments suivants :

- [Connecteurs intégrés pour les types de données courants](#AboutConnectors)
- [Connecteurs personnalisés pour d’autres types de données](#custom-connectors)
- [Sources de données publiées](#published_datasource)
- [Extraits de données Tableau](#data_extract)
- [Tableau Catalog](#catalog)

## Se connecter via des connecteurs intégrés pour les types de données courants

La manière la plus courante de se connecter aux données est d’utiliser les connecteurs intégrés dans Tableau Prep Builder.Ceux-ci sont disponibles pour les types de données les plus courants, et de nouveaux connecteurs sont ajoutés fréquemment avec les nouvelles versions de Tableau Prep Builder.Pour voir la liste des connecteurs disponibles, ouvrez Tableau Prep Builder ou démarrez un flux sur le Web, puis cliquez sur le bouton Ajouter une connexion![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png) pour voir si le volet gauche contient les connecteurs disponibles sous Connexion.

La plupart des connecteurs intégrés fonctionnent de la même manière sur toutes nos plates-formes et sont décrits dans la rubrique [Connecteurs pris en charge](https://help.tableau.com/current/pro/desktop/fr-fr/exampleconnections_overview.htm) dans l’aide de Tableau Desktop.

**Remarque :** lors de la connexion à une source de données, n’utilisez pas le nom réservé « Nombre d’enregistrements » pour un nom de champ ou un champ calculé.L’utilisation de ce nom réservé entraînera une erreur liée aux autorisations.

### Considérations sur l’utilisation de connecteurs intégrés

- Les types de données VARBINARY ou BINARY ne sont pas pris en charge.Si vous vous connectez à une source de données qui inclut ce type de données, ces champs ne seront pas inclus dans la liste des champs lors de l’étape des données entrantes.Pour plus d’informations, consultez [Tableau Prep Builder : colonnes VARBINARY et BINARY exclues silencieusement pendant l’ingestion des données](https://help.salesforce.com/s/articleView?id=005390299&type=1) dans la base de connaissances.
- Si vous ouvrez un flux dans une version où le connecteur n’est pas pris en charge, le flux peut s’ouvrir mais risque de présenter des erreurs ou de ne pas s’exécuter, à moins que les connexions de données ne soient supprimées.
- Lors de l’utilisation d’un connecteur basé sur MySQL, par défaut, la connexion est sécurisée lorsque SSL est activé.Par contre, Tableau Prep Builder ne prend pas en charge les connexions SSL personnalisées basées sur des certificats pour les connecteurs basés sur MySQL.
- À compter de la version 2025.1, vous pouvez vous connecter à des sources de données sur site, publier votre flux sur Tableau Cloud et l’exécuter de manière programmée.À partir de la version 2026.3.1, cela inclut également Snowflake accessible via un réseau privé (à partir de la version 2026.3.1).Vous aurez besoin d’un client Tableau Bridge configuré dans un pool de clients Bridge, en ajoutant le domaine de votre base de données ou de votre serveur à la Liste d’autorisations de réseau privé.Lorsque vous vous connectez dans Tableau Prep Builder ou sur le Web, assurez-vous que l’URL de votre serveur correspond au domaine configuré dans votre pool de clients Bridge.Pour plus d’informations, consultez [Bases de données](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#cloud_databases) dans la rubrique « Publier un flux sur Tableau Server ou Tableau Cloud ».
- L’exécution de flux Prep Conductor pour actualiser des flux Tableau Prep qui se connectent à des fichiers plats via Bridge n’est pas prise en charge.Pour que les actualisations de flux Prep Conductor réussissent, déplacez le fichier plat vers un emplacement accessible directement par Tableau Cloud (Google Drive, Box, Dropbox, etc.).
- Certains connecteurs, présentés dans les sections ci-dessous, ont des exigences différentes lorsqu’ils sont utilisés avec Tableau Prep Builder.
- Depuis la version 2025.3, lorsque vous vous connectez à Tableau Server ou Tableau Cloud depuis Tableau Prep Builder, vous pouvez choisir de vous authentifier à l’aide du navigateur intégré fourni avec Tableau Prep ou d’utiliser le navigateur par défaut de votre ordinateur.Pour plus d’informations, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#before-you-publish).
- À partir de la version 2026.3, si vous avez activé les paramètres d’optimisation des flux pour activer toutes les fonctionnalités d’optimisation ou autoriser à fédérer des tables au sein de la même connexion de base de données, Tableau Prep transfère autant de travail de traitement que possible directement au moteur de votre base de données source plutôt que de l’effectuer sur votre ordinateur local ou sur Tableau Server en utilisant Hyper.Pour plus d’informations, consultez [Optimisation des performances des flux](https://help.tableau.com/current/prep/fr-fr/prep_optimize_performance.htm).
    
    - **Conservez ces options activées dans les cas suivants** : vous travaillez avec des tables de base de données volumineuses et indexées et souhaitez que Tableau Prep tire parti de l’indexation native de la base de données et de sa puissance de calcul pour minimiser l’utilisation de la mémoire locale et les transferts réseau.
    - **Basculez sur Personnaliser ou désactivez dans les cas suivants** :
        
        - Vous rencontrez des délais d’expiration des requêtes de base de données ou des erreurs de surcharge du serveur.
        - Vous constatez des résultats de jointure inattendus ou des erreurs liées au classement sur des champs de type chaîne.
        - Votre pilote de base de données rencontre des difficultés avec les sous-requêtes SQL complexes générées.

Se connecter aux sources de données cloud à l’aide de Tableau Server ou Tableau Cloud

Vous pouvez vous connecter à des sources de données cloud dans Tableau Prep comme vous le faites dans Tableau Desktop. Par contre, si vous prévoyez de publier des flux qui se connectent aux sources de données cloud et de les exécuter de manière programmée sur votre serveur, vous devrez configurer vos identifiants dans Tableau Server ou Tableau Cloud.

Vous configurez vos informations d’identification dans l’onglet Paramètres de la page Paramètres de Mon compte et vous vous connectez à l’entrée de votre connecteur cloud en utilisant ces mêmes informations d’identification.

#### Tableau Prep Builder

Lors de la publication du flux, dans la boîte de dialogue Publier, cliquez sur Modifier pour modifier la connexion, puis dans le menu déroulant Authentification, sélectionnez Intégrer <vos identifiants>.

Vous pouvez également ajouter des informations d’identification directement à partir de la boîte de dialogue Publier (Tableau Prep Builder version 2020.1.1 et versions ultérieures) lors de la publication de votre flux, puis les intégrer automatiquement dans votre flux lors de la publication.Pour plus d’informations, consultez [Publier un flux depuis Tableau Prep Builder](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#Publish).

Si vous n’avez pas configuré les informations d’identification enregistrées et que vous sélectionnez Inviter l’utilisateur dans le menu déroulant Authentification , après avoir publié le flux, vous devez modifier la connexion et saisir vos informations d’identification dans l’onglet Connexions dans Tableau Server ou Tableau Cloud, sinon le flux échouera lors de l’exécution.

#### Tableau Prep sur le Web

Dans la création Web, vous pouvez intégrer des informations d’identification à partir du menu supérieur sous Fichier > Identifiants de connexion.Pour plus d’informations, consultez [Publier des flux](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm#publishing-flows) dans l’aide de Tableau Server.

![Le menu Fichier affichant le sous-menu Identifiants de connexion, Intégrer dans le flux publié pour intégrer vos identifiants de connexion de données dans un flux lorsqu’il est publié.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_embed_credentials.png)

Dans Tableau Prep Builder version 2019.4.1, les connecteurs cloud suivants ont été ajoutés et sont également disponibles lors de la création ou de la modification de flux sur le Web :

- Box
- DropBox
- Google Drive
- OneDrive

Pour plus d’informations sur la connexion à vos données à l’aide de ces connecteurs, consultez la rubrique d’aide [consacrée aux connecteurs](https://help.tableau.com/current/pro/desktop/fr-fr/exampleconnections_overview.htm) dans l’aide de Tableau Desktop.

Se connecter à des données Salesforce

_Pris en charge dans Tableau Prep Builder à partir de la version 2020.2.1 et lors de la création de flux sur le Web dans Tableau Server et Tableau Cloud à partir de la version 2020.4._

Tableau Prep Builder prend en charge la connexion aux données à l’aide du connecteur Salesforce, tout comme Tableau Desktop, mais avec quelques différences.

- Tableau Prep Builder prend en charge tout type de jointure de votre choix.
- SQL personnalisé peut être créé dans Tableau Prep Builder 2022.1.1 ou version ultérieure.Les flux qui utilisent SQL personnalisé peuvent être exécutés et les étapes existantes peuvent être modifiées dans la version 2020.2.1 ou ultérieure.
- L’utilisation d’une connexion standard pour créer votre propre connexion personnalisée n’est pas prise en charge actuellement.
- Vous ne pouvez pas modifier le nom de la source de données par défaut pour choisir un nom unique ou personnalisé.
- Si vous prévoyez de publier des flux sur Tableau Server et que vous souhaitez utiliser les informations d’identification enregistrées, l’administrateur du serveur devra configurer Tableau Server avec un ID de client OAuth et un secret sur le connecteur.Pour plus d’informations, voir [Modifier Salesforce.com OAuth sur des informations d’identification enregistrées](https://help.tableau.com/current/server/fr-fr/config_oauth_sfdc.htm) dans l’aide de Tableau Server.
- Pour exécuter une actualisation incrémentielle sur les entrées de flux qui utilisent le connecteur Salesforce, vous devez utiliser Tableau Prep Builder version 2021.1.2 ou ultérieure.Pour plus d’informations sur l’utilisation de l’actualisation incrémentielle, consultez [Actualiser les données de flux à l’aide d’une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm).

Tableau Prep importe les données en créant un extrait.Seuls les extraits sont actuellement pris en charge pour Salesforce.Le chargement de l’extrait initial peut prendre un certain temps en fonction de la quantité de données incluse.Vous verrez une minuterie dans l’étape des données entrantes pendant le chargement des données.

Pour plus d’informations sur l’utilisation du connecteur Salesforce, consultez [Salesforce](https://help.tableau.com/current/pro/desktop/fr-fr/examples_salesforce.htm) dans l’aide de Tableau Desktop et de la création Web.

Connexion à Salesforce Data Cloud

Vous pouvez vous connecter aux données qui utilisent Salesforce Data Cloud à l’aide du connecteur Salesforce Data Cloud (publié dans Tableau Cloud en octobre 2023).Pour plus d’informations, consultez [Connecter la création Web Tableau Cloud à Salesforce Data Cloud](https://help.tableau.com/current/online/fr-fr/config_oauth_sfdc_cdp_online.htm).

Pour vous connecter aux données Salesforce Data Cloud, utilisez le connecteur Salesforce Data Cloud.Le connecteur Salesforce Data Cloud reconnaît les espaces de données, présente des étiquettes d’objet plus claires et est optimisé par des requêtes accélérées.

1. Dans le volet Connexions, sélectionnez Salesforce Data Cloud dans la liste des connecteurs Tableau Server.
2. Dans la boîte de dialogue Salesforce Data Cloud, cliquez sur Connexion.
3. Connectez-vous à Salesforce avec votre nom d’utilisateur et votre mot de passe.
4. Sélectionnez Autoriser.
5. Fermez le volet du navigateur.
6. Dans Tableau Prep, sélectionnez un espace de données pour afficher les tables.
7. Sélectionnez une table.

Se connecter aux données Google BigQuery

Tableau Prep Builder prend en charge la connexion aux données à l’aide de Google BigQuery, tout comme Tableau Desktop.

Vous devez configurer les informations d’identification pour que Tableau Prep communique avec Google BigQuery.Si vous prévoyez de publier des flux sur Tableau Server ou Tableau Cloud, les connexions OAuth doivent également être configurées pour ces applications.

**Remarque** : Tableau Prep ne prend actuellement pas en charge l’utilisation des attributs de personnalisation de Google BigQuery.

- [Configurer OAuth pour Google](https://help.tableau.com/current/server/fr-fr/config_oauth_google.htm) - Configuration des connexions OAuth pour Tableau Server.
- [Connexions OAuth](https://help.tableau.com/current/online/fr-fr/protected_auth.htm) - Configuration des connexions OAuth pour Tableau Cloud.

#### Configurer SSL pour se connecter à Google BigQuery (MacOS uniquement)

Si vous utilisez Tableau Prep Builder sur Mac et que vous utilisez un proxy pour vous connecter à BigQuery, vous devez modifier la configuration SSL pour vous connecter à Google BigQuery

**Remarque** : aucune étape supplémentaire n’est requise pour les utilisateurs de Windows.

Pour configurer SSL pour les connexions OAuth à Google BigQuery, suivez les étapes suivantes :

1. Exportez le certificat SSL de votre proxy vers un fichier, par exemple proxy.cer.Vous pouvez trouver votre certificat dans `Applications > Utilities > Keychain Access >System > Certificates (under Category)`.
2. Localisez la version de java que vous utilisez pour exécuter Tableau Prep Builder.Par exemple : `/Applications/Tableau Prep Builder 2020.4.app/Plugins/jre/lib/security/cacerts`
3. Ouvrez l’invite de commande Terminal et exécutez la commande suivante pour votre version de Tableau Prep Builder :
    
    **Remarque** : la commande keytool doit être exécutée à partir du répertoire qui contient la version de java que vous utilisez pour exécuter Tableau Prep Builder.Vous devrez peut-être modifier les répertoires avant d’exécuter cette commande.Par exemple : `cd /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.1.1/Plugins/jre/bin`.Ensuite, lancez la commande keytool.
    
    `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder <version>/Plugins/jre/lib/security/cacerts -storepass changeit`
    
    **Exemple** : `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`

Si un message FileNotFoundException (accès refusé) s’affiche lors de l’exécution de la commande keytool, essayez d’exécuter la commande avec des autorisations élevées.Par exemple : `sudo keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`.

#### Configurer et gérer vos informations d’identification Google BigQuery

Les informations d’identification que vous utilisez pour vous connecter à Google BigQuery à l’étape des données entrantes doivent correspondre aux informations d’identification définies dans l’onglet Paramètres de la page Mes paramètres de compte pour Google BigQuery dans Tableau Server ou Tableau Cloud.

Si vous sélectionnez des informations d’identification différentes ou aucune information d’identification dans votre paramètre d’authentification lors de la publication de votre flux, le flux échouera avec une erreur d’authentification jusqu’à ce que vous modifiiez la connexion pour le flux dans Tableau Server ou Tableau Cloud.

Pour modifier les informations d’identification, procédez comme suit :

1. Dans Tableau Server ou Tableau Cloud, dans l’onglet Connexions, sur la connexion Google BigQuery, cliquez sur Plus d’actions![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png).
2. Sélectionnez Modifier la connexion.
3. Sélectionnez les informations d’identification enregistrées qui sont configurées dans l’onglet Paramètres de la page Paramètres de Mon compte.

#### Se connecter avec un fichier de Compte de service (JSON)

_Pris en charge dans Tableau Prep Builder à partir de la version 2021.3.1.L’accès au Compte de service n’est pas disponible lors de la création de flux sur le Web_.

1. Ajoutez un Compte de service en tant qu’informations d’identification enregistrées.Pour plus d’informations, consultez [Modifier Google OAuth pour utiliser les informations d’identification enregistrées](https://help.tableau.com/current/server/fr-fr/config_oauth_google.htm).
2. Connectez-vous à Google BigQuery en utilisant votre e-mail ou votre numéro de téléphone, puis sélectionnez Suivant.
3. Dans Authentification, sélectionnez Se connecter avec un fichier de Compte de service (JSON).
4. Entrez le chemin d’accès du fichier ou utilisez le bouton Parcourir pour le rechercher.
5. Cliquez sur Connexion.
6. Entrez votre mot de passe pour continuer.
7. Sélectionnez Accepter pour autoriser Tableau à accéder à vos données Google BigQuery.Vous serez invité à fermer le navigateur.

#### Se connecter avec OAuth

_Pris en charge dans Tableau Prep Builder à partir de la version 2020.2.1 et lors de la création de flux sur le Web dans Tableau Server et Tableau Cloud à partir de la version 2020.4._

1. Connectez-vous à Google BigQuery en utilisant votre e-mail ou votre numéro de téléphone, puis sélectionnez Suivant.
2. Dans Authentification, sélectionnez Se connecter avec OAuth.
3. Cliquez sur Connexion.
4. Entrez votre mot de passe pour continuer.
5. Sélectionnez Accepter pour autoriser Tableau à accéder à vos données Google BigQuery.Vous serez invité à fermer le navigateur.

Pour plus d’informations sur la configuration et la gestion de vos informations d’identification, consultez les rubriques suivantes :

[Gérer vos paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm) dans l’aide de Tableau Desktop et de la création Web.

[Publier un flux depuis Tableau Prep Builder](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#Publish) pour obtenir des informations sur le paramétrage des options d’authentification lors de la publication d’un flux.

[Afficher et résoudre les erreurs](https://help.tableau.com/current/server/fr-fr/prep_conductor_monitor_flow.htm#view-and-resolve-errors) pour obtenir des informations sur la résolution des erreurs de connexion dans Tableau Server ou Tableau Cloud.

Connexion à Snowflake

_Pris en charge dans Tableau Prep Builder et Tableau Cloud à partir de la version 2026.3.1._

Tableau Prep prend en charge la connexion à des instances Snowflake dans des réseaux privés ou utilisant Private Link.Lors de l’exécution de flux Prep dans Tableau Cloud, les requêtes sont acheminées en toute sécurité via votre pool de clients Tableau Bridge au lieu de passer par Internet.

#### Conditions préalables

1. Assurez-vous que le client Tableau Bridge est configuré pour utiliser un pool de clients Bridge (pas le pool par défaut) dans Tableau Cloud, sous Paramètres > Bridge.
2. Ajoutez l’adresse de votre serveur Snowflake (par exemple : privatelink.snowflakecomputing.com) à la Liste d’autorisations de réseau privé pour votre pool de clients Tableau Bridge nommé.

Pour plus d’informations, consultez [Configurer les pools](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm).

#### Connexion et publication

1. Dans Tableau Prep Builder, connectez-vous à Tableau Cloud (Serveur > Connexion).
2. Dans le volet Connexions, sélectionnez Snowflake.Saisissez ensuite vos identifiants de serveur, puis sélectionnez votre base de données et votre schéma.
3. Créez votre flux, puis dans l’étape de sortie, sélectionnez Enregistrer la sortie sur en tant que Source de données publiée.
4. Dans le menu supérieur, sélectionnez Serveur > Publier le flux.
5. Dans la boîte de dialogue Publier le flux, dans la section Connexions, sélectionnez Modifier.
6. Sélectionnez la case à cocher Connexion directe, intégrez vos identifiants et publiez le flux.
7. Ouvrez le flux dans Tableau Cloud, puis exécutez le flux.

Se connecter aux données SAP HANA

_Pris en charge dans Tableau Prep Builder à partir de la version 2019.2.1 et lors de la création de flux sur le Web dans Tableau Server et Tableau Cloud à partir de la version 2020.4._

Tableau Prep Builder, Tableau Server et Tableau Cloud prennent en charge la connexion aux données à l’aide de SAP HANA, tout comme Tableau Desktop, mais avec quelques différences.

Connectez-vous à la base de données à l’aide de la même procédure que celle utilisée dans Tableau Desktop.Pour plus d’informations, consultez [SAP HANA](https://help.tableau.com/current/pro/desktop/fr-fr/examples_saphana.htm).Après vous être connecté et avoir recherché votre table, faites glisser la table vers l’espace de travail pour commencer à créer votre flux.

**Remarque** : ce connecteur requiert Tableau Server version 2019.2 et versions ultérieures pour exécuter le flux de manière programmée.Si vous utilisez une version de serveur antérieure, vous pouvez actualiser les données de flux à l’aide de l’interface de ligne de commande.Pour plus d’informations sur l’exécution de flux depuis la ligne de commande, consultez [Actualiser les fichiers de sortie du flux depuis la ligne de commande](https://help.tableau.com/current/prep/fr-fr/prep_run_commandline.htm).Pour plus d’informations sur la compatibilité des versions, consultez [Compatibilité de version avec Tableau Prep](https://help.tableau.com/current/prep/fr-fr/prep_conductor_compatibility.htm).

- Si votre base de données SAP HANA comprend des variables et des paramètres, vous devrez entrer ces données dans la section Variables et paramètres de l’onglet Paramètres dans l’étape des données entrantes pour définir ces valeurs.Pour les versions plus anciennes de Tableau Prep (2026.1 et versions antérieures), accédez à l’onglet Variable et paramètres de l’étape des données entrantes.
- La connexion aux sources de données SAP HANA utilisant des valeurs de variables et de paramètres n’est prise en charge que pour les sources de données en direct.Cette option n’est pas prise en charge pour les sources de données publiées SAP HANA.
- À partir de Tableau Cloud version 2026.2, vous pouvez vous connecter à des sources de données SAP HANA locales qui incluent des variables et des paramètres via Tableau Bridge.
- Depuis Tableau Prep Builder version 2019.2.2 et sur le Web à partir de la version 2020.4.1, vous pouvez utiliser SQL initial pour interroger votre connexion.Si vous avez plusieurs valeurs pour une variable, vous pouvez sélectionner la valeur dont vous avez besoin dans une liste déroulante.

**Entrer des variables et des paramètres**

1. Connectez-vous à votre source de données SAP HANA.
2. Dans le volet Entrée de l’onglet Paramètres , sélectionnez les variables et les opérandes que vous souhaitez utiliser.
    
    ![Entrée SAP HANA pour les paramètres et les variables](/tableau/current/fr-fr/prep/fr-fr/Img/prep_SAPHANA_262.png)
    
    Dans les versions antérieures (2026.1 et antérieures), sélectionnez l’onglet Variables et paramètres, puis sélectionnez les variables et les opérandes que vous souhaitez utiliser.
    
    ![Si vous avez plusieurs valeurs pour une variable, vous pouvez sélectionner la valeur dont vous avez besoin dans une liste déroulante.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_SAPHANA.png)
3. Faites votre choix dans une liste de valeurs prédéfinies ou entrez des valeurs personnalisées pour interroger votre base de données et renvoyer les valeurs dont vous avez besoin ou ajouter des variables supplémentaires.Cliquez sur le bouton Plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) dans la section Variables et sélectionnez une variable et un opérande, puis entrez une valeur personnalisée.
    
    ![Ajoutez des valeurs supplémentaires en cliquant sur le signe Plus dans la section Variables et sélectionnez une variable et un opérande, puis entrez une valeur personnalisée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_SAPHANA2.png)

Se connecter à des fichiers et des bases de données spatiales

_Pris en charge dans Tableau Prep Builder à partir de la version 2020.2.1 et lors de la création de flux sur le Web dans Tableau Server et Tableau Cloud à partir de la version 2020.4._

Vous pouvez vous connecter à des fichiers de données spatiales et à des sources de données spatiales dans Tableau Prep Builder ou lors de la création ou de la modification de flux sur le Web.

**Remarque** : les types de fichiers .shp ne sont pas pris en charge actuellement sur le Web.Si vous avez besoin de vous connecter à ce type de fichier, vous pouvez vous y connecter dans Tableau Prep Builder, puis publier votre flux sur votre serveur.

Tableau Prep prend en charge les types de connexion suivants :

- Formats de fichier de données spatiales
    - Tableau Prep Builder : fichiers de formes Esri, bases de données géographiques de fichiers Esri, KML, TopoJSON, GeoJSON, extraits, MapInfo MID/MIF, fichiers TAB et fichiers de formes compressés.
    - Tableau Server et Tableau Cloud : fichiers de formes compressés, KML, TopoJSON, GeoJSON, bases de données géographiques de fichiers Esri et extraits.
- Bases de données spatiales (Amazon Redshift, Microsoft SQL Server, Oracle et PostgreSQL).

À partir de la version 2026.1, vous pouvez créer des champs calculés à l’aide de fonctions spatiales et lier des données spatiales dans l’étape Jointure via l’opérateur Intersections.Pour plus d’informations, consultez [Créer des calculs et des jointures de données spatiales](https://help.tableau.com/current/prep/fr-fr/prep_spatial_calculations_and_joins.htm).

Vous pouvez également combiner des tables spatiales avec des tables non spatiales à l’aide d’une jointure standard et envoyer des données spatiales à un fichier d’extrait (.hyper).La visualisation de données spatiales sur une carte Tableau Prep n’est pas prise en charge actuellement.

#### Opérations de nettoyage prises en charge

Lorsque vous travaillez avec des données de fichiers de données spatiales, certaines opérations de nettoyage ne sont pas prises en charge.Seules les opérations de nettoyage suivantes sont disponibles dans Tableau Prep lorsque vous utilisez des données de fichier de formes.

- Filtres : uniquement pour supprimer les valeurs null ou inconnues
- Renommer le champ
- Dupliquer le champ
- Conserver uniquement le champ
- Supprimer le champ
- Créer un champ calculé

#### Avant de vous connecter

Avant de vous connecter à des fichiers de données spatiales, assurez-vous que les fichiers suivants sont dans le même répertoire :

- **Fichiers de formes Esri** : Le dossier doit contenir des fichiers .shp, .shx, .dbf et .prj, ainsi que les fichiers .zip du fichier de formes Esri.
- **Bases de données géographiques de fichiers Esri :** le dossier doit contenir le fichier .gdb ou .zip de la base de données géographiques du fichier.
- **Fichiers KML** : le dossier doit contenir le fichier .kml.(Aucun autre fichier n’est requis.)
- **Fichiers GeoJSON** : le dossier doit contenir le fichier .geojson (aucun autre fichier n’est requis.)
- **Fichiers TopoJSON** : le dossier doit contenir le fichier .json ou .topojson.(Aucun autre fichier n’est requis.)

#### Se connecter à des fichiers de données spatiales

1. Effectuez l’une des actions suivantes :
    
    - Ouvrez Tableau Prep Builder et cliquez sur le bouton Ajouter une connexion![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png).
    - Ouvrez Tableau Server ou Tableau Cloud.À partir du menu Explorer, cliquez sur Nouveau > Flux.
2. Dans la liste des connecteurs, sélectionnez Fichier de données spatiales.
    
    Les champs de données spatiales sont affectés au type de données spatiales et ne peuvent pas être modifiés.Si les champs proviennent d’un fichier de données spatiales, le champ se voit attribuer un nom de champ par défaut, « Geometry ».Si les champs proviennent d’une base de données spatiales, les noms de champ de base de données sont affichés.Si Tableau ne peut pas déterminer le type de données, le champ s’affiche sous le nom « Null ».
    
    ![Tableau Prep avec des données spatiales.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_spatial.png)

Se connecter à l’aide d’ODBC

_Pris en charge dans Tableau Prep Builder à partir de la version 2019.2.2.Ce type de connecteur n’est pas encore pris en charge pour la création de flux sur le Web._

Si vous avez besoin de vous connecter à des sources de données ne figurant pas dans le volet Connexions, vous pouvez vous connecter à n’importe quelle source de données avec le connecteur Autres bases de données (ODBC) qui prend en charge la norme SQL et implémente l’API ODBC.La connexion aux données à l’aide du connecteur Autres bases de données (ODBC) fonctionne comme dans Tableau Desktop, à quelques différences près :

- Vous ne pouvez vous connecter qu’avec l’option DSN (nom de la source de données).
- Pour publier et exécuter votre flux dans Tableau Server, le serveur doit être configuré avec un DSN correspondant.
    
    **Remarque** : l’exécution, depuis la ligne de commande, de flux qui incluent le connecteur Autres bases de données (ODBC) n’est pas prise en charge actuellement.
- Il existe une expérience de connexion unique à la fois pour Windows et MacOS.Les invites liées aux attributs de connexion pour les pilotes ODBC (Windows) ne sont pas prises en charge.
- Seuls les pilotes 64 bits sont pris en charge par Tableau Prep Builder.

#### Avant de vous connecter

Pour vous connecter à vos données à l’aide du connecteur Autres bases de données (ODBC), vous devez installer le pilote de base de données et configurer votre DSN (nom de la source de données).Pour publier et exécuter des flux vers Tableau Server, le serveur doit également être configuré avec un DSN correspondant.

> [!IMPORTANT]
> 
>  : Tableau Prep Builder ne prend en charge que les pilotes 64 bits.Si vous avez déjà installé et configuré un pilote 32 bits, vous devrez peut-être le désinstaller, puis installer la version 64 bits si le pilote n’autorise pas l’installation simultanée des deux versions.

1. Créez un DSN à l’aide de l’Administrateur de source de données ODBC (64 bits) (Windows) ou de l’utilitaire ODBC Manager (MacOS).
    
    Si l’utilitaire n’est pas installé sur votre Mac, vous pouvez en télécharger un depuis [(www.odbcmanager.net](http://www.odbcmanager.net/) par exemple) ou vous pouvez modifier manuellement le fichier odbc.ini.
2. Dans l’Administrateur de sources de données ODBC (64 bits) (Windows) ou dans l’utilitaire ODBC Manager (MacOS), ajoutez une nouvelle source de données, sélectionnez le pilote de la source de données et cliquez sur Terminer.
    
    ![Liste des pilotes pour la configuration d’une nouvelle source de données dans Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_odbc_driver_setup.png)
3. Dans la boîte de dialogue Configuration du pilote ODBC, saisissez les informations de configuration telles que le nom du serveur, le port, le nom d’utilisateur et le mot de passe.Cliquez sur Tester (si votre boîte de dialogue comporte cette option) pour vérifier que votre connexion est correctement établie, puis enregistrez votre configuration.
    
    **Remarque** : Tableau Prep Builder ne prenant pas en charge les invites liées aux attributs de connexion, vous devez donc définir ces informations lors de la configuration du DNS.
    
    Cet exemple montre la boîte de dialogue de configuration d’un connecteur MySQL.
    
    ![Fenêtre de configuration de la source de données du connecteur MySWL.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_odbc_driver_setup2.png)

#### Connexion à l’aide d’autres bases de données (ODBC)

1. Ouvrez Tableau Prep Builder et cliquez sur le bouton Ajouter une connexion![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png).
2. Dans la liste des connecteurs, sélectionnez Autres bases de données (ODBC).
3. Dans la boîte de dialogue Autres bases de données (ODBC), sélectionnez un DSN dans la liste déroulante et entrez le nom d’utilisateur et le mot de passe.Cliquez ensuite sur Connexion.
    
    ![Fenêtre de connexion aux autres bases de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_ODBC_signin.png)
4. Dans le volet Connexions, sélectionnez votre base de données dans la liste déroulante.
    
    ![Liste des connexions aux autres bases de données Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_ODBC_connection.png)

Connexion aux données Microsoft Excel et nettoyage à l’aide de l’Interpréteur de données

_Pris en charge pour les connexions directes à Microsoft Excel uniquement.L’interpréteur de données n’est actuellement pas disponible pour les fichiers Excel stockés dans des lecteurs cloud._

**Remarque** : l’exécution de Tableau Prep Conductor pour actualiser les flux Tableau Prep qui se connectent à des fichiers plats via Bridge n’est pas prise en charge.Pour que les actualisations de flux Prep Conductor réussissent, déplacez le fichier plat vers un emplacement accessible directement par Tableau Cloud (Google Drive, Box, Dropbox, etc.).

Lorsque vous travaillez avec des fichiers Microsoft Excel, vous pouvez utiliser l’Interpréteur de données pour détecter les sous-tables dans vos données et supprimer les informations superflues afin de préparer vos données pour l’analyse.Lorsque vous activez l’Interpréteur de données, il détecte ces sous-tables et les répertorie en tant que nouvelles tables dans la section Tables du volet Connexions.Vous pouvez aussi les déposer dans le volet Flux.

Si vous désactivez l’Interpréteur de données, ces tables sont supprimées du volet Connexions.Si ces tables sont déjà utilisées dans le flux, il en résulte des erreurs de flux provenant des données manquantes.

**Remarque** : actuellement, l’interpréteur de données détecte uniquement les sous-tables dans vos feuilles de calcul Excel et ne prend pas en charge la spécification de la ligne de départ pour les fichiers texte et les feuilles de calcul.De plus, les tables détectées par l’interpréteur de données ne sont pas incluses dans les résultats de recherche de l’union avec caractère générique.

L’exemple ci-dessous montre les résultats de l’utilisation de l’Interpréteur de données pour une feuille de calcul Excel dans le volet Connexions.L’Interpréteur de données a détecté deux sous-tables supplémentaires.

<table><tbody><tr><th>Avant l’Interpréteur de données</th><th>Après l’Interpréteur de données</th></tr><tr><td><img src="https://help.tableau.com/current/prep/fr-fr/Img/prep_DIbefore.png" alt="La case à cocher Utiliser l’Interpréteur de données dans le volet Connexions de Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/fr-fr/Img/prep_DIafter.png" alt="Les résultats de l’Interpréteur de données s’affichent dans la section Tables du volet Connexions dans Tableau Prep, affichant une liste des sous-tables trouvées."></td></tr></tbody></table>

Pour utiliser l’Interpréteur de données, complétez les étapes suivantes :

1. Sélectionnez Se connecter aux données puis sélectionnez Microsoft Excel.
2. Sélectionnez votre fichier et cliquez sur Ouvrir.
3. Activez la case à cocher Utiliser l’interpréteur de données.
4. Faites glisser la nouvelle table vers le volet **Flux** pour l’inclure dans votre flux.Pour supprimer l’ancienne table, faites un clic droit sur l’étape des données entrantes pour l’ancienne table, et sélectionnez Supprimer.

## Se connecter à l’aide de connecteurs personnalisés

Lorsque Tableau Prep ne fournit pas de connecteur intégré pour vos données basées sur ODBC et JDBC, vous pouvez utiliser un connecteur personnalisé.Vous pouvez :

- Utiliser un connecteur créé par un partenaire.Pour plus d’informations sur les connecteurs dans Exchange, consultez la section [Utiliser des connecteurs créés par des partenaires](#partner_connect).
- Utiliser un connecteur personnalisé créé avec le SDK Tableau Connector.Le SDK pour connecteurs fournit des outils permettant de créer un connecteur personnalisé pour les données basées sur ODBC ou JDBC.Pour plus d’informations, consultez [Connecteurs créés avec Tableau Connector SDK](https://help.tableau.com/current/pro/desktop/fr-fr/examples_connector_sdk.htm) dans l’aide de Tableau Desktop.

Les connecteurs personnalisés pour les données basées sur ODBC et JDBC sont pris en charge dans Tableau Prep Builder version 2020.4.1 et versions ultérieures.

Pour les développeurs de connecteurs, voir [Exécuter votre connecteur](https://tableau.github.io/connector-plugin-sdk/docs/run-taco) pour plus d’informations.

Certains connecteurs personnalisés nécessitent l’installation d’un pilote supplémentaire.Si une invite s’affiche pendant le processus de connexion, suivez les invites pour télécharger et installer le pilote requis.Les connecteurs personnalisés ne peuvent pas être utilisés avec Tableau Cloud à ce stade.

#### Utiliser des connecteurs créés par des partenaires

Des connecteurs créés par des partenaires ou d’autres connecteurs personnalisés sont disponibles dans le volet Connexion.Ces connecteurs sont répertoriés sous Connexions supplémentaires et sont également disponibles dans la page [Connecteurs Tableau Exchange](https://extensiongallery.tableau.com/connectors).

1. Cliquez sur Connexions dans le volet de gauche.
2. Dans la section Connecteurs supplémentaires du volet Connexion, cliquez sur le connecteur que vous souhaitez utiliser.
3. Cliquez sur Installer et redémarrer Tableau.
    
    Une fois le connecteur installé, il apparaît dans la section **Vers un serveur** du volet Connexion.

**Remarque** : si vous recevez un avertissement signalant un problème de chargement des connecteurs, installez le fichier .taco dont vous avez besoin depuis la page [Connecteurs Tableau Exchange](https://extensiongallery.tableau.com/connectors).Si vous êtes invité à installer les pilotes, accédez à [Tableau Exchange](https://extensiongallery.tableau.com/connectors) pour obtenir des instructions et les emplacements de téléchargement du pilote.

## Se connecter à des sources de données publiées

Les sources de données publiées sont celles que vous pouvez partager avec d’autres.Lorsque vous souhaitez mettre une source de données à la disposition d’autres utilisateurs, vous pouvez la publier depuis Tableau Prep Builder (version 2019.3.1 et supérieure) sur Tableau Server ou Tableau Cloud, ou en tant que sortie de votre flux.

Vous pouvez utiliser une source de données publiée comme source de données d’entrée pour votre flux, que vous travailliez dans Tableau Prep Builder ou sur le Web.

**Remarque** : lorsque vous publiez un flux qui inclut une source de données publiée en tant qu’entrée, le publicateur est désigné comme propriétaire par défaut du flux.Lors de son exécution, le flux utilise le propriétaire du flux pour le compte Exécuter en tant que.Pour plus d’informations sur le compte Exécuter en tant que, consultez [Compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-fr/runas.htm).Seul l’administrateur de site ou de serveur peut modifier le propriétaire du flux dans Tableau Server ou Tableau Cloud, et uniquement pour lui-même.

Tableau Prep Builder prend en charge :

- Les sources de données publiées qui incluent des fonctions ou des filtres utilisateur, à partir de Tableau Prep Builder version 2021.1.3.
- Connexions à un seul serveur et site.La connexion à un serveur différent ou au même serveur et à un site différent n’est pas prise en charge.Vous devez utiliser la connexion à un même serveur ou site pour effectuer les opérations suivantes :
    
    - Connexion à la source de données publiée.
    - Publication de la sortie du flux sur Tableau Server ou Tableau Cloud.
    - Programmation de l’exécution du flux sur Tableau Server ou Tableau Cloud.
    
    Si votre flux utilise des sources de données publiées et que vous vous déconnectez du serveur, la connexion au flux est interrompue.Le flux sera dans un état d’erreur et vous ne pourrez pas voir les données de la source de données publiée dans le volet Profil ou la grille de données.

**Remarque :** Tableau Prep Builder ne prend pas en charge les sources de données publiées qui incluent des données multidimensionnelles (cube), des connexions multi-serveurs ou des sources de données publiées avec des tables associées.

Tableau Server et Tableau Cloud prennent en charge :

- Les sources de données publiées avec des fonctions ou des filtres utilisateur, à partir de Tableau Server et Tableau Cloud version 2021.2.
- La création ou la modification d’un flux sur le Web à l’aide d’une source de données publiée (Tableau Server ou Tableau Cloud version 2020.4 et versions ultérieures)
- La connexion aux sources de données publiées (Tableau Server et Tableau Cloud version 2019.3 et versions ultérieures)
    
    **Remarque :** les versions antérieures de Tableau Server peuvent ne pas prendre en charge toutes les fonctionnalités de la source de données publiée.

#### À propos des informations d’identification et des autorisations :

- Vous devez posséder un rôle Explorer ou supérieur sur le site du serveur auquel vous êtes connecté pour vous connecter aux sources de données publiées.Seuls les utilisateurs dotés du rôle Creator peuvent créer ou modifier des flux sur le Web.Pour plus d’informations concernant les rôles sur le site, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server/fr-fr/users_site_roles.htm) dans l’aide de Tableau Server.
- Dans Tableau Prep Builder, l’accès à la source de données est autorisé en fonction de l’identité de l’utilisateur connecté au serveur.Vous ne verrez que les données auxquelles vous avez accès.
- Dans la création Web Prep (Tableau Server et Tableau Cloud), l’accès aux sources de données est également autorisé en fonction de l’identité de l’utilisateur connecté au serveur.Vous ne verrez que les données auxquelles vous avez accès.
    
    Cependant, lorsque vous exécutez le flux manuellement ou de manière programmée, l’accès à la source de données est autorisé en fonction de l’identité du propriétaire du flux.Le dernier utilisateur à publier un flux devient le nouveau propriétaire du flux.
- Les administrateurs de site et de serveur peuvent modifier le propriétaire du flux, mais uniquement pour eux-mêmes.
- Les informations d’identification doivent être intégrées pour se connecter à la source de données publiée.
    
    **Conseil :** si les informations d’identification ne sont pas intégrées pour la source de données, mettez à jour la source de données de manière à les inclure.

### Utilisation de sources de données publiées dans votre flux

Pour vous connecter à une source de données publiée et l’utiliser dans votre flux, suivez les instructions de votre version de Tableau Prep :

Tableau Prep Builder à partir de la version 2020.2.2 et sur le Web

Vous pouvez vous connecter à des sources de données publiées et à d’autres sources qui sont stockées sur Tableau Server ou Tableau Cloud directement depuis le volet Connexion.Si vous avez activé le module [Data Management](https://www.tableau.com/fr-fr/products/add-ons/data-management) avec Tableau Catalog, vous pouvez également rechercher des bases de données et des tables et vous y connecter. Vous pouvez également afficher ou filtrer par métadonnées des sources de données, par exemple les descriptions, les avertissements sur la qualité des données et les certifications.

Pour plus d’informations sur Tableau Catalog, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/dm_catalog_overview.htm).

1. Ouvrez Tableau Prep Builder et cliquez sur le bouton Ajouter une connexion![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png).
    
    Dans la création Web, depuis la page d’accueil, cliquez sur Créer > Flux, ou depuis la page Explorer, cliquez sur Nouveau > Flux.Cliquez ensuite sur Se connecter aux données.
2. Dans le volet Connexion, sous Rechercher des données, sélectionnez Tableau Server.
    
    ![Connexion Tableau Prep à Tableau Server.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_SearchDataCatalog.png)
3. Identifiez-vous pour vous connecter à votre serveur ou à votre site.
    
    Dans la création Web, la boîte de dialogue Recherche de données s’ouvre pour le serveur auquel vous êtes connecté.Depuis la version 2025.3, vous pouvez également sélectionner la méthode d’authentification du serveur (navigateur intégré ou navigateur par défaut).Pour plus d’informations, consultez [Publier un flux sur Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#before-you-publish).
4. Dans la boîte de dialogue Rechercher des données, effectuez une recherche dans la liste des sources de données publiées disponibles.Utilisez l’option de filtre pour filtrer par type de connexion et sources de données certifiées.
5. Sélectionnez la source de données à utiliser, puis cliquez sur Connexion.
    
    Si vous n’êtes pas autorisé à vous connecter à une source de données, la ligne et le bouton Connexion s’affichent en grisé.
    
    **Remarque** : la liste déroulante Type de contenu ne s’affiche pas si vous n’avez pas activé le module Data Management avec Tableau Catalog.Seules les sources de données publiées sont affichées dans la liste.
    
    ![Volet Recherche de données avec sélection du type de contenu Sources de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_SearchDataCatalog2.png)
6. Le source de données est ajoutée au volet Flux.Dans le volet Connexions, vous pouvez sélectionner d’autres sources de données ou utiliser l’option de recherche pour trouver votre source de données et la faire glisser vers le volet Flux afin de créer votre flux.L’onglet Tableau Server dans le volet Entrée affiche des détails sur la source de données publiée.
    
    ![Un flux Tableau Prep affichant une liste de sources de données consultables dans le volet Connexions.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_dai_metadata.png)
7. (Facultatif) Si vous avez activé le module Data Management avec Tableau Catalog, utilisez la liste déroulante Type de contenu pour rechercher des bases de données et des tables.
    
    ![Volet Recherche de données avec sélection du type de contenu Sources de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_SearchDataCatalog3.png)
    
    Vous pouvez utiliser l’option de filtre dans le coin supérieur droit pour filtrer vos résultats par type de connexion, avertissements sur la qualité des données et certifications.
    
    ![Une barre de recherche avec des filtres pour le type de connexion, les avertissements sur la qualité des données et la certification.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_connectto_filter.png)

Tableau Prep Builder version 2020.2.1 et versions antérieures

1. Ouvrez Tableau Prep Builder et cliquez sur le bouton Ajouter une connexion![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png).
2. Dans la liste des connecteurs, sélectionnez Tableau Server.
    
    ![Le volet Connexion de Tableau Prep montrant la connexion à Tableau Server en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_connect_dai.png)
3. Identifiez-vous pour vous connecter à votre serveur ou à votre site.
4. Sélectionnez votre source de données ou utilisez l’option de recherche pour trouver votre source de données et faites-la glisser vers le volet de flux pour démarrer votre flux.L’onglet Tableau Server dans le volet Entrée affiche des détails sur la source de données publiée.
    
    ![Un flux Tableau Prep affichant une liste de sources de données consultables dans le volet Connexions.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_dai_metadata.png)

## Se connecter aux connexions virtuelles

_Pris en charge dans Tableau Prep Builder à partir de la version 2021.4.1 et dans Tableau Server et Tableau Cloud à partir de la version 2021.4.Data Management est nécessaire pour utiliser cette fonctionnalité._

Vous pouvez vous connecter aux données en utilisant des connexions virtuelles pour vos flux.Les connexions virtuelles sont une ressource partageable qui fournit un point d’accès central aux données.

#### À prendre en compte lorsque vous vous connectez à des connexions virtuelles :

- Les informations d’identification de la base de données sont intégrées dans la connexion virtuelle.Il vous suffit de vous connecter à votre serveur pour accéder aux tables dans la connexion virtuelle.
- Les politiques des données qui appliquent la sécurité au niveau des lignes peuvent être incluses dans la connexion virtuelle.Seuls les tables, champs et valeurs auxquels vous avez accès sont affichés lorsque vous utilisez et exécutez vos flux.
- La sécurité au niveau des lignes dans les connexions virtuelles ne s’applique pas à la sortie de flux.Tous les utilisateurs ayant accès à la sortie de flux voient les mêmes données.
- SQL personnalisé et SQL initial ne sont pas pris en charge.
- Les paramètres ne sont pas pris en charge.Pour plus d’informations sur l’utilisation des paramètres dans votre flux, consultez [Créer et utiliser des paramètres dans les flux](https://help.tableau.com/current/prep/fr-fr/prep_parameters.htm).

Pour plus d’informations sur les connexions virtuelles et les stratégies de données, consultez [Tableau Server](https://help.tableau.com/current/server/fr-fr/dm_vconn_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/dm_vconn_overview.htm).

1. Ouvrez Tableau Prep Builder et cliquez sur le bouton Ajouter une connexion![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png).
    
    Dans la création Web, depuis la page d’accueil, cliquez sur Créer > Flux, ou depuis la page Explorer, cliquez sur Nouveau > Flux.Cliquez ensuite sur Se connecter aux données.
2. Dans le volet Connexion, sous Rechercher des données, sélectionnez Tableau Server.
    
    ![Connexion Tableau Prep à Tableau Server.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_SearchDataCatalog.png)
3. Identifiez-vous pour vous connecter à votre serveur ou à votre site.
    
    Dans la création Web, la boîte de dialogue Rechercher des données s’ouvre pour le serveur auquel vous êtes connecté.
4. Cliquez sur Type | Tous.
    
    ![](/tableau/current/fr-fr/prep/fr-fr/Img/prep_search_vconn.png)
5. Sélectionnez Connexions virtuelles.
    
    ![](/tableau/current/fr-fr/prep/fr-fr/Img/prep_select_vconn.png)
6. Sélectionnez la source de données à utiliser, puis cliquez sur Connexion.
7. Le source de données est ajoutée au volet Flux.Dans le volet Connexions, vous pouvez faire votre sélection dans la liste des tables incluses dans la connexion virtuelle et les faire glisser vers le volet Flux pour commencer votre flux.
    
    ![Tables Tableau Prep et aperçu des données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_virtual_connections3.png)

**Remarque** : si vous voyez des opérations Renommer dans le volet Modifications lors de la connexion à une connexion virtuelle, ne les supprimez pas.Tableau Prep génère automatiquement ces opérations pour lesquels créer un mappage et afficher le nom convivial du champ.

## Se connecter aux extraits de données Tableau

Vous pouvez vous connecter à un extrait de données en tant qu’entrée pour votre flux de données.Les extraits sont des sous-ensembles de données enregistrés que vous pouvez créer en utilisant des filtres et en configurant d’autres limites.Les extraits sont enregistrés sous forme de fichiers .hyper.

Pour plus d’informations sur l’enregistrement et l’utilisation d’extraits avec Tableau Prep Builder, consultez [Enregistrer et partager votre travail](https://help.tableau.com/current/prep/fr-fr/prep_save_share.htm).

## Se connecter aux données via Tableau Catalog

Si vous avez activé le module [Data Management](https://www.tableau.com/fr-fr/products/add-ons/data-management) avec Tableau Catalog, vous pouvez également rechercher des bases de données, des fichiers et des tables stockés dans Tableau Server ou Tableau Cloud, et vous y connecter.

Pour plus d’informations sur Tableau Catalog, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/dm_catalog_overview.htm).

## Autres options de connexion

Lorsque vous vous connectez, vous pouvez également voir les options suivantes, selon la connexion que vous choisissez.

### Utiliser SQL personnalisé pour la connexion aux données

Si vous connaissez exactement les informations dont vous avez besoin à partir d’une base de données et que vous maîtrisez l’écriture des requêtes SQL, vous pouvez utiliser des requêtes SQL personnalisées pour vous connecter aux données comme vous le faites dans Tableau Desktop.Vous pouvez utiliser SQL personnalisé pour réunir vos données à travers plusieurs tables, remanier des champs afin de réaliser des jointure entre bases de données, restructurer ou réduire la taille de vos données à analyser, etc.

1. Connectez-vous à votre source de données et, dans le volet Connexions du champ Base de données, sélectionnez une base de données.
2. Cliquez sur le lien SQL personnalisé pour ouvrir l’onglet SQL personnalisé.
    
    ![L’onglet SQL personnalisé dans une étape de saisie de flux Tableau Prep où vous pouvez saisir une requête SQL pour vous connecter aux données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_custom_sql.png)
3. Saisissez ou collez la requête dans la zone de texte, puis cliquez sur Exécuter pour exécuter votre requête.
    
    ![L’onglet SQL personnalisé dans une étape des données entrantes pour le flux Tableau Prep affichant un exemple de requête SQL.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_custom_SQL2.png)
4. Ajoutez une étape de nettoyage dans le volet Flux de manière à ce que seuls les champs pertinents de la requête SQL personnalisée soient ajoutés à votre flux.

### Utiliser SQL initial pour interroger vos connexions

_Pris en charge dans Tableau Prep Builder à partir de la version 2019.2.2 et lors de la création de flux sur le Web à partir de la version 2020.4.1._

Vous pouvez spécifier une commande SQL initiale qui s’exécutera lors de la connexion à la base de données qui la prend en charge.Par exemple, lorsque vous vous connectez à Amazon Redshift, vous pouvez entrer une instruction SQL pour appliquer un filtre lors de la connexion à la base de données de la même manière que vous ajoutez des filtres à l’étape des données entrantes.La commande SQL s’appliquera avant que les données soient échantillonnées et chargées dans Tableau Prep.

Depuis Tableau Prep Builder (version 2020.1.3) et sur le Web, vous pouvez également inclure des paramètres pour transmettre les données de nom d’application, de version et de nom du flux et ainsi inclure des données de suivi lorsque vous interrogez votre source de données.

### Exécuter SQL initial

Pour actualiser vos données et exécuter à nouveau la commande SQL initiale, effectuez l’une des opérations suivantes :

- Modifiez la commande SQL initiale et actualisez l’étape des données entrantes en procédant à une nouvelle connexion.
- Exécutez le flux.La commande SQL initiale est exécutée avant le traitement de toutes les données.
- Exécutez le flux sur Tableau Server ou Tableau Cloud.La commande SQL initiale est exécutée à chaque fois que le flux est exécuté dans le cadre du chargement des données

**Remarque** : le module [Data Management](https://www.tableau.com/fr-fr/products/add-ons/data-management) est nécessaire pour exécuter votre flux sur Tableau Server ou Tableau Cloud.Pour plus d’informations sur Data Management, consultez [À propos de Data Management](https://help.tableau.com/current/server/fr-fr/dm_overview.htm).

![Un formulaire de connexion à Amazon Redshift.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_initialSQL.png)

1. Dans le volet Connexions, sélectionnez, dans la liste, un connecteur prenant en charge SQL initial.
2. Cliquez sur le lien Afficher SQL initial pour développer la boîte de dialogue et entrer vos instructions SQL.

### Inclure des paramètres dans votre expression SQL initiale

_Pris en charge dans Tableau Prep Builder à partir de la version 2020.1.3 et lors de la création de flux sur le Web à partir de la version 2020.4.1._

Vous pouvez transmettre les paramètres suivants à votre source de données pour ajouter des détails supplémentaires concernant votre application Tableau Prep, la version et le nom du flux.Les paramètres TableauServerUser et TableauServerUserFull ne sont pas pris en charge actuellement.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Paramètre</th><th>Description</th><th>Valeur retournée</th></tr><tr><td>TableauApp</td><td>L’application utilisée pour accéder à votre source de données.</td><td><p>Prep Builder</p><p>Prep Conductor</p></td></tr><tr><td>TableauVersion</td><td>Le numéro de version de l’application.</td><td><p><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>&nbsp;: renvoie la version exacte.Par exemple&nbsp;: 2020.4.1</p><p>Tableau Prep Conductor&nbsp;: renvoie la version majeure du serveur où Tableau Prep Conductor est activé,Par exemple&nbsp;: 2020.4</p></td></tr><tr><td>FlowName</td><td>Le nom du fichier .tfl dans <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span></td><td>Exemple : Entertainment Data_Cleaned</td></tr></tbody></table>

## Autres articles de cette section