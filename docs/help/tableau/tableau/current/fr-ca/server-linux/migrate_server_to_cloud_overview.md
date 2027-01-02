---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b52de4b61ad0cf366de99b29dc84cdc32f9a1c644300ca51b9d2cd76628652e
title: Considérations techniques pour la migration de Tableau Server vers Tableau Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b40a430251bb68538350b1058ca62dabde1a8d662af2db83028227a43308de0
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Considérations techniques pour la migration de Tableau Server vers Tableau Cloud

Cette rubrique couvre la plupart des considérations techniques pouvant survenir lors d’une migration de Tableau Server vers Tableau Cloud. Il est destiné aux administrateurs qui gèrent actuellement Tableau Server et qui envisagent une migration vers Tableau Cloud. Nous vous recommandons de consulter cette rubrique comme étape principale de votre plan de migration. De plus, travaillez avec votre équipe de compte pour comprendre si une migration est logique pour votre organisation.

Le sujet reflète les fonctionnalités du produit dans Tableau Server 2023.3.

Pour plus d’informations et pour lancer une migration vers Tableau Cloud, visitez le site [Migration vers Tableau Cloud](https://www.tableau.com/fr-ca/solutions/tableau-migration) sur Tableau.com.

## Aperçu sommaire

Cette rubrique est organisée en quatre domaines principaux familiers aux administrateurs Tableau. Les tableaux suivants présentent une comparaison récapitulative des fonctionnalités entre Tableau Cloud et Tableau Server dans chaque domaine principal. Pour plus d’informations sur une fonctionnalité donnée, consultez la section correspondante plus loin dans cette rubrique.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Sécurité, administration et gouvernance</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Conformité</td><td>Consultez le portail <a href="https://compliance.salesforce.com/fr" target="_blank">Conformité Salesforce</a>. L’accès à ce site peut nécessiter l’autorisation de votre responsable de compte.</td><td>Géré par le client</td></tr><tr><td>Hébergement et mises à niveau</td><td>Géré par Tableau</td><td>Géré par le client</td></tr><tr><td>Administration au niveau du site</td><td>Valeur par défaut d’un site unique</td><td>Géré par le client</td></tr><tr><td>Données de télémétrie</td><td>Limité</td><td>Géré par le client</td></tr><tr><td>Données d’observabilité</td><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights.htm" target="_blank">Admin Insights</a> avec <a href="https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm" target="_blank">Fichier journal d’activité</a></td><td>Géré par le client avec accès au référentiel et <a href="https://help.tableau.com/current/server/fr-ca/activity_log_overview.htm" target="_blank">fichier journal d’activité</a></td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Connectivité des données</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Fichiers</td><td>Pris en charge</td><td>Pris en charge</td></tr><tr><td>Applications et bases de données</td><td>Prises en charge, avec des limitations spécifiques à la base de données</td><td>Pris en charge</td></tr><tr><td>Connectivité personnalisée</td><td>Prise en charge limitée</td><td>Pris en charge</td></tr><tr><td>Sources de données multidimensionnelles</td><td>Non pris en charge</td><td>Pris en charge</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Gestion des utilisateurs et licences</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Licences</td><td><p>Interne&nbsp;: basé sur les rôles</p><p>Externe&nbsp;: basé sur les rôles et l’utilisation</p></td><td><p>Interne&nbsp;: basé sur les rôles et les cœurs</p><p>Externe&nbsp;: basé sur les rôles et les cœurs</p></td></tr><tr><td>SSO</td><td>Pris en charge</td><td>Pris en charge</td></tr><tr><td>Active Directory, Kerberos, référentiel LDAP</td><td>Non pris en charge</td><td>Pris en charge</td></tr><tr><td>Gestion automatisée des utilisateurs et des groupes</td><td>Okta, OneLogin, Azure AD et <a href="https://github.com/tableau/TabProvision" target="_blank">outillage personnalisé</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Extensibilité et intégrations externes</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Outils automatisés via des API</td><td>Pris en charge</td><td>Pris en charge</td></tr><tr><td>Intégration R et Python</td><td>Pris en charge</td><td>Pris en charge</td></tr><tr><td>Intégration</td><td>Pris en charge</td><td>Pris en charge</td></tr><tr><td>Personnalisation</td><td>Prise en charge limitée</td><td>Pris en charge</td></tr></tbody></table>

## Sécurité, administration et gouvernance

### Sécurité et conformité

Assurez-vous que les certifications de sécurité Tableau Cloud répondent aux exigences de votre organisation. Tableau Cloud est conforme aux normes ISO 27001/27017/27018 et SOC 2/3 et adhère aux exigences de confidentialité des données telles que celles décrites dans le RGPD. Pour voir une liste complète et à jour des certifications, rendez-vous sur le portail [Conformité Salesforce](https://compliance.salesforce.com/fr). L’accès à ce site peut nécessiter l’autorisation de votre responsable de compte.

De plus, Tableau Cloud et Salesforce adhèrent aux normes les plus strictes en matière de sécurité et de confidentialité des données régionales. Les données clients ne quittent jamais la région dans laquelle elles sont hébergées. Salesforce adopte un modèle de responsabilité partagée. Dans ce modèle, nous travaillons avec vous pour garantir que tous les contrôles de sécurité et de conformité appropriés sont activés par Salesforce et votre organisation.

### Hébergement et mises à niveau

Tableau héberge et gère Tableau Cloud pour les clients. Tableau Cloud exécute toujours la dernière version de Tableau. Les mises à niveau majeures sont effectuées sans aucun temps d’arrêt. La maintenance de routine (activités telles que les mises à niveau, les sauvegardes, l’optimisation des performances, etc.) est effectuée pour réduire le temps d’arrêt au minimum. Dans le cas où un temps d’arrêt est requis, la maintenance a lieu pendant les fenêtres pré-communiquées. Pour plus d’information sur le calendrier de maintenance de Tableau et sur la façon de s’inscrire aux notifications de maintenance de Tableau Trust, consultez [Maintenance du système Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_maintenance_schedule.htm).

Tableau Cloud est exécuté dans Amazon Web Services. Vous pouvez choisir de déployer votre site dans l’une des régions AWS répertoriées [ici](https://help.tableau.com/current/pro/desktop/fr-ca/publish_tableau_online_ip_authorization.htm).

Tableau effectue des sauvegardes quotidiennes de l’environnement pour la reprise après sinistre. Cependant, ces sauvegardes ont pour but de restaurer le système dans son ensemble. Il incombe aux clients de conserver les sauvegardes de tous les fichiers qu’ils souhaitent récupérer s’ils sont supprimés ou supprimés de Tableau Cloud.

### Administration au niveau du site

Par défaut, les déploiements Tableau Cloud fournissent un site unique pour déployer Tableau auprès de vos utilisateurs. Un modèle de site unique simplifie l’administration de l’environnement tout en permettant des scénarios de gouvernance complets comme recommandé dans [Plan](https://help.tableau.com/current/blueprint/fr-ca/bp_governance_in_tableau.htm#content-governance-in-tableau).

Pour garantir des performances cohérentes sur l’ensemble de la plateforme, Tableau Cloud restreint les sites avec des limites de capacité. Consultez [Capacité du site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm) pour une liste des types de capacité et des allocations associées. Les restrictions de capacité incluent des limites pour le stockage global et pour les tâches que vous pouvez effectuer sur le site. Vous pouvez évaluer si l’un de vos cas d’utilisation serait affecté par ces limites en vous connectant au référentiel Tableau Server et en comparant l’utilisation aux limites de capacité du site. Pour plus d’informations sur la connexion au référentiel, consultez [Collecter des données avec le référentiel Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/perf_collect_server_repo.htm)

### Données d’observabilité

Dans Tableau Cloud, vous ne pouvez pas vous connecter directement à la base de données du référentiel Tableau Server. En revanche, les administrateurs de site ont accès à un projet appelé Admin Insights qui contient des tableaux de bord d’observabilité et des sources de données prédéfinis. Consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm). Admin Insights vous aide à comprendre l’utilisation, les performances, les licences, la gestion des utilisateurs et bien plus encore. Vous pouvez également utiliser les sources de données fournies pour créer des rapports personnalisés ou profiter des accélérateurs construits sur ces données. Pour un exemple, consultez [Accélérateur de temps de chargement du tableau de bord](https://exchange.tableau.com/products/834). La conservation des données par défaut dans Admin Insights est de 90 jours. Avec Advanced Management, vous bénéficiez d’une période de conservation étendue de 365 jours et avez accès au [fichier journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm) pour des données d’observabilité plus détaillées.

### Performances de chargement des vues

Les performances de chargement des vues peuvent varier entre Tableau Cloud et Tableau Server en raison des différences de configuration de l’environnement serveur et de la disponibilité des ressources. Cette performance est influencée par un certain nombre de facteurs, notamment :

- **Architecture mutualisée :** Tableau Cloud est un environnement mutualisé dans lequel les ressources sont partagées entre tous les sites du pod.
- **Configurations optimisées des serveurs :** l’infrastructure et les configurations de Tableau Server peuvent être ajustées en fonction des performances du contenu, tandis que les paramètres de Tableau Cloud sont en grande partie prédéfinis.
- **Capacité des ressources :** les vitesses de lecture/écriture du processeur, de la RAM et du stockage influencent les temps d’analyse, de requête et de rendu.
- **Trafic vers les vues :** le volume de demandes a un impact direct sur l’utilisation des ressources et la charge sur les processus impliqués dans les chargements de vues.
- **Activité de l’utilisateur pair :** les tâches à forte consommation de ressources exécutées par d’autres utilisateurs sur le même pod peuvent avoir un impact sur les performances.

## Connectivité des données

L’emplacement de vos données détermine laquelle des deux options de connectivité vous utilisez avec Tableau Cloud :

- Tableau Cloud peut se connecter directement aux sources de données infonuagiques répertoriées ci-dessous. Pour les connexions directes, certaines bases de données nécessitent d’autoriser Tableau Cloud à accéder à ces sources de données avant de vous connecter. Consultez [Autoriser l’accès aux données dans le nuage publiées sur Tableau Cloud](https://help.tableau.com/current/pro/desktop/fr-ca/publish_tableau_online_ip_authorization.htm).
    
    Connecteurs Tableau Cloud pris en charge
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (compatible avec SQL&nbsp;Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama par Salesforce‡</p><p>Denodo‡</p><p>Dremio par Dremio‡</p></td><td><p>Dropbox*‡</p><p>Connecteur Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatible avec MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>Protocole de données ouvertes‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (pour les connexions virtuelles uniquement)‡</p><p>Listes SharePoint‡</p><p>SingleStore (anciennement MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \*Pour plus d’information sur l’utilisation de la norme OAuth 2.0 pour Google BigQuery, OneDrive et Dropbox dans Tableau Cloud, consultez [Connexions OAuth](https://help.tableau.com/current/online/fr-ca/protected_auth.htm).
    
    \*\*La création Web Teradata ne prend actuellement pas en charge la fonctionnalité Bandes de requêtes. Consultez [Teradata](https://help.tableau.com/current/pro/desktop/fr-ca/examples_teradata.htm) pour plus de détails.
    
    ‡ Prend en charge les connexions virtuelles si vous disposez de Gestion des données. Consultez [À propos des connexions virtuelles et des stratégies de données](https://help.tableau.com/current/online/fr-ca/dm_vconn_overview.htm) dans l’aide de Tableau Cloud pour plus de détails.
    
    §Tableau Cloud ne prend pas en charge SSL à l’aide de Google Cloud SQL.
- Pour les données stockées sur site ou dans un réseau nuage privé, vous pouvez déployer Tableau Bridge. Pour une liste de tous les connecteurs pris en charge et non pris en charge par Tableau Bridge, consultez [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm).

Si vos classeurs contiennent des extraits de sources de données intégrés dont l’actualisation prend plus de 10 minutes, nous vous recommandons de publier chaque source de données séparément du classeur, puis de les actualiser individuellement. Cette approche évite des délais d’expiration pour les requêtes de longue durée. Pour plus d’informations, consultez [Optimiser les performances d’actualisation de Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_eds_performance.htm) et [Publier une source de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources.htm).

### Fichiers

Tableau Cloud prend en charge différents types de fichiers. Les fichiers hébergés sur des plateformes infonuagiques telles que Google Drive, Dropbox, Box et S3 peuvent utiliser les connecteurs directs Tableau Cloud pour prendre en charge les connexions en direct et par extraction. Tableau Bridge prend en charge les connexions de données basées sur des fichiers pour les extraits, mais ne prend pas en charge la connectivité en direct aux données basées sur des fichiers.

### Applications et bases de données

Tableau Cloud prend en charge la plupart des connecteurs pris en charge par Tableau Server, mais il existe quelques différences. Certaines bases de données nécessitent une configuration spécifique pour activer la connectivité directe à Tableau Cloud. Consultez [Autoriser les connexions directes aux données hébergées sur une plateforme de nuage.](https://help.tableau.com/current/online/fr-ca/to_connect_live_sql.htm)

Tableau Cloud et Tableau Bridge ne prennent pas en charge l’authentification auprès d’une base de données à l’aide de Kerberos.

### Connectivité personnalisée

Tableau Cloud est conçu pour utiliser le même connecteur de base de données pour chaque client Tableau Cloud et ne prend donc pas en charge les solutions de connectivité spécifiques au client. Les deux exceptions notables sont l’Hyper API et Tableau Bridge qui peuvent être utilisés pour étendre ou personnaliser votre connectivité. L’Huper API peut créer des extraits qui peuvent être publiés sur Tableau Cloud. Tableau Bridge peut être utilisé pour étendre certaines options de connectivité, par exemple ODBC, JDBC et Web Data Connectors. Consultez [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm).

Vous ne pouvez pas personnaliser la connectivité avec Connector SDK (.taco) sur Tableau Cloud ou avec Tableau Bridge.

Si vous utilisez des connexions virtuelles dans le cadre de l’offre de gestion des données, il peut exister des différences spécifiques au connecteur souhaité. Vérifiez que Tableau Cloud ou Tableau Bridge prend en charge votre scénario.

### Sources de données multidimensionnelles

Tableau Cloud ne prend pas en charge les sources de données multidimensionnelles. Au lieu de cela, nous vous recommandons de vous connecter directement à la base de données sous-jacente sur laquelle le cube est construit pour une plus grande flexibilité dans votre analyse.

### Préparation des données

Tableau Bridge ne prend pas en charge l’exécution des flux Tableau Prep avec Prep Conductor. Suivez plutôt le processus décrit dans l’article de la base de connaissances : [Comment exécuter des flux Tableau Prep Conductor avec des données sur site dans Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=fr-ca), pour automatiser la préparation des données.

## Licences et gestion des utilisateurs

### Licences

Tableau Cloud prend en charge les licences avec les plans d’abonnement basés sur les rôles. En savoir plus sur la page [Tarifs Tableau](https://www.tableau.com/fr-ca/pricing/teams-orgs). Pour éliminer les tâches de gestion des clés, Tableau Cloud attribue par défaut des licences aux utilisateurs avec une gestion des licences basée sur la connexion ([LBLM](https://help.tableau.com/current/online/fr-ca/license_lblm.htm)). Les licences perpétuelles héritées et les licences serveur basé sur les cœurs ne sont pas prises en charge.

Tableau Cloud ne propose pas d’utilisateur « Invité ». Cependant, les applications connectées peuvent être utilisées pour fournir du contenu destiné à une utilisation plus large au sein de votre entreprise. Voir [Utilisation des applications connectées Tableau pour l’intégration d’applications](https://help.tableau.com/current/online/fr-ca/connected_apps.htm).

Si vous accordez une licence Tableau Cloud pour des utilisateurs extérieurs à votre organisation, une licence basée sur l’utilisation pour ces cas d’utilisation externes est disponible. Consultez [Raise Revenue and Lower Costs with Usage-Based Licensing for Tableau Embedded Analytics](https://www.tableau.com/fr-ca/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility).

### Authentification unique

Tableau Cloud prend en charge l’authentification unique (SSO) via SAML et OIDC. Les intégrations directes avec Okta, Azure AD, One Login, Salesforce, PingOne et bien d’autres sont prises en charge.

Tous les utilisateurs accédant à Tableau Cloud doivent utiliser l’authentification multifacteur (MFA) pour s’authentifier dans Tableau Cloud.

Si vous n’utilisez pas de fournisseur SSO, vous pouvez utiliser le type d’authentification intégré de Tableau Cloud, TableauID avec MFA. Vous pouvez également créer des solutions personnalisées avec SAML ou utiliser des [applications connectées](https://help.tableau.com/current/online/fr-ca/connected_apps.htm) pour les solutions intégrées.

Pour plus d’informations, consultez la section [Authentification](https://help.tableau.com/current/online/fr-ca/security_auth.htm) dans l’aide de Tableau Cloud.

### Active Directory, Kerberos et LDAP

Tableau Cloud ne prend pas en charge l’intégration directe avec Active Directory. Cependant vous pouvez [configurer SAML avec Azure AD](https://help.tableau.com/current/online/fr-ca/saml_config_azure_ad.htm) pour l’intégration à Tableau Cloud.

De plus, la plupart des IdP disposent d’une intégration Active Directory qui suffirait pour l’authentification avec Tableau Cloud. Pour un exemple, consultez [Intégration Active Directory (Okta)](https://help.okta.com/fr-ca/Content/Topics/Directory/ad-agent-main.htm).

Tableau Cloud ne prend pas en charge l’authentification Kerberos ni l’utilisation de LDAP comme magasin d’identités.

### Gestion automatisée des utilisateurs et des groupes

Tableau Cloud utilise le système de gestion des identités interdomaines (SCIM) pour automatiser l’échange d’informations sur l’identité des utilisateurs. Il existe plusieurs configurations spécifiques à l’IdP disponibles dans Tableau Cloud. Consultez la section [Automatiser le provisionnement des utilisateurs et la synchronisation des groupes par l’intermédiaire d’un fournisseur d’identité externe](https://help.tableau.com/current/online/fr-ca/scim_config_online.htm).

L’[API REST de Tableau](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api.htm) et [tabcmd 2.0](https://help.tableau.com/current/online/fr-ca/tabcmd.htm) prennent en charge de nombreuses tâches d’automatisation des utilisateurs et des groupes.

Tableau Cloud ne prend pas en charge l’intégration directe avec Active Directory pour le provisionnement d’utilisateurs ou de groupes.

## Extensibilité et intégrations externes

### Outillage automatisé

Tableau Cloud prend en charge les API REST, les API Javascript, les API de métadonnées, les API de tableau de bord, les Webhooks et l’intégration dans les pages HTML pour les utilisateurs authentifiés. Consultez [Outils de développement Tableau](https://www.tableau.com/fr-ca/developer/tools) pour plus d’informations.

Nous vous recommandons de vérifier vos cas d’utilisation avant une migration.

Il existe certaines différences à prendre en compte lorsque vous planifiez votre stratégie d’outils automatisés pour Tableau Cloud :

- Tableau Server prend en charge les API REST pour l’administration au niveau du serveur. Tableau Cloud prend en charge l’administration au niveau du site.
- Tableau Server prend en charge une liste globale de connecteurs de données Web. Tableau Cloud nécessite l’utilisation de Bridge pour exécuter des actualisations d’extraits pour les connecteurs de données Web.
- Les connecteurs sur Tableau Exchange sont uniquement pris en charge par Tableau Server.

Les API prises en charge par Tableau Cloud sont optimisées pour l’authentification avec les jetons d’accès personnels (PAT) Tableau. Prévoyez de refactoriser vos outils pour utiliser l’authentification PAT dans le cadre de votre migration vers Tableau Cloud. Consultez [Jetons d’accès personnels](https://help.tableau.com/current/online/fr-ca/security_personal_access_tokens.htm).

### Extensibilité

Tableau Cloud prend en charge les extensions d’analyse avec R et Python. Consultez [Configurer la connexion avec les extensions d’analytique](https://help.tableau.com/current/online/fr-ca/config_r_tabpy.htm). Cependant, Tableau Bridge ne prend pas en charge les extensions d’analytique, ces extensions ne sont donc compatibles qu’avec les sources de données qui ne nécessitent pas Tableau Bridge.

Tableau Cloud ne prend pas en charge les [étapes de script R ou Python dans un flux Prep](https://help.tableau.com/current/prep/fr-ca/prep_scripts.htm) créés ou publiés sur Tableau Cloud.

### Intégration

Tableau Cloud prend en charge l’intégration de Tableau dans d’autres applications. Il prend en charge l’API d’intégration, diverses options SSO et l’API REST de Tableau pour la gestion des utilisateurs et du contenu.

Il existe deux différences principales entre l’intégration avec Tableau Cloud et Tableau Server :

- Tableau Cloud prend en charge à la fois un modèle de licence basé sur les rôles par abonnement ou un modèle de licence basé sur l’utilisation pour l’intégration de scénarios.
- Tableau Cloud utilise un modèle à locataire unique. Pour garantir la séparation des données, vous pouvez utiliser plusieurs méthodes différentes. La stratégie de séparation des données que vous utiliserez sera déterminée par les besoins de votre entreprise et la solution d’intégration. Les rubriques d’aide de Tableau Cloud suivantes fournissent plus d’informations :
    - [Utiliser des projets pour gérer l’accès au contenu](https://help.tableau.com/current/online/fr-ca/projects.htm)
    - [Utiliser les applications connectées Tableau pour l’intégration d’applications](https://help.tableau.com/current/online/fr-ca/connected_apps.htm)
    - [Gérer la visibilité des utilisateurs du site](https://help.tableau.com/current/online/fr-ca/user_visibility.htm)
    - [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm)

### Personnalisations

Tableau Cloud vous permet de personnaliser certains aspects de l’expérience utilisateur comme la langue, les paramètres régionaux, les logos personnalisés et les images de projet personnalisées. Consultez Personnaliser les paramètres de site et de contenu.

Tableau Cloud ne prend pas en charge les URL personnalisées, les polices personnalisées ou les bannières de bienvenue personnalisées.