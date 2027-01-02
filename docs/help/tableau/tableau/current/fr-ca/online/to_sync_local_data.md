---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cea1d70a250d9c3eb5f3f21dcbdc665dabe25e5d173d1bdd6c95e1d935352be
title: Connectivité avec Bridge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7189f09c18e642df649d7d1ae66cde910b76ed11efec4f95801236396b4450d1
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connectivité avec Bridge

Lorsque des sources de données ou des connexions virtuelles se connectent à des données de réseau privé auxquelles Tableau Cloud ne peut pas accéder directement, Tableau Bridge est utilisé pour faciliter la connectivité.

## Types de connexions

Tableau Bridge prend en charge les données sur site ou dans un nuage virtuel situé derrière le pare-feu. Les données peuvent provenir de fichiers CSV sur votre réseau privé ou être stockées dans un entrepôt de données.

Pour les données du nuage auxquelles Tableau Cloud peut accéder directement, il est presque toujours préférable de configurer les programmations d’actualisations directement avec Tableau Cloud. Par exemple, vous pourriez vous connecter à une base de données MySQL hébergée sur une plateforme de nuage. Dans un tel cas, vous pouvez configurer une programmation d’actualisation pour les extraits qui se connectent à ce type de données directement avec Tableau Cloud.

**Actualisations d’extraits**

Lorsque des sources de données ou des connexions virtuelles utilisent des extraits pour se connecter à des données de réseau privé, Bridge peut être utilisé pour effectuer des actualisations programmées de ces extraits. Les actualisations peuvent être planifiées, dans la plupart des cas, par le propriétaire du contenu dans le cadre du processus de publication. Pour connaître les exigences d’actualisation d’extraits, consultez [Exigences supplémentaires pour les connexions d’extraits](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm#conn_extract).

**Connexions en direct**

Bridge prend en charge les sources de données ou les connexions virtuelles avec des connexions en direct aux données du réseau privé à l’aide d’une fonctionnalité appelée requêtes en direct. Si le propriétaire du contenu publie une source de données ou une connexion virtuelle qui utilise une connexion en direct à des données que Tableau Cloud détecte qu’il ne peut pas atteindre directement, des requêtes en direct sont automatiquement utilisées. Pour connaître les exigences concernant les requêtes en direct, consultez [Exigences supplémentaires pour les connexions en direct](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm#conn_live).

- Bridge ne prend pas en charge les connexions en direct pour certaines sources de données dans le nuage. Il s’agit notamment de Google Cloud SQL, OData et Progress OpenEdge. Utilisez des connexions d’extraits pour garder les données à jour.
- Bridge ne prend pas en charge les connexions en direct pour certaines sources de données basées sur des nuages privés. Ceux-ci incluent Google Drive, Box, OneDrive, Dropbox et Azure Data Lake Storage Gen2. Utilisez des connexions d’extraits pour garder les données à jour.
- Les connexions en direct à des données basées sur des fichiers tels que CSV, texte, Excel, SAS (.sas7bdat) ne sont pas prises en charge.

**Connexions virtuelles**

Bridge prend en charge les connexions virtuelles qui fournissent un point d’accès central partageable aux données.

- Snowflake n’est pas pris en charge lorsqu’il est utilisé avec des connexions virtuelles.
- OAuth pour les connexions virtuelles n’est pas pris en charge lorsqu’il est utilisé avec Tableau Bridge.

**Données de fichiers**

La version la plus récente du client Windows et de Bridge pour Linux pour les conteneurs prend en charge l’extraction des données de fichiers CSV, Excel, texte, SAS (.sas7bdat), PDF et les fichiers de données spatiales.

- Les actualisations d’extraits pour les fichiers de source de données publiées sont prises en charge. Nous vous recommandons d’utiliser le format UNC pour la connectivité des données de fichiers. Si vous vous connectez à un chemin d’accès du fichier local, vous devez utiliser le pool par défaut.
- Les actualisations d’extraits pour les fichiers de source de données intégrées sont prises en charge. Vous devez utiliser un pool configuré pour les sources de données intégrées et le chemin d’accès du fichier doit utiliser le format UNC.
- Les actualisations d’extrait et les requêtes en direct de fichiers Hyper sur un partage de fichier ne sont pas prises en charge.
- Il est impossible d’actualiser des extraits pour les sources de données qui se connectent à des fichiers plats lorsque le classeur est téléversé directement depuis un navigateur.
- Les connexions en direct aux données basées sur des fichiers ne sont pas prises en charge.
- L’actualisation des données de fichiers plats à l’aide de Bridge n’est pas prise en charge pour les flux Prep Conductor. Pour activer les actualisations de flux Prep Conductor réussies, déplacez le fichier plat vers un emplacement accessible directement par Tableau Cloud (Google Drive, Box, Dropbox, etc.).

**Connexions aux données de type cube (multidimensionnelles)**

Les données de type cube (multidimensionnelles) ne sont pas prises en charge.

**Sources de données intégrées**

Tableau Bridge prend en charge les sources de données intégrées aux classeurs.

- Les connexions en direct pour les données de fichiers tels que CSV, texte, Excel, statistiques (.sas7bdat) ne sont pas prises en charge.
- Le pool par défaut ne prend pas en charge les sources de données intégrées. Vous devez utiliser un pool qui a été configuré. Pour plus d’informations, consultez [Configurer le pool de clients Bridge](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm).

**Sources de données publiées**

Les extraits planifiés de sources de données publiées ne prennent pas en charge les pools multiples.

**Tableau Prep Builder**

Depuis la version 2025.1, les connexions à des réseaux privés pour Tableau Prep par l’intermédiaire de Tableau Bridge ne sont pas prises en charge. Le client Tableau Bridge doit être configuré pour utiliser un pool client Bridge (plutôt que le pool par défaut). Pour plus d’informations, consultez [Configurer le pool de clients Bridge](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm).

Vous pouvez utiliser un client Tableau Bridge pour vous connecter à vos données et les actualiser dans Tableau Cloud. Pour plus d’informations, consultez « Bases de données » dans la section Tableau Cloud de [Publier un flux depuis Tableau Prep Builder](https://help.tableau.com/current/prep/fr-ca/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

À partir de la version 2026.2, lors de la création de flux Tableau Prep sur Tableau Cloud, vous pouvez vous connecter à des sources de données SAP HANA locales contenant des variables et des paramètres via Tableau Bridge. Pour plus d’informations, consultez la rubrique « Se connecter aux données SAP HANA » dans [Se connecter aux données](https://help.tableau.com/current/prep/fr-ca/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Bridge ne prend pas en charge les éléments suivants :

- Exécution de Tableau Prep Conductor pour actualiser des flux Tableau Prep qui se connectent à des fichiers plats.
    
    Pour activer les actualisations de flux Prep Conductor réussies, déplacez le fichier plat vers un emplacement accessible directement par Tableau Cloud (Google Drive, Box, Dropbox, etc.).
- [Écriture des données de sortie dans des bases de données externes](https://help.tableau.com/current/prep/fr-ca/prep_save_share.htm#write_to_DB) à l’aide de Bridge pour les flux Prep Conductor.

**Fonctions d’attribut utilisateur**

Les [fonctions d’attribut utilisateur](https://help.tableau.com/current/api/embedding_api/fr-ca/docs/embedding_api_user_attributes.html) ne sont pas prises en charge dans les flux de travail Tableau Bridge.

## Connecteurs et types de données

Bridge prend en charge une combinaison de connecteurs compatibles avec [Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-ca/exampleconnections_overview.htm) et [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_connect_live_sql.htm#connectors). Les connecteurs non compatibles et les limites fixées pour les connecteurs et les types de données sont répertoriés ci-dessous.

**Inclure les fichiers externes**

« Inclure les fichiers externes » n’est pas pris en charge. Consultez la rubrique [Connexion à des fichiers plats et à des extraits basés sur des fichiers](#remote-share) ci-dessous.

**Données dans le nuage privé**

Dans la plupart des cas, Tableau Cloud détectera automatiquement le client Bridge. Dans certains cas, vous devrez peut-être configurer manuellement votre connexion afin d’utiliser Bridge. Pour plus d’informations, consultez [Se connecter aux données d’un nuage privé](https://help.tableau.com/current/online/fr-ca/to_bridge_vpc.htm).

**Connecteurs non pris en charge**

- Les connecteurs créés par des tiers qui ne sont pas sur Tableau Exchange ne sont pas pris en charge.
- Certains connecteurs Tableau Exchange ne sont pas pris en charge. Voir la section ci-dessous.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Connecteurs Tableau Exchange**

Tableau Bridge peut être utilisé pour interroger des données à l'aide des connecteurs sélectionnés disponibles sur la [page des connecteurs Tableau Exchange](https://exchange.tableau.com/fr-ca/connectors). Les connecteurs Tableau Exchange pris en charge sont les suivants :

- Actian JDBC
- Actian ODBC
- Connecteur Altinity pour ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- Couche sémantique dbt
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Connecteur Guidanz BI
- Incorta
- Jethro ODBC
- Looker
- Interface SQL de MongoDB
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- Connecteurs de l’API REST
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- Listes SharePoint (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector pour ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow et SingleStoreDB JDBC.

Pour utiliser les connecteurs Tableau Exchange avec Tableau Bridge, suivez ces étapes pour chaque connecteur Tableau Exchange et chaque client Bridge du pool qui accédera à la source de données cible.

1. Téléchargez le fichier .taco depuis la [page des connecteurs Tableau Exchange](https://exchange.tableau.com/fr-ca/connectors).
2. Ajoutez le fichier .taco au répertoire du connecteur du référentiel Tableau :
    
    - Sur Windows : `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - Sur Linux : `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Pour Data Connect, exécutez la commande suivante pour créer le répertoire Connector dans votre image de base : `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Suivez les instructions sur votre connecteur sur Tableau Exchange pour télécharger le pilote requis.
4. Installez le pilote sur le client Bridge.
5. Redémarrez le client Bridge.

**Connecteurs non compatibles avec les connexions en direct**

- Google Cloud SQL
- Protocole de données ouvertes
- Progress OpenEdge
- Fichiers plats

**SAP HANA**

La configuration standard est prise en charge.

**Snowflake**

Snowflake n’est pas pris en charge lorsqu’il est utilisé avec des connexions virtuelles.

**Données utilisées dans une source de données multiconnexion**

Tableau Bridge peut être utilisé pour actualiser les sources de données jointes entre plusieurs bases de données. Les connexions aux bases de données définies dans le classeur ou la source de données déterminent comment vous pouvez publier les données et les mettre à jour dans Tableau Cloud. Tant que le type des connexions de données individuelles leur permet d’être actualisées par Tableau Bridge, la source de données de la jointure entre bases de données peut être actualisée.

**Autres bases de données**

- Tableau fournit une prise en charge client limitée pour les connexions utilisant JDBC. Consultez [Prise en charge par Tableau des connexions à d’autres sources de données (JDBC)](https://help.tableau.com/current/pro/desktop/fr-ca/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections).
- Tableau fournit une prise en charge client limitée pour les connexions utilisant ODBC. Consultez [Prise en charge par Tableau des connexions à d’autres sources de données (ODBC)](https://help.tableau.com/current/pro/desktop/fr-ca/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections).

**Connecteurs de données Web**

- Bridge n’arrive pas à se connecter aux données à partir du Connecteur de données Web 3.0. Pour plus d’informations, consultez [Connecteurs créés à l’aide du SDK connecteur de données Web 3.0](https://help.tableau.com/current/pro/desktop/fr-ca/examples_wdc_connector_sdk.htm).
- Le connecteur de données Web 2.0 est obsolète depuis la version 2023.1. Consultez [Connecteur de données Web 2.0](https://help.tableau.com/current/pro/desktop/fr-ca/examples_web_data_connector.htm).
- Tableau ne prend pas en charge les connecteurs ou les autres programmes écrits pour jouer le rôle d’interface avec l’API Connecteur de données Web.

## Création Web avec Tableau Bridge

Lors de la création de vues de données ou de l’utilisation directe sur le Web dans Tableau Cloud, Tableau Bridge prend en charge toutes les requêtes pour une grande variété de bases de données et d’environnements de données dans le nuage :

- **Connecteurs nommés** : vous pouvez créer des connexions de données complètement nouvelles directement lors des sessions de création Web, pour tout connecteur nommé pris en charge qui apparait dans le volet Connexion de Tableau Cloud.
- **Connecteurs non nommés ou génériques** : la création Web est entièrement compatible avec certains connecteurs de base de données non nommés lorsqu’il faut modifier du contenu qui pointe déjà vers une architecture Bridge existante et déjà fonctionnelle. Il s’agit notamment de :
    
    - L’option « Modifier la source de données » peut ne pas être disponible pour tous les connecteurs non nommés.
    - Modifier une source de données intégrée dans un classeur en nuage existant et fonctionnel.

En aucun cas Tableau ne prend en charge la modification des sources de données publiées via la création Web. Les limitations sont les suivantes :

- L’option **Modifier la source de données** peut ne pas être disponible pour les sources de données publiées qui utilisent des connecteurs non nommés (génériques). Le bouton apparaît en grisé.
- La modification d’une source de données publiée en direct qui contient plusieurs connexions à des sources de données Bridge n’est pas prise en charge actuellement et entraînera une erreur.

### Exigences de l’agent Bridge

Un client Bridge actif doit être connecté et affecté à un pool pour que les sessions de création Web fonctionnent. Si un agent n’est pas disponible, Tableau Cloud peut tenter une connexion directe à la base de données.

Ce comportement de repli permet de :

- Déclencher des erreurs de connexion génériques qui masquent la véritable cause (un agent Bridge manquant ou hors ligne).
- Provoquer des défaillances inattendues pour les organisations qui exigent que tout le trafic soit acheminé via Bridge pour des raisons de sécurité du réseau privé.

Pour éviter les erreurs inattendues, vérifiez qu’au moins un client Bridge est en ligne et mis en pool avant de démarrer une session de création Web.

### Conditions opérationnelles préalables

Pour assurer la fluidité de la fonctionnalité d’édition Web, les administrateurs de site doivent vérifier les conditions préalables de base suivantes :

- Alignement des règles de routage : dans tous les scénarios, le domaine de la base de données ou l’adresse de l’hôte ciblé doit être enregistré activement dans un pool nommé Bridge explicitement défini.
- Disponibilité des pilotes : pour les scénarios d’édition de bases de données, les pilotes de bases de données correspondants exigés par votre infrastructure cible doivent être installés manuellement et directement sur l’ordinateur hôte physique qui exécute le client Bridge actif.
- Règles de proxy et de réseau : dans les configurations de nuage privé spécialisées ou restreintes, vous devrez peut-être publier les sources de données. Consultez [Se connecter aux données d’un nuage privé](https://help.tableau.com/current/online/fr-ca/to_bridge_vpc.htm) pour plus d’informations.
- Limites de délai d’expiration des sessions : toutes les interactions de création Web, les sessions d’interrogation de données et les modifications analytiques importantes sur le Web restent soumises aux garde-fous opérationnels standard de Tableau Cloud, y compris un délai de traitement de 2 heures.

### Erreurs lors de la création Web avec Bridge

Les messages d’erreur affichés lors des échecs de la création Web peuvent ne pas indiquer clairement un problème lié à Bridge. Les scénarios courants sont les suivants :

- Une erreur de réseau ou de délai d’expiration de la connexion (par exemple, « Une erreur liée au réseau ou à l’instance s’est produite » ou « Expiration du délai de connexion ») peut indiquer que Tableau Cloud est revenu à une tentative de connexion directe au lieu de passer par Bridge. Vérifiez que votre client Bridge est connecté et affecté au pool approprié.
- Une erreur **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POO**L indique qu’aucun agent Bridge n’est affecté au pool nommé configuré pour votre site. Affectez un client Bridge actif pour résoudre ce problème.
- Si le bouton **Modifier la source de données** est grisé, la source de données utilise un connecteur non nommé qui ne prend pas actuellement en charge la modification via la création Web.

## Bridge pour Linux

Tableau Bridge prend en charge un système d’exploitation Linux conçu pour les charges de travail de conteneurs. Les limites et les différences sont les suivantes :

- Bridge pour Linux ne prend pas en charge les anciennes programmations.
- Bridge pour Linux s'exécute en arrière-plan, ce qui est l'équivalent du mode Service dans Tableau Bridge sous Windows.
- Pour enregistrer les fichiers journaux, copiez les fichiers ou dossiers entre votre conteneur Docker et votre système de fichiers local.
- Actuellement, l’installation de Bridge pour Linux consiste à exécuter des commandes sur un conteneur en cours d’exécution en utilisant des exécutables Docker.
- Bridge pour Linux ne prend pas en charge l’authentification intégrée Windows.
- Bridge pour Linux prend en charge uniquement les connecteurs Exchange dotés d’un pilote Linux.

### Connexion à des fichiers plats et à des extraits basés sur des fichiers

Depuis la version de février 2025, vous pouvez configurer Bridge pour Linux pour vous connecter à des partages distants.

À la différence des classeurs, qui peuvent parfois « inclure des fichiers externes » sous forme de téléversement statique, les sources de données publiées connectées à des fichiers plats nécessitent l’utilisation de Tableau Bridge pour toutes les activités d’actualisation :

- Tableau Cloud ne prend pas en charge l’intégration de fichiers plats physiques dans une source de données publiée autonome.
- Lors de la publication, assurez-vous que la source de données pointe vers un chemin d’accès UNC complet (p. ex., \\\\InternalServer\\Data\\file.xlsx). Si l’option « Inclure des fichiers externes » est sélectionnée lors de la publication d’une source autonome, il se peut que Bridge recherche le fichier dans un répertoire infonuagique temporaire qui n’existe pas, ce qui pourrait entraîner des échecs d’actualisation.

Ne cochez jamais l’option « Inclure les fichiers externes » lors de la publication de sources de données autonomes destinées à être actualisées sur Bridge.

![](/tableau/current/fr-ca/online/fr-ca/Img/to_bridge_liinux_map_drive_557x470.png "à")

#### Configurer le partage distant

1. Créez et définissez des autorisations d’accès pour le partage distant. Par exemple, `SharedWB_1`. Le chemin UNC qui en résulte pour cet ordinateur, host1, serait `//host1/SharedWB_1`.
2. Sur l’ordinateur hôte sur lequel vous exécutez le client Bridge, montez le partage distant sur le système de fichier local. Par exemple, `/mnt/remotes/H1_WB`.
3. Dans un fichier texte, créez un mappage UNC en utilisant le format : `//<remote UNC>:/<local mount>`. Par exemple, `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Configurez le partage distant pour le conteneur Docker en incluant le contenu suivant dans le classeur Docker. L’exemple de configuration du partage distant ci-dessous correspond au diagramme ci-dessus.
    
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
    						
    
    Le client Bridge lit périodiquement le fichier de mappage UNC à la recherche de modifications. Pour éviter que Bridge ne redémarre à l’issue de modifications, conservez vos répertoires montés et l’emplacement du fichier de mappage UNC dans le même répertoire.
5. Exécutez la commande suivante pour terminer la configuration :
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Authentification

L’option Client connecté doit être activée pour que le site puisse permettre aux clients Bridge de s’exécuter sans surveillance et, si elle est activée, de prendre en charge l’authentification multifacteur avec l’authentification Tableau. Si les clients connectés sont désactivés pour le site, Bridge ne peut prendre en charge que l’authentification par nom d’utilisateur et mot de passe Tableau.

**OAuth**

- Tableau Bridge pour Windows et Bridge pour Linux ne prennent pas en charge OAuth pour Azure SQL, Azure Synapse et Dremio.
- OAuth est pris en charge avec des sources de données intégrées et des sources de données publiées pour Google Drive et OneDrive.
- Lorsque vous utilisez votre propre fournisseur d’identité (IdP) avec le connecteur Amazon Athena, vous devez configurer le fichier de configuration du client OAuth. Consultez [Utiliser votre propre fournisseur d’identité avec Amazon Athena](https://help.tableau.com/current/pro/desktop/fr-ca/amazon_athena_idp.htm).

**Authentification Windows**

Le compte utilisateur Windows doit être membre du groupe d’administrateurs locaux pour exécuter le client en mode service. Si l’utilisateur n’est pas un administrateur local, il peut exécuter le client Bridge en mode Application, mais il doit rester connecté à l’ordinateur Windows.

**Kerberos**

Bridge sous Windows prend en charge l’authentification Windows intégrée via le compte « Exécuter sous », pour les fichiers et certaines bases de données.

**Remarque :** Tableau Bridge ne prend pas en charge l’emprunt d’identité SQL à l’aide de SQL initial.

## Autres articles de cette section