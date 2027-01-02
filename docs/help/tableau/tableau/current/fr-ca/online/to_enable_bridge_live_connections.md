---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c20c1d91f6297e74af8e73f36cba60646a81081ed5a23d9cf35dfcad14f6a485
title: Configurer les pools
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e466fa36651822d5a3888cfdc1f0b16b50499f81b9d11161253536dd2feb56e
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer les pools

Cette rubrique décrit comment les administrateurs de site peuvent configurer et gérer la mise en pool pour les clients Bridge. La mise en pool permet aux clients du site d’équilibrer la charge des tâches d’actualisation des données pour les sources de données ou les connexions virtuelles qui se connectent aux données de réseau privé.

L’objectif de ce pool est de répartir les requêtes en direct (ou d’équilibrer leur charge) parmi les clients disponibles dans un pool dont l’accès est limité à un domaine de votre réseau privé. Les pools sont mappés aux domaines, ce qui vous permet de dédier des pools à l’actualisation de données spécifiques et au maintien de la sécurité en limitant l’accès aux domaines protégés de votre réseau privé. Les pools sont mappés aux domaines au moyen de règles de routage, ce qui vous permet de dédier des pools à l’actualisation de données spécifiques et au maintien de la sécurité en limitant l’accès aux domaines protégés de votre réseau privé.

Tableau Cloud répartit les tâches au hasard entre les clients disponibles dans un pool. Lorsqu’un client perd sa connexion pendant une opération, les tâches en cours échouent. Cependant, les requêtes en direct sont relancées aussitôt sur un autre client du pool, sans intervention manuelle.

Bien que le client du pool chargé de la tâche d’actualisation des données soit choisi au hasard, si, pour une raison quelconque, un client ne peut plus effectuer la tâche, la gestion de la tâche est automatiquement redirigée vers un autre client disponible dans le pool. Aucune intervention supplémentaire n’est requise de votre part ou de la part de vos utilisateurs pour prendre en charge ou gérer le pool de clients.

La mise en pool est optimisée pour maintenir à jour les sources de données ou les connexions virtuelles qui se connectent aux données sur un ou plusieurs réseaux privés. La prise en charge de la mise en pool ne s’étend pas aux sources de données qui utilisent des programmations Bridge (héritées).

En général, la mise en pool est optimisées dans les cas suivants :

- **Bridge est utilisé comme service critique.** Si votre entreprise exige que la prise en charge des requêtes en direct et des actualisations programmées soit disponible même si un client cesse d’être disponible.
- **Le client a atteint sa capacité.** Si le trafic de votre site existant dépasse la capacité actuelle du client.
- **Planifications gérées par Tableau Cloud pour les sources de données basées sur des fichiers.** Depuis la version 2021.4.3 du client Bridge, les pools Bridge activent les programmations d’actualisation pour les sources de données basées sur des fichiers.
- **Actualisation des données sur plusieurs réseaux privés.**
- **Connexions virtuelles.** (Requiert Gestion des données) Bridge est nécessaire pour actualiser les données dans les connexions virtuelles connectées aux données du réseau privé. Pour plus d’informations sur les connexions virtuelles, consultez [À propos des connexions virtuelles et des stratégies de données](https://help.tableau.com/current/online/fr-ca/dm_vconn_overview.htm).

### Avant de configurer le pool

Avant de pouvoir configurer le pool de clients de votre site, vérifiez les éléments suivants :

- Les clients doivent être installés et opérationnels. Pour plus d’informations sur les logiciels et le matériel, consultez [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_scale.htm#system).
- Les clients sont configurés pour s’exécuter en tant que service. Pour plus d’informations, consultez [Mode Application versus mode Service](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm#mode).
- L’utilisateur authentifié dans un client est un administrateur de site Tableau Cloud. Pour plus d’informations sur le déploiement de Bridge, consultez [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_scale.htm).
- Pour actualiser les connexions virtuelles, assurez-vous que tous les clients du pool exécutent Bridge 2021.4 (ou versions ultérieures).
- Pour équilibrer la charge des sources de données basées sur des fichiers, assurez-vous que :
    - Tous les clients du pool exécutent Bridge 2021,4.3 (ou versions ultérieures).
    - Les références aux données de fichier doivent utiliser le chemin UNC complet qui inclut le nom du serveur ou le nom d’hôte. Pour plus d’informations, consultez [À propos du client Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm).
    - Les sources de données basées sur des fichiers sont extraites uniquement.

#### Remarque sur les rôles utilisateur

Seuls les administrateurs de site, ou les utilisateurs dotés du rôle Administrateur de site ou Administrateur de site - Creator peuvent configurer et gérer les clients mis en pool. Quel que soit le type d’utilisateur authentifié sur le client, seuls les administrateurs de site peuvent ajouter de nouveaux pools, ajouter des clients à un pool, en supprimer et surveiller les clients d’un pool.

#### Remarque sur les tâches d’actualisation

La page « Tâches » peut afficher les tâches d’actualisation Bridge achevées, en cours, en attente, annulées et suspendues qui utilisent les programmations d’actualisation Bridge. Cela inclut les actualisations pour les sources de données basées sur des fichiers et non basées sur des fichiers. Pour plus d’informations, consultez [À propos des travaux d’actualisation Bridge](https://help.tableau.com/current/online/fr-ca/server_backgrounder_job_management.htm#bridge). Pour plus d’informations sur les différentes manières de surveiller l’activité de Bridge, consultez [Surveiller les tâches d’actualisation des données](https://help.tableau.com/current/online/fr-ca/to_bridge_manage.htm#monitor).

### Étape 1 : Vérifier que les clients peuvent se connecter au site

Pour que Bridge fonctionne avec votre site, vous devez autoriser les clients à s’authentifier sur le site.

1. Connectez-vous à Tableau Cloud à l’aide des informations d’identification de votre administrateur de site et accédez à la page Paramètres.
2. Cliquez sur l’onglet **Authentification** et vérifiez que la case à cocher **Autoriser les clients à se connecter automatiquement à ce site Tableau Cloud** est cochée sous le titre Clients connectés. Pour plus d’informations sur cette case à cocher, consultez [Accéder à des sites depuis des clients connectés](https://help.tableau.com/current/online/fr-ca/to_connected_clients.htm).
    
    **Remarque :** le cas échéant, l’option des clients connectés doit être activée pour prendre en charge l’authentification multifacteur avec l’authentification Tableau. Si les clients connectés sont désactivés pour votre site, Bridge ne peut prendre en charge que l’authentification par nom d’utilisateur et mot de passe Tableau.

### Étape 2 : Configurer un pool

Les pools, qui nécessitent des clients Bridge 2021.4 (ou versions ultérieures), permettent d’acheminer les requêtes en direct et d’extraire les tâches d’actualisation vers le réseau privé approprié. Utilisez des pools pour accéder aux données réparties sur plusieurs réseaux privés, activez les actualisations d’extraits pour les sources de données basées sur des fichiers et pour prendre en charge les tâches d’actualisation des données pour les connexions virtuelles.

1. Dans l’onglet Bridge, sous Mise en pool, cliquez sur le bouton Ajouter un nouveau pool.
2. Dans la boîte de dialogue, entrez un nouveau nom de pool dans la zone de texte Pool et cliquez sur Enregistrer.

Une fois que vous avez configuré au moins un pool, dans le cadre du processus de publication, Tableau Cloud associe automatiquement certaines sources de données ou connexions virtuelles aux pools Bridge et clients.

### Étape 3 : Configurer les règles de routage pour vos pools

Les règles de routage indiquent à Tableau Cloud quel pool doit traiter les requêtes en direct et les actualisations d’extrait pour un domaine de réseau privé (ou une adresse IP) et, éventuellement, un ou plusieurs projets. Gérez ces règles sur Tableau Cloud dans **Paramètres > Règles de routage** du site. Pour connaître les étapes de configuration détaillées, consultez [Gérer les règles de routage](https://help.tableau.com/current/online/fr-ca/routing_rules.htm).

Le nombre total combiné de pools et de règles de routage de votre organisation ne peut pas dépasser 100.

#### Base de routage

Les décisions de routage dépendent exclusivement du nom d’hôte ou de l’adresse IP. Lorsque vous utilisez des règles de routage, elles dépendent du projet contenant la source de données ou la connexion virtuelle. Les chaînes de connexion et les différents paramètres de connexion ne sont pas évalués ni utilisés pour le routage.

#### Types de règles

- **Autorisation** : mappe le trafic du réseau privé correspondant à un pool nommé précis.
- **Blocage** : empêche Bridge de se connecter au domaine spécifié sur tout le site. Une règle de blocage n’est associée à aucun pool et s’applique à l’échelle du site (il est impossible de bloquer un domaine pour certains projets uniquement).

#### Domaines partagés entre les pools

Lorsque les règles ne s’appliquent pas à des projets, chaque domaine correspond à un seul pool. Les règles de routage permettent à plusieurs pools de partager un même domaine, à condition que chaque règle associe le domaine à un ensemble distinct de projets.

Exemple : Acheminer un même domaine vers des pools différents

Lorsque plusieurs projets doivent accéder au même hôte sous-jacent avec leurs propres ressources client :

- Règle 1 : hôte `database.myco.lan` + projet A → acheminé vers le pool A
- Règle 2 : hôte `database.myco.lan` + projet B → acheminé vers le pool B

Chaque règle associe le domaine hôte à un projet distinct. Par conséquent, les deux pools peuvent partager le domaine sans conflit.

#### Gérer des spécifications de domaine et d’adresse IP

Lorsque vous configurez des règles de routage, spécifiez les noms de serveur ou les adresses IP utilisés dans la connexion à la source de données ou la connexion virtuelle :

- **Nom de domaine exact** : peut être un nom de domaine totalement qualifié ou un nom de domaine partiellement qualifié (par exemple, mssql.myco.lan, fitness-challenge). Les numéros de port ne sont pas autorisés.
- **Caractères génériques** : pour couvrir les sous-domaines, placez un caractère générique au début, immédiatement suivi d’un point (par exemple, \*.myco.lan).
- **Adresse IPv4 exacte** : adresses IPv4 littérales (p. ex., 192.168.0.50). Les adresses IPv6 ne sont pas prises en charge.
- **Plages de sous-réseau** : utilisez la notation CIDR pour définir des plages d’adresses IP (p. ex., 10.0.0.0/16).

Remarque : N’utilisez pas `*.tableau.com` dans les règles de routage. Le domaine `*.online.tableau.com` est utilisé pour le filtrage proxy des connexions sortantes.

#### Syntaxe et directives relatives aux règles de routage

Pour acheminer ou limiter le trafic de Bridge, appliquez les règles ci-dessous à la définition des domaines et des projets :

- Le nombre total combiné de pools et de règles de routage ne peut pas dépasser 100.
- Une même combinaison de domaine et de projet ne peut apparaître qu’une seule fois : les doublons ne sont pas enregistrés.
- Le domaine ou l’adresse IP spécifiés doivent être accessibles à tous les clients Bridge du pool attribué.
- Le routage par projet évalue le projet contenant la source de données publiée ou la connexion virtuelle, et non le classeur ou le flux qui l’utilise. Pour le contenu créé sur le Web, seul le domaine est pris en compte.
- Vérifiez qu’il existe au moins un pool nommé avant de créer une règle d’autorisation. Le pool par défaut est conservé par souci de rétrocompatibilité, mais les pools nommés sont recommandés.
- Le caractère générique (\*), facultatif, placé au début, inclut tous les sous-domaines; il doit être immédiatement suivi d’un point (`*.myco.com`).
- N’incluez pas les numéros de port. Les noms de domaine exacts peuvent être un nom de domaine totalement qualifié ou un nom de domaine partiellement qualifié.
- Les entrées de domaine peuvent contenir des caractères alphanumériques (`A–Z, a–z, 0–9`) et des symboles courants (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Remarque :** N’utilisez pas `*.tableau.com` dans les règles de routage. Le domaine `*.online.tableau.com` est utilisé pour le filtrage proxy des connexions sortantes.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Scénario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Description</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Exemple</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nom de domaine exact</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Peut être un nom de domaine totalement qualifié ou un nom de domaine partiellement qualifié. Les numéros de port ne sont pas autorisés.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Série de noms de domaine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisez un caractère générique de début facultatif (*) pour inclure tous les sous-domaines. Le * doit être suivi directement d’un point.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Adresse IPv4 exacte</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisez un littéral IPv4 (les abréviations ne sont pas autorisées). Les adresses IPv6 ne sont pas prises en charge.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plage d’adresses IPv4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisez la notation de masque de sous-réseau CIDR pour inclure une plage d’adresses IPv4.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Règle de blocage</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Blocage à l’échelle du site. Empêche Bridge de se connecter aux hôtes correspondants, pour tout le site, peu importe le pool. Aucun pool ne peut lui être attribué.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (bloqué)</td></tr></tbody></table>

#### Exemples de règles de routage

**Exemple 1 : données de base de données**

Supposons que vous souhaitez que Bridge :

- Effectue des tâches d’actualisation des données pour les données situées dans `data.lan` et `sqlserver.myco.lan.`
- Empêche les tâches d’actualisation des données pour les données situées dans `oracle.myco.lan`.

Pour que Bridge puisse prendre en charge ce scénario, configurez les règles suivantes dans **Paramètres > Règles de routage** du site :

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Domaine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Type de règle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Projet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Résultat</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autoriser</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pool A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Actualise les données dans <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autoriser</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Pool B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Actualise les données dans<code> sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bloquer</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Aucun&nbsp;-&nbsp;à l’échelle du site)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Bloque les tâches d’actualisation des données à l’échelle du site pour <code>*.myco.lan</code> (y compris<code> oracle.myco.lan</code>), tandis que <code>sqlserver.myco.lan</code> n’est pas bloqué grâce à sa règle d’autorisation explicite.</td></tr></tbody></table>

**Exemple 2 : données de fichier**

Supposons que vous ayez des données de fichiers (`\\fileserv.myco.lan\Shared\employees.csv`). Pour permettre à Bridge d’accéder à ce partage de fichiers, créez une règle d’autorisation attribuée à votre pool cible en utilisant l’un des modèles de domaine suivants :

- Option 1 : `*.lan`
- Option 2 : `*.myco.lan`
- Option 3 : `fileserv.myco.lan`

Remarque : L’ordinateur hôte doit autoriser l’accès réseau au dossier partagé, les références doivent utiliser le chemin d’accès UNC complet, et les sources de données basées sur des fichiers prennent en charge uniquement les actualisations d’extrait.

### Étape 4 : Ajouter les clients à un pool

Suivez la procédure ci-dessous pour affecter des clients qui ne sont pas encore affectés à un pool.

**Remarque :** pour prendre en charge les tâches d’actualisation des données pour toutes les données, assurez-vous que les clients du pool exécutent Bridge 2021.4 (ou versions ultérieures).

1. Dans l’onglet Bridge de la table **Clients non attribués**, accédez au client que vous souhaitez attribuer à un pool et cliquez sur Attribuer.
2. Dans le menu déroulant Pool, sélectionnez le pool que vous souhaitez associer au client.
3. Répétez l’étape 2 pour chaque client que vous souhaitez affecter à un pool.

## Résolution des problèmes de mise en pool

**Les tâches d’actualisation Bridge échouent avec l’une des erreurs énumérées ci-dessous.**

Vous pouvez consulter les erreurs suivantes dans la page Tâches et la vue administrative Tâches en arrière-plan hors extraits.

- « errorID=NO\_POOLED\_AGENTS\_ASSIGNED »
    
    Ce problème est spécifique aux pools par défaut et peut survenir pour l’une de ces deux raisons : 
    
    - Lorsque l’adresse du serveur ou l’adresse IP d’une source de données ne correspond pas à une règle de routage active. Cela a pour effet d’acheminer les tâches d’actualisation vers le pool par défaut, où il se peut qu’aucun client ne soit affecté. Vérifiez qu’il existe une règle d’autorisation pour le domaine et le projet de la source de données, et qu’elle est associée à un pool actif.
    - Lorsqu’il n’y a pas de clients dans le pool par défaut. Pour résoudre ce problème, ajoutez au moins un client Bridge 2020.2 (ou ultérieur) au pool par défaut. Pour plus d’informations, consultez [Étape 4 : Ajouter les clients à un pool](#step4).
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    Ce problème peut se produire s’il n’y a pas de clients dans le pool nommé. Pour résoudre ce problème, ajoutez au moins un client Bridge 2021.4 (ou ultérieur) au pool nommé. Pour plus d’informations, consultez [Étape 4 : Ajouter les clients à un pool](#step4).
- « errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH »
    
    Ce problème peut se produire lorsqu’un travail d’actualisation tente de s’exécuter sans au moins un client Bridge 2020.2 (ou ultérieur) dans le pool. Pour résoudre ce problème, ajoutez au moins un client Bridge 2020.2 (ou ultérieur) au pool. Pour plus d’informations, consultez [Étape 3 : Configurer les règles de routage pour vos pools](#step3).
- « errorID=NO\_POOLED\_AGENTS\_CONNECTED »
    
    Ce problème peut se produire lorsqu’aucun des clients du pool n’est disponible pour exécuter des tâches d’actualisation des données. Pour plus d’informations, consultez la section [Configurer les pools](#status) ci-dessus.
- « errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY » ou « errorMessage : Maximum concurrency reached » dans le client
    
    Ces problèmes peuvent se produire si le nombre de tâches d’actualisation en cours d’exécution à un moment donné excède la capacité de votre pool de clients. Vous pouvez résoudre ce problème comme suit : 
    
    - Ajoutez des clients supplémentaires au pool. Pour plus d’informations, consultez [Étape 4 : Ajouter les clients à un pool](#step4).
    - Augmentez la taille du paramètre **connectionPool** sur chaque client. Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#poolcapacity).
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    Depuis Tableau 2021.4, ce problème peut se produire lorsque les clients du pool doivent être mis à niveau vers Bridge 2021.4 (ou versions ultérieures) afin d’exécuter des tâches d’actualisation des données. Pour plus d’informations sur la mise à niveau de clients, consultez [Installer Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm#upgrade-bridge).
- **Doublons de règles de routage ou erreurs de projet sans correspondance**
    
    Si des requêtes ne sont pas acheminées ou se terminent par une erreur :
    
    - **Règles en double** : vérifiez qu’il n’existe aucune règle en double associant exactement le même domaine et le même projet.
    - **Correspondance de projet** : vérifiez que la source de données ou la connexion virtuelle se trouve dans le projet spécifié par la règle. Lorsque du contenu change de projet, mettez la règle à jour pour qu’elle reflète ce changement.
    
    Pour obtenir plus de conseils sur la résolution de problèmes, consultez [Gérer les règles de routage](https://help.tableau.com/current/online/fr-ca/routing_rules.htm)

**Les clients de Bridge sont déconnectés**

Ce problème peut se produire si vous déployez un grand nombre de clients sous le même compte de services Windows. Lorsqu’il y a plus de 10 clients en cours d’exécution sous un seul compte de services Windows, les mesures de sécurité du compte peuvent entraîner la déconnexion des clients. Pour plus d’informations, consultez [Compte de services Windows](https://help.tableau.com/current/online/fr-ca/to_bridge_scale.htm#windows).

**Autres problèmes potentiels de mise en pool**

Lorsque vous essayez de diagnostiquer des problèmes liés au regroupement, envisagez de consulter les fichiers journaux suivants pour un client sur la machine client Bridge : _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jprotocolserver\_<process\_id>_. Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#log-config).

**L'ajout d'un nouveau pool entraîne une erreur, une erreur système interne s'est produite**

Cette erreur apparaît lorsque le nombre total combiné de pools et de règles de routage dépasse la limite de 100.