---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 701d6413dd4f3e5cb3726d25b3ab0c6c0e785ed175f82db374a1572a9aa4e430
title: Connectivité avec Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53189cb7982c4d8994cbfe69c5103c9e9b51d6c80d7c2b778919780222027f68
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connectivité avec Bridge

Lorsque les sources de données ou les connexions virtuelles se connectent à des données de réseau privé auxquelles Tableau Cloud ne peut pas accéder directement, Tableau Bridge est utilisé pour faciliter la connectivité.

## Types de connexion

Tableau Bridge prend en charge les données sur site ou dans un cloud virtuel situé derrière le pare-feu. Les données incluent aussi bien les fichiers CSV sur votre réseau privé que celles stockées dans un entrepôt de données.

Pour les données cloud auxquelles Tableau Cloud peut accéder directement, il est presque toujours préférable de configurer les programmations d’actualisations directement avec Tableau Cloud. Par exemple, vous pourriez vous connecter à une base de données MySQL hébergée sur une plate-forme de cloud. Dans un tel cas, vous pouvez configurer une programmation d’actualisation pour les extraits qui se connectent à ce type de données directement avec Tableau Cloud.

**Actualisations d’extraits**

Lorsque les sources de données ou les connexions virtuelles utilisent des extraits pour se connecter aux données de réseau privé, vous pouvez faire appel à Bridge pour effectuer des actualisations programmées de ces extraits. Les actualisations peuvent être programmées, dans la plupart des cas, par le propriétaire du contenu dans le cadre du processus de publication. Pour connaître les exigences en matière d’actualisation d’extrait, voir [Exigences supplémentaires pour les connexions aux extraits](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#conn_extract).

**Connexions en direct**

Bridge prend en charge les sources de données ou les connexions en direct aux données de réseau privé à l’aide d’une fonctionnalité appelée Requêtes en direct. Si le propriétaire du contenu publie une source de données ou une connexion virtuelle utilisant une connexion en direct à des données pour lesquelles Tableau Cloud détecte qu’il ne peut y accéder directement, des requêtes en direct sont automatiquement utilisées. Pour connaître les exigences en matière de requêtes en direct, voir [Exigences supplémentaires pour les connexions en direct](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#conn_live).

- Bridge ne prend pas en charge les connexions en direct pour certaines sources de données cloud, notamment Google Cloud SQL, OData et Progress OpenEdge. Utilisez des connexions à des extraits pour garder les données à jour.
- Bridge ne prend pas en charge les connexions en direct pour certaines sources de données privées basées sur le cloud. Cela inclut les sources de données Google Drive, Box, OneDrive, Dropbox et Azure Data Lake Storage Gen2. Utilisez des connexions à des extraits pour garder les données à jour.
- Les connexions en direct à des données basées sur des fichiers tels que CSV, texte, Excel, statistiques (.sas7bdat) ne sont pas prises en charge.

**Connexions virtuelles**

Bridge prend en charge les connexions virtuelles qui fournissent un point d’accès central partageable aux données.

- Snowflake n’est pas pris en charge lorsqu’il est utilisé avec des connexions virtuelles.
- OAuth pour les connexions virtuelles n’est pas pris en charge lorsqu’il est utilisé avec Tableau Bridge.

**Données de fichiers**

La version la plus récente du client Windows et de Bridge pour Linux prend en charge l’extraction de données de fichiers, y compris des fichiers CSV, Excel, texte, PDF ou encore des fichiers de statistiques (.sas7bdat) et de données spatiales.

- Les actualisations d’extraits pour les fichiers de source de données publiées sont prises en charge. Nous vous recommandons d’utiliser le format UNC pour la connectivité des données de fichiers. Si vous vous connectez à un chemin d’accès de fichier local, vous devez utiliser le pool par défaut.
- Les actualisations d’extraits pour les fichiers de sources de données intégrées sont prises en charge. Vous devez utiliser un pool configuré pour les sources de données intégrées et le chemin d’accès du fichier doit utiliser le format UNC.
- Les actualisations d’extrait et les requêtes en direct des fichiers Hyper sur un partage de fichiers ne sont pas prises en charge.
- Les actualisations d’extraits ne sont pas possibles pour les sources de données qui se connectent à des fichiers plats lorsque le classeur est chargé directement depuis un navigateur.
- Les connexions en direct à des données basées sur des fichiers ne sont pas prises en charge.
- L’actualisation des données de fichiers plats à l’aide de Bridge n’est pas prise en charge pour les flux Prep Conductor. Pour que les actualisations de flux Prep Conductor réussissent, déplacez le fichier plat vers un emplacement accessible directement par Tableau Cloud (Google Drive, Box, Dropbox, etc.).

**Connexions à des données basées sur des cubes**

Les données de type cube ne sont pas prises en charge.

**Sources de données intégrées**

Tableau Bridge prend en charge les sources de données intégrées dans des classeurs.

- Les connexions en direct des données de fichiers tels que les fichiers CSV, texte, Excel, statistiques (.sas7bdat) ne sont pas prises en charge.
- Le pool par défaut ne prend pas en charge les sources de données intégrées. Vous devez utiliser un pool qui a été configuré. Pour plus d’informations, consultez [Configurer le pool de clients Bridge.](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm)

**Sources de données publiées**

Les extraits planifiés de sources de données publiées ne prennent pas en charge plusieurs pools.

**Tableau Prep Builder**

Depuis la version 2025.1, les connexions réseau privées pour Tableau Prep via Tableau Bridge sont prises en charge. Le client Tableau Bridge doit être configuré pour utiliser un pool de clients Bridge (pas le pool par défaut) Pour plus d’informations, consultez [Configurer le pool de clients Bridge.](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm)

Vous pouvez utiliser un client Tableau Bridge pour vous connecter à vos données dans Tableau Cloud et les actualiser. Pour plus d’informations, consultez « Bases de données » dans la section Tableau Cloud de [Publier un flux depuis Tableau Prep Builder](https://help.tableau.com/current/prep/fr-fr/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

À partir de la version 2026.2, lors de la création de flux Tableau Prep sur Tableau Cloud, vous pouvez vous connecter à des sources de données SAP HANA sur site qui incluent des variables et des paramètres via Tableau Bridge. Pour plus d’informations, consultez « Se connecter aux données SAP HANA » dans [Se connecter aux données](https://help.tableau.com/current/prep/fr-fr/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Bridge ne prend pas en charge les éléments suivants :

- L’exécution de flux Prep Conductor pour actualiser des flux Tableau Prep qui se connectent à des fichiers plats.
    
    Pour que les actualisations de flux Prep Conductor réussissent, déplacez le fichier plat vers un emplacement accessible directement par Tableau Cloud (Google Drive, Box, Dropbox, etc.).
- [L’écriture des données de sortie dans des bases de données externes](https://help.tableau.com/current/prep/fr-fr/prep_save_share.htm#write_to_DB) à l’aide de Bridge pour les flux Prep Conductor.

**Fonctions des attributs utilisateur**

Les [fonctions d’attributs utilisateur](https://help.tableau.com/current/api/embedding_api/fr-fr/docs/embedding_api_user_attributes.html) ne sont pas prises en charge dans les flux de travail Tableau Bridge.

## Connecteurs et types de données

Bridge prend en charge une combinaison de connecteurs compatibles avec [Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-fr/exampleconnections_overview.htm) et [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_connect_live_sql.htm#connectors). Les connecteurs non pris en charge et les limitations applicables aux connecteurs et aux types de données sont répertoriés ci-dessous.

**Inclure des fichiers externes**

L’inclusion de fichiers externes n’est pas prise en charge. Consultez [Connexion à des fichiers plats et à des extraits basés sur des fichiers](#remote-share) ci-dessous.

**Données cloud privées**

Dans la plupart des cas, Tableau Cloud détectera automatiquement le client Bridge. Dans certains cas toutefois, vous serez amené à configurer manuellement votre connexion afin d’utiliser Bridge. Pour plus d’informations, consultez [Se connecter aux données cloud privées](https://help.tableau.com/current/online/fr-fr/to_bridge_vpc.htm).

**Connecteurs non pris en charge**

- Les connecteurs créés par des tiers qui ne sont pas sur Tableau Exchange ne sont pas pris en charge.
- Certains connecteurs Exchange ne sont pas pris en charge. Voir la section ci-dessous.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Connecteurs Exchange**

Tableau Bridge peut être utilisé pour interroger des données à l’aide des connecteurs sélectionnés disponibles dans la [Page des connecteurs Tableau Exchange](https://exchange.tableau.com/connectors). Les connecteurs Exchange pris en charge sont les suivants :

- Actian JDBC
- Actian ODBC
- Connecteur Altinity pour ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt Semantic Layer
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Connecteur Guidanz BI
- Incorta
- Jethro ODBC
- Looker
- Interface SQL MongoDB
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- Connecteur API REST
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- Listes SharePoint (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, connecteur Altinity pour ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow et SingleStoreDB JDBC.

Pour utiliser les connecteurs Exchange avec Tableau Bridge, suivez ces étapes pour chaque connecteur Exchange et chaque client Bridge du pool qui accédera à la source de données cible.

1. Téléchargez le fichier .taco depuis le [Page des connecteurs Tableau Exchange](https://exchange.tableau.com/connectors).
2. Ajoutez le fichier .taco au répertoire du référentiel des connecteurs Tableau :
    
    - Sur Windows : `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - Sur Linux : `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Pour Data Connect, exécutez la commande suivante pour créer le répertoire Connector dans votre image de base : `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Suivez les instructions de Tableau Exchange relatives à votre connecteur pour télécharger le pilote requis.
4. Installez le pilote sur le client Bridge.
5. Redémarrez le client Bridge.

**Connecteurs qui ne prennent pas en charge les connexions en direct**

- Google Cloud SQL
- OData
- Progress OpenEdge
- Fichiers plats

**SAP HANA**

La configuration standard est prise en charge.

**Snowflake**

Snowflake n’est pas pris en charge lorsqu’il est utilisé avec des connexions virtuelles.

**Données utilisées dans une source de données multi-connexions**

Vous pouvez utiliser Tableau Bridge pour actualiser les sources de données avec jointure entre bases de données. Les connexions aux bases de données définies dans le classeur ou la source de données déterminent comment vous pouvez publier les données et les mettre à jour dans Tableau Cloud. Tant que toutes les connexions de données individuelles sont d’un type que Tableau Bridge peut actualiser, la source de données avec jointure entre bases de données peut être actualisée.

**Autres bases de données**

- Tableau fournit un service client limité pour les connexions utilisant JDBC. Voir [Autres sources de données (JDBC) compatibles avec Tableau.](https://help.tableau.com/current/pro/desktop/fr-fr/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections)
- Tableau fournit une prise en charge clients limitée pour les connexions utilisant ODBC. Voir [Autres sources de données (ODBC) compatibles avec Tableau.](https://help.tableau.com/current/pro/desktop/fr-fr/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections)

**Connecteurs de données Web**

- Bridge ne parvient pas à se connecter aux données depuis le connecteur de données Web 3.0. Pour plus d’informations, consultez [Connecteurs créés avec le SDK Connecteur de données Web 3.0](https://help.tableau.com/current/pro/desktop/fr-fr/examples_wdc_connector_sdk.htm).
- Le connecteur de données Web 2.0 est obsolète depuis la version 2023.1. Voir [Connecteur de données Web 2.0](https://help.tableau.com/current/pro/desktop/fr-fr/examples_web_data_connector.htm).
- Tableau ne prend pas en charge les connecteurs ou les autres programmes écrits pour jouer le rôle d’interface avec l’API WDC.

## Création Web avec Tableau Bridge

Lors de la création de vues de données ou si vous travaillez directement sur le Web dans Tableau Cloud, Tableau Bridge prend en charge toutes les requêtes pour un large éventail de bases de données et d’environnements de données cloud :

- **Connecteurs nommés** : vous pouvez établir de nouvelles connexions de données directement pendant les sessions de création Web pour tous les connecteurs nommés pris en charge exposés dans le volet Connexion de Tableau Cloud.
- **Connecteurs non nommés/génériques** : la création Web est entièrement compatible avec certains connecteurs de base de données non nommés lors de la modification de contenu qui pointe déjà vers une architecture fonctionnelle préexistante soutenue par Bridge. Il s’agit notamment des éléments suivants :
    
    - L’option Modifier la source de données peut ne pas être disponible pour tous les connecteurs non nommés.
    - Modification d’une source de données intégrée dans un classeur cloud existant et fonctionnel.

Tableau ne prend pas en charge la modification des sources de données publiées via la création Web dans tous les scénarios. Les limitations sont les suivantes :

- L’option **Modifier la source de données** peut ne pas être disponible pour les sources de données publiées qui utilisent des connecteurs non nommés (génériques). Le bouton apparaît en grisé.
- La modification d’une source de données publiée en direct qui contient plusieurs connexions à des sources de données Bridge n’est actuellement pas prise en charge et entraînera une erreur.

### Configuration requise pour l’agent Bridge

Un client Bridge actif doit être connecté et attribué à un pool pour que les sessions de création Web fonctionnent. Si aucun agent n’est disponible, Tableau Cloud peut tenter une connexion directe à la base de données.

Ce comportement de secours peut :

- Déclencher des erreurs de connexion génériques qui masquent la véritable cause (un agent Bridge manquant ou hors ligne).
- Provoquer des défaillances inattendues pour les organisations exigeant que tout le trafic passe par Bridge pour la sécurité du réseau privé.

Pour éviter des erreurs inattendues, vérifiez qu’au moins un client Bridge est en ligne et mis en pool avant de démarrer une session de création Web.

### Prérequis opérationnels

Pour garantir un fonctionnement transparent de la modification sur le Web, les administrateurs de site doivent vérifier que les prérequis de base suivants sont remplis :

- Alignement sur la règle de routage : dans tous les scénarios, le domaine de la base de données ou l’adresse de l’hôte cible doit être faire l’objet d’un enregistrement actif au sein d’un pool nommé Bridge explicitement défini.
- Disponibilité des pilotes : pour les scénarios de modification des bases de données, les pilotes de bases de données correspondants requis par votre infrastructure cible doivent être installés manuellement directement sur la machine hôte physique exécutant le client Bridge actif.
- Règles de proxy et de réseau : dans les configurations de cloud privé spécialisées ou restreintes, vous devrez peut-être publier les sources de données. Consultez [Se connecter aux données cloud privées](https://help.tableau.com/current/online/fr-fr/to_bridge_vpc.htm) pour plus d’informations.
- Limites de délai d’expiration des sessions : toutes les interactions de création Web, les sessions d’interrogation de données et les modifications analytiques importantes sur le Web restent soumises aux garde-fous opérationnels standard de Tableau Cloud, y compris un délai de traitement de 2 heures.

### Erreurs lors de la création Web avec Bridge

Les messages d’erreur affichés pendant les échecs de la création Web peuvent ne pas indiquer clairement un problème lié à Bridge. Les scénarios courants sont les suivants :

- Une erreur de réseau ou de délai d’expiration de connexion (par exemple, « Une erreur liée au réseau ou à l’instance s’est produite » ou « Expiration du délai de connexion ») peut indiquer que Tableau Cloud est revenu à une tentative de connexion directe au lieu d’un routage via Bridge. Vérifiez que votre client Bridge est connecté et affecté au pool correct.
- Une erreur **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL** indique qu’il n’y a aucun agent Bridge affecté au pool nommé configuré pour votre site. Affectez un client Bridge actif pour résoudre ce problème.
- Si le bouton **Modifier la source de données** s’affiche en grisé, la source de données utilise un connecteur non nommé pour lequel la modification via la création Web n’est pas prise en charge actuellement.

## Bridge pour Linux

Tableau Bridge prend en charge un système d’exploitation basé sur Linux conçu pour les charges de travail de conteneurs. Les limitations et les différences incluent :

- Bridge pour Linux ne prend pas en charge les anciennes programmations.
- Bridge pour Linux s’exécute en arrière-plan, ce qui est l’équivalent du mode Service dans Tableau Bridge sous Windows.
- Pour enregistrer les fichiers journaux, copiez les fichiers ou les dossiers entre votre conteneur Docker et votre système de fichiers local.
- Actuellement, pour installer Bridge pour Linux, vous devez exécuter des commandes dans un conteneur en cours d’exécution à l’aide d’exécutables Docker.
- Bridge pour Linux ne prend pas en charge l’authentification Windows intégrée.
- Bridge pour Linux ne prend en charge que les connecteurs Exchange dotés d’un pilote Linux.

### Connexion à des fichiers plats et à des extraits basés sur des fichiers

Depuis la version de février 2025, vous pouvez configurer Bridge pour Linux pour vous connecter à des partages distants.

À la différence des classeurs, qui peuvent parfois « inclure des fichiers externes » sous forme de chargement statique, les sources de données publiées connectées à des fichiers plats ont besoin de Tableau Bridge pour toutes les activités d’actualisation :

- Tableau Cloud ne prend pas en charge l’intégration de fichiers plats physiques dans une source de données publiée autonome.
- Lors de la publication, assurez-vous que la source de données pointe vers un chemin d’accès UNC complet (par exemple, \\\\InternalServer\\Data\\file.xlsx). Si l’option « Inclure des fichiers externes » est sélectionnée lors de la publication d’une source autonome, il se peut que Bridge recherche le fichier dans un répertoire cloud temporaire qui n’existe pas, ce qui peut entraîner des échecs d’actualisation.

Laissez toujours l’option « Inclure les fichiers externes » désélectionnée lors de la publication de sources de données autonomes destinées à être actualisées sur Bridge.

![](/tableau/current/fr-fr/online/fr-fr/Img/to_bridge_liinux_map_drive_557x470.png "pour")

#### Configurer le partage distant

1. Créer et définir des autorisations d’accès sur le partage distant, par exemple `SharedWB_1`. Le chemin UNC résultant pour cet ordinateur, host1, serait `//host1/SharedWB_1`.
2. Sur l’ordinateur hôte sur lequel vous exécutez le client Bridge, montez le partage distant sur le système de fichiers local, par exemple `/mnt/remotes/H1_WB`.
3. Dans un fichier texte, créez une carte UNC en utilisant le format : `//<remote UNC>:/<local mount>`, par exemple `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Configurez le partage distant pour le contenu Docker en incluant le contenu suivant dans le fichier Docker. L’exemple de configuration de partage à distance ci-dessous correspond au diagramme ci-dessus.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    Le client Bridge lit périodiquement le fichier de mappage UNC pour rechercher les modifications. Pour éviter le redémarrage de Bridge après des modifications, conservez vos répertoires montés et l’emplacement du fichier de mappage UNC dans le même répertoire.
5. Exécutez la commande suivante pour terminer la configuration :
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Authentification

L’option Client connecté doit être activée pour que le site autorise les clients Tableau Bridge à s’exécuter sans surveillance et, si elle est activée, de prendre en charge l’authentification multifacteur avec l’authentification Tableau. Si les clients connectés sont désactivés pour le site, Bridge ne peut prendre en charge que l’authentification par nom d’utilisateur et mot de passe Tableau.

**OAuth**

- Tableau Bridge pour Windows et Bridge pour Linux ne prennent pas en charge OAuth pour Azure SQL, Azure Synapse et Dremio.
- OAuth avec des sources de données intégrées et des données publiées pour Google Drive et OneDrive n’est pas pris en charge.
- Lorsque vous utilisez votre propre fournisseur d’identité (IdP) avec le connecteur Amazon Athena, vous devez configurer le fichier de configuration du client OAuth. Voir [Utiliser votre propre fournisseur d’identité avec Amazon Athena](https://help.tableau.com/current/pro/desktop/fr-fr/amazon_athena_idp.htm).

**Authentification Windows**

Le compte utilisateur Windows doit être membre du groupe d’ administrateur locaux pour exécuter le client en mode service. Si l’utilisateur n’est pas un administrateur local, il peut exécuter le client Bridge en mode Application, mais il doit alors rester connecté à l’ordinateur Windows.

**Kerberos**

Bridge sous Windows prend en charge l’authentification Windows intégrée via le compte « exécuter en tant que », à la fois pour les fichiers et pour certaines bases de données.

**Remarque :** Tableau Bridge ne prend pas en charge l’emprunt d’identité SQL à l’aide de SQL initial.

## Autres articles de cette section