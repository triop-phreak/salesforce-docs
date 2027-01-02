---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cfb41c26f8d544f0745182db223fad8078082662ddb9d3a6a2d1f8f515d7f33
title: FAQ Tableau Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_faq.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c851d82c5201912bc46916cc2d735dc102ac765d652fb869a9e078a5600fd2e
description: Frequently asked questions about Tableau Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# FAQ Tableau Bridge

Trouvez les réponses aux questions fréquemment posées sur Tableau Bridge.

## Notions fondamentales de Bridge

### Présentation de Tableau Bridge

Tableau Bridge est un client proxy qui s’exécute sur une machine de votre réseau et est utilisé pour connecter les données de votre réseau privé à Tableau Cloud. Bridge est installé derrière le pare-feu de votre organisation. Il peut accéder aux données sur site et dans le cloud virtuel (cloud privé isolé hébergé dans un cloud public) via une connexion sortante établie et sécurisée de vos données vers Tableau Cloud.

Consultez [Utiliser Tableau Bridge](https://help.tableau.com/current/online/fr-fr/data_fresh_sync_section.htm).

### Cas d’utilisation de Tableau Bridge

Si une partie ou la totalité de vos données se trouve sur site ou dans un cloud virtuel derrière le pare-feu, vous pouvez utiliser Bridge pour accéder à vos données et les connecter en toute sécurité à Tableau Cloud. Les données incluent aussi bien les fichiers .csv sur votre réseau privé que celles stockées dans un entrepôt de données.

Bridge maintient également vos données à jour. Si vous devez actualiser une de vos visualisations à mesure que les données sont modifiées, Bridge peut garder les données à jour dans Tableau Cloud, soit en actualisant automatiquement les extraits, soit en transmettant des requêtes en direct à vos sources de données sur site.

### Quel est le coût de Tableau Bridge ?

Tableau Bridge est un client gratuit pris en charge qui est utilisé avec Tableau Cloud.

### Quels sont les systèmes d’exploitation pris en charge et la configuration matérielle minimale requise pour Tableau Bridge ?

Bridge est pris en charge sur les machines Windows 64 bits et Linux. Pour Bridge sous Linux, vous devez créer une image Docker personnalisée. Pour plus d’informations sur la configuration matérielle minimale requise, voir [Logiciels et matériel recommandés](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm#system).

### Avons-nous besoin d’une installation Tableau Bridge distincte pour chaque site Tableau Cloud ?

Oui. Tableau Bridge ne peut se connecter qu’à un seul site Tableau Cloud à la fois. Tableau recommande d’installer le client Bridge sur une machine virtuelle dédiée derrière votre pare-feu pour éviter qu’il n’entre pas en concurrence avec les ressources d’autres applications. Un seul client peut être installé sur un ordinateur. Pour plus d’informations, consultez [Installer Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm).

### Puis-je utiliser Bridge même si je peux me connecter aux données directement depuis Tableau Cloud ?

Vous n’avez pas besoin d’utiliser Bridge si Tableau Cloud peut accéder directement aux données. Bridge agit comme un proxy et selon le débit, il est possible que Bridge soit plus lent qu’une connexion directe à la source de données.

### Comment installer Bridge ?

(Windows) Téléchargez le programme d’installation depuis la page [Téléchargements](https://www.tableau.com/fr-fr/support/releases/bridge?_ga=2.221107416.1990179398.1663001829-720568525.1657234993) et suivez les instructions de la section [Installer Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm). Consultez [Logiciel et matériel recommandés](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm#system).[](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm#system)

(Linux) Pour utiliser Bridge sous Linux, vous devez créer une image Docker personnalisée, installer le package RPM, puis exécuter Bridge à partir de l’image du conteneur.

## Sécurité

### Comment Bridge assure-t-il la sécurité des données ?

Tout le trafic entre Bridge et Tableau Cloud est sécurisé par TLS. Bridge établit une connexion initiale sortante. Toutes les communications sont initiées derrière un pare-feu en utilisant les ports 80 et 443. Après la connexion sortante initiale, la communication est bidirectionnelle. Les données en transit, vers et depuis Tableau Bridge, sont cryptées. Bridge utilise les protocoles suivants selon le type de connexion utilisé par le contenu :

- Pour les connexions en direct et les connexions aux extraits utilisant des programmations d’actualisation, des WebSockets sécurisés (wss://).
- Pour les actualisation d’extraits utilisant les (anciennes) programmations Bridge, le protocole HTTP Secure (https://).

Pour que vos données soient transmises uniquement à Tableau Cloud, vous pouvez implémenter le filtrage basé sur le domaine aux connexions sortantes (filtrage de proxy de transfert) depuis le client Bridge.

Voir [Sécurité de Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_security.htm).

### Existe-t-il d’autres moyens de sécuriser les données ?

Vous pouvez utiliser la liste d’autorisations pour identifier les sites autorisés à accéder à vos données et exclure les sites qui ne sont pas inclus dans la liste. Certaines sources de données sont toujours « natives Cloud », comme Amazon Athena, Redshift, Azure SQL Database, Google Cloud SQL. Dans ces cas, Tableau Cloud s’attend à se connecter directement via la liste d’adresses IP autorisées par défaut lorsque le connecteur natif est utilisé.

Il est possible de configurer Tableau Bridge pour qu’il fonctionne avec des sources de données « natives Cloud » si les données sont isolées d’Internet dans un sous-réseau privé (dans quel cas la liste d’adresses IP autorisées n’est pas une option).

### De quelles autorisations ai-je besoin ?

- Vous avez besoin d’accéder au compte Tableau Cloud utilisé pour la connexion au client Tableau Bridge et au site associé aux données.
- Pour affecter le client Bridge à un pool (pool par défaut ou pool nommé), vous avez besoin du rôle Administrateur de site - Creator ou Administrateur de site - Explorer.
- Pour exécuter des extraits d’actualisation :
    - Pour les programmations d’actualisation, l’utilisateur a besoin du rôle Creator ou Explorer (peut publier). Le client Bridge doit être configuré correctement par l’administrateur du site.
    - Pour les anciennes programmations Bridge, étant donné qu’elles doivent être affectées à un client Bridge spécifique, l’utilisateur doit être le propriétaire de ce client Bridge (si le client n’a que l’autorisation Creator ou Explorer (peut publier)) ou bien un administrateur de site.
- Un rôle Creator ou Explorer (peut publier) et une licence Data Management sont requis pour publier des connexions virtuelles et garder les données à jour avec Bridge.
- (Windows) Le compte Windows qui exécute Bridge doit avoir accès à toutes les sources de données auxquelles il est connecté.
- (Windows) Le compte utilisateur Windows doit être membre du groupe d’administrateurs locaux pour exécuter le client en mode service. Si l’utilisateur n’est pas un administrateur local, il peut exécuter le client Bridge en mode Application, mais il doit alors rester connecté à l’ordinateur Windows.

### Quelles sont les informations d’identification utilisées lors de l’accès aux données ?

Pour les extraits avec d’anciennes programmations Bridge, les informations d’accès doivent être intégrées dans le client Bridge. Le propriétaire du client Bridge doit se connecter à l’ordinateur Windows et entrer manuellement les informations d’identification. Les informations d’identification pour la base de données sont alors stockées sur l’ordinateur utilisant le Gestionnaire d’identifiants Windows.

Pour les programmations d’actualisation Bridge, les informations d’identification peuvent être intégrées pour la source de données publiée dans Tableau Cloud.

Pour les sources de données accessibles via l’authentification Windows, il n’y a pas d’informations d’identification à intégrer, mais le compte Windows sous lequel Bridge s’exécute doit avoir accès à la base de données source.

Tableau Bridge prend en charge OAuth lors de la connexion à des données privées qui utilisent OAuth et à des données publiques qui utilisent OAuth lorsqu’elles sont jointes à des données privées. Les informations d’identification enregistrées ou les connecteurs de trousseaux gérés sont tous deux pris en charge par OAuth. Le type de fonctionnalité dépend du connecteur que vous utilisez. Bridge prend en charge à la fois les actualisations d’extraits et en direct pour les sources de données utilisant l’authentification OAuth.

**Remarque** : la prise en charge des jetons d’actualisation à usage unique (parfois appelés jetons d’actualisation en continu ou rotation des jetons d’actualisation) pour les connexions OAuth a été ajoutée dans Tableau Cloud avec la version 2025.2 (été 2025) et ajoutée dans Tableau Server avec la version 2025.3 si le fournisseur de la source de données le prend en charge. Ces étapes ne sont pas encore prises en charge sur les connexions Tableau Bridge à Tableau Cloud. Si vous utilisez la configuration OAuth externe pour la connexion, consultez la [documentation sur la configuration et l’utilisation d’OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documents de configuration OAuth") dans GitHub pour plus d’informations.

Tableau Bridge prend en charge l’authentification Windows intégrée qui utilise Kerberos. Consultez la section [Authentification Windows intégrée](https://learn.microsoft.com/fr-fr/aspnet/web-api/overview/security/integrated-windows-authentication). Par contre, Bridge ne prend pas en charge les connexions qui utilisent Kerberos comme mécanisme d’authentification autonome.

### Quelles sont les exigences d’authentification multifacteur ?

Si l’authentification multifacteur (MFA) est activée avec l’authentification Tableau, l’option Client connecté doit être activée pour que le site autorise les clients Bridge à s’exécuter sans surveillance, et si elle est activée, prenne en charge l’authentification multifacteur avec l’authentification Tableau. Si les clients connectés sont désactivés pour le site, Bridge ne peut prendre en charge que l’authentification par nom d’utilisateur et mot de passe Tableau.

Consultez [Accéder à des sites depuis des clients connectés](https://help.tableau.com/current/online/fr-fr/to_connected_clients.htm#bridge).

## Connexions

### Quels types de connexion Bridge prend-il en charge ?

**Connexion aux extraits :** lorsque les sources de données ou les connexions virtuelles utilisent des extraits pour se connecter aux données de réseau privé, vous pouvez faire appel à Bridge pour effectuer des actualisations programmées de ces extraits. Voir [Exigences supplémentaires pour les connexions aux extraits](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#conn_extract).

**Connexion en direct** : Bridge prend en charge les sources de données ou les connexions virtuelles avec des connexions en direct à un réseau privé. Si le propriétaire du contenu publie une source de données ou une connexion virtuelle utilisant une connexion en direct et que Tableau Cloud détecte qu’il ne peut accéder directement aux données de cette connexion, des requêtes en direct sont automatiquement utilisées pour garder à jour le contenu. Voir [Exigences supplémentaires pour les connexions en direct](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#conn_live).

Le type de données que Bridge peut prendre en charge relève de l’une des catégories suivantes :

- Données relationnelles
- Données de fichiers, y compris des fichiers Excel, des fichiers texte et des fichiers de statistiques (.sas7bdat).
- Données cloud privées, y compris Amazon Redshift, Teradata et Snowflake. Pour plus d’informations, consultez [Se connecter aux données cloud privées](https://help.tableau.com/current/online/fr-fr/to_bridge_vpc.htm).
- (Limité) Données JDBC.
- (Limité) Données ODBC.
- SDK Connecteur de données Web 2.0. [Mettre les données à jour](https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm)
- Données utilisées dans une source de données multiconnexion (c’est-à-dire des sources de données qui contiennent une jointure entre bases de données), lorsque tous les connecteurs sont pris en charge par Bridge. Pour plus d’informations, consultez [Actualisation de sources de données avec jointure entre bases de données dans Tableau Bridge](https://kb.tableau.com/articles/HowTo/refreshing-federated-multi-connection-data-sources-on-tableau-bridge?lang=fr-fr) dans la base de connaissances de Tableau.

### Quels sont les types de connexion non pris en charge par Bridge ?

Connecteurs non pris en charge :

- Microsoft Analysis Services
- Microsoft PowerPivot
- Oracle Essbase
- SAP NetWeaver Business Warehouse
- Connecteurs (.taco) créés avec le [SDK Tableau Connector](https://tableau.github.io/connector-plugin-sdk/docs/) et connecteurs disponibles via [Tableau Exchange](https://exchange.tableau.com/connectors). Consultez [Connecteurs et types de données](https://help.tableau.com/current/online/fr-fr/to_sync_local_data.htm#Connecto).

Types de connexion non pris en charge :

- Connexions en direct à des données basées sur des fichiers (Excel, .csv, etc.)
- Connexions en direct aux extraits Google Cloud SQL, OData, Progress OpenEdge et Tableau
- Toutes les connexions à des données basées sur des cube
- Snowflake lorsqu’il est utilisé avec des connexions virtuelles

### Bridge peut-il être configuré pour fonctionner en continu ?

(Windows) Bridge peut fonctionner dans deux modes différents : le mode Application et le mode Service. Tableau vous recommande d’exécuter Bridge en mode Service. Si votre client est configuré pour s’exécuter en mode Service, vous n’avez pas besoin d’être connecté à l’ordinateur sur lequel le client s’exécute, mais votre ordinateur doit être allumé. Par défaut, le client s’exécute en tant qu’application. Cela signifie que l’utilisateur Windows doit être connecté à l’ordinateur sur lequel le client s’exécute pour que les actualisations planifiées puissent aboutir. Après la connexion, le client Bridge s’ouvre à partir de la barre d’état système.

(Linux) Bridge sous Linux s’exécute dans l’arrière-plan de Linux, ce qui est l’équivalent du mode Service dans Tableau Bridge sous Windows.

Consultez [Mode Application versus mode Service](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#application--versus-service-mode).

### Puis-je me connecter à une source de données intégrée dans un classeur ?

Oui. Tableau Bridge prend en charge la publication d’un classeur directement sur Tableau Cloud à l’aide de sources de données intégrées.

## Équilibrage de charge et création de pools

### Comment équilibrer la charge des actualisations de données avec Bridge ?

Vous pouvez configurer un pool pour répartir les tâches d’actualisation des données entre les clients Bridge disponibles. Les pools sont mappés aux domaines, ce qui vous permet de dédier des pools à la conservation de données spécifiques et au maintien de la sécurité en restreignant l’accès aux domaines protégés de votre réseau privé.

Consultez [Configurer le pool de clients Bridge.](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm)

## Mise à l’échelle et déploiement

### Comment effectuer une mise à l’échelle avec Bridge ?

Comme point de départ, nous vous recommandons de configurer initialement au moins deux clients Tableau Bridge pour la redondance. Dans le cas de plusieurs déploiements Bridge, plusieurs clients Bridge sont nécessaires pour prendre en charge les besoins d’actualisation des données.

Bridge prend en charge jusqu’à 10 actualisations simultanées d’extraits de sources de données publiées par défaut. Cette valeur peut être modifiée en fonction de votre charge de travail et de vos exigences matérielles. Consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_change_computer_site.htm). Déterminez combien d’extraits de sources de données publiées sont nécessaires dans la fenêtre de temps disponible. Dans de nombreux cas, il existe plusieurs blocs de temps concentrés pendant lesquels exécuter les extraits. Vous avez besoin d’un nombre suffisant de clients Bridge pour effectuer toutes les actualisations d’extraits requises pendant cette fenêtre temporelle. Par exemple, si vous avez 7 heures d’actualisations d’extraits à exécuter et une fenêtre de 4 heures pour les exécuter, il est conseillé d’utiliser 2 clients Bridge.

Bridge prend en charge 16 requêtes en direct par client. Déterminez le nombre d’utilisateurs simultanés. Les administrateurs de site peuvent surveiller le trafic vers les sources de données avec des connexions en direct en utilisant une vue administrative intégrée dans Tableau Cloud. Cela donne une vue d’ensemble de la fréquence d’accès à des sources de données particulières avec des connexions en direct.

Dans le cadre de votre pilote et de votre déploiement, vous devez surveiller l’utilisation au fil du temps.

Consultez [Planifier votre déploiement Bridge.](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm)

## Surveillance

### Comment puis-je surveiller Bridge ?

Vous pouvez utiliser la vue administrative [Trafic vers les sources de données connectées à Bridge](https://help.tableau.com/current/online/fr-fr/adminview_bridge_datasources.htm) pour voir l’utilisation des sources de données avec des connexions en direct. Cette vue peut vous aider à déterminer les sources de données les plus utilisées et celles qui le sont moins souvent.

La vue administrative [Extraits Bridge](https://help.tableau.com/current/online/fr-fr/adminview_bridge_extract.htm) capture les 30 derniers jours d’activité d’actualisation par Tableau Bridge. Seuls les travaux qui ont été démarrés avec succès par le client Bridge ont un enregistrement dans la vue d’administrative Extraits Bridge.

Dans la page Travaux, vous pouvez survoler les travaux planifiés qui sont en cours ou qui sont terminés pour voir des informations sur le client Bridge et le pool utilisé pour le travail.

Des informations sur les événements relatifs aux travaux Tableau Bridge apparaîtront également dans le journal d’activité. Consultez [bridge\_job](https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm#bridge-job) dans la rubrique Référence des types d’événements de site dans le journal d’activité.