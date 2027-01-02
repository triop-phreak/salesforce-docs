---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03dea1511ca50d693df68edf8716799d7b215fa666c37db67eb381ec910d583d
title: Configurer les pools
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ba8e7269b3cff7172d13ad840c46957693fd7a8d7d83ceb45c3c6b8e6f18edd
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer les pools

Cette rubrique décrit comment les administrateurs de site peuvent configurer et gérer la mise en pool pour les clients Bridge. La mise en pool permet aux clients de l’ensemble du site d’équilibrer la charge des tâches d’actualisation des données pour les sources de données ou les connexions virtuelles qui se connectent aux données du réseau privé.

L’objectif d’un pool est de répartir les tâches d’actualisation des données (ou d’en équilibrer la charge) parmi les clients disponibles dans un pool dont l’accès est défini sur un domaine au sein de votre réseau privé. Les pools sont mappés aux domaines, ce qui vous permet de dédier des pools à la conservation de données spécifiques et au maintien de la sécurité en restreignant l’accès aux domaines protégés de votre réseau privé. Les pools sont mappés aux domaines via des règles de routage, ce qui vous donne la possibilité de dédier des pools à l’actualisation de données spécifiques et au maintien de la sécurité en restreignant l’accès aux domaines protégés de votre réseau privé.

Tableau Cloud distribue les tâches de manière aléatoire entre les clients disponibles dans un pool. Si la connexion d’un client est interrompue en cours d’opération, les tâches en cours échouent. Toutefois, les requêtes en direct sont immédiatement relancées sur un autre client du pool sans nécessiter d’intervention manuelle.

Bien que le client du pool chargé de la tâche d’actualisation des données soit choisi au hasard, si, pour une raison quelconque, un client ne peut plus effectuer la tâche, la gestion de la tâche est automatiquement redirigée vers un autre client disponible dans le pool. Aucune intervention supplémentaire n’est requise de votre part ou de la part de vos utilisateurs pour prendre en charge ou gérer le pool de clients.

La mise en pool est optimisée de manière à garder à jour les sources de données ou les connexions virtuelles qui se connectent aux données sur un ou plusieurs réseaux privés. La prise en charge de la mise en pool ne s’étend pas aux sources de données qui utilisent les (anciennes) programmations Bridge.

En général, nous recommandons la mise en pool dans les cas suivants :

- **Bridge est utilisé comme service critique.** Si votre entreprise exige que la prise en charge des connexions en direct et des actualisations programmées soit disponible même si un client cesse d’être disponible.
- **Le client a atteint sa capacité.** Si le trafic de votre site existant dépasse la capacité actuelle du client.
- **Programmations gérées par Tableau Cloud pour les sources de données basées sur des fichiers.** Depuis la version 2021.4.3 du client Bridge, les pools Bridge autorisent les programmations d’actualisation pour les sources de données basées sur des fichiers.
- **Garder les données à jour sur plusieurs réseaux privés.**
- **Connexions virtuelles.** (Requiert Data Management) Bridge est requis pour actualiser les données dans les connexions virtuelles qui se connectent aux données du réseau privé. Pour plus d’informations sur les connexions virtuelles, consultez [À propos des connexions virtuelles et des politiques des données](https://help.tableau.com/current/online/fr-fr/dm_vconn_overview.htm).

### Avant de configurer le pool

Avant de configurer le pool de clients pour votre site, vérifiez les éléments suivants :

- Les clients doivent être installés et en cours d’exécution. Pour plus d’informations sur les logiciels et le matériel, consultez [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm#system).
- Les clients sont configurés pour s’exécuter en tant que service. Pour plus d’informations, consultez [Mode Application versus mode Service](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#mode).
- L’utilisateur authentifié sur un client est un administrateur de site Tableau Cloud. Pour plus d’informations sur le déploiement de Bridge, voir [Planifier votre déploiement Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm).
- Pour garder à jour les connexions virtuelles, assurez-vous que tous les clients du pool exécutent Bridge 2021.4 (ou version ultérieure).
- Pour équilibrer la charge des sources de données basées sur des fichiers, assurez-vous que :
    - Tous les clients du pool exécutent Bridge 2021.4.3 (ou version ultérieure).
    - Les références aux données de fichier doivent utiliser le chemin UNC complet qui inclut le nom du serveur ou le nom d’hôte. Pour plus d’informations, consultez [À propos du client Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm).
    - Les sources de données basées sur des fichiers sont des extraits uniquement.

#### Remarque sur les rôles utilisateur

Seuls les administrateurs de site, ou les utilisateurs dotés du rôle Administrateur de site ou Administrateur de site - Creator peuvent configurer et gérer les clients mis en pool. Quel que soit le type d’utilisateur authentifié sur le client, seuls les administrateurs de site peuvent ajouter de nouveaux pools, ajouter des clients à un pool, en supprimer et surveiller les clients d’un pool.

#### Remarque sur les tâches d’actualisation

La page Travaux peut afficher les travaux d’actualisation Bridge achevés, en cours, en attente, annulés et suspendus qui utilisent les programmations d’actualisation Bridge. Cela inclut les actualisations des sources de données basées sur des fichiers et non basées sur des fichiers. Pour plus d’informations, consultez [À propos des travaux d’actualisation Bridge](https://help.tableau.com/current/online/fr-fr/server_backgrounder_job_management.htm#bridge). Pour plus d’informations sur les différentes manières de surveiller l’activité de Bridge, consultez [Surveiller les tâches d’actualisation des données](https://help.tableau.com/current/online/fr-fr/to_bridge_manage.htm#monitor).

### Étape 1 : Vérifier que les clients peuvent se connecter au site

Pour que Bridge fonctionne avec votre site, vous devez autoriser les clients à s’authentifier sur le site.

1. Connectez-vous à Tableau Cloud à l’aide des informations d’identification de votre administrateur de site et accédez à la page Paramètres.
2. Cliquez sur l’onglet **Authentification** et vérifiez que la case à cocher **Autoriser les clients à se connecter automatiquement à ce site Tableau Cloud** est cochée sous le titre Clients connectés. Pour plus d’informations sur cette case à cocher, consultez [Accéder à des sites depuis des clients connectés](https://help.tableau.com/current/online/fr-fr/to_connected_clients.htm).
    
    **Remarque :** si elle est sélectionnée, l’option Clients connectés doit être activée pour prendre en charge l’authentification multifacteur avec l’authentification Tableau. Si les clients connectés sont désactivés pour votre site, Bridge ne peut prendre en charge que l’authentification par nom d’utilisateur et mot de passe Tableau.

### Étape 2 : Configurer un pool

Les pools, qui requièrent les clients Bridge 2021.4 (ou ultérieur), aident à acheminer les requêtes en direct et à extraire les tâches d’actualisation vers le réseau privé approprié. Utilisez des pools pour accéder aux données réparties sur plusieurs réseaux privés, activez l’actualisation des extraits pour les sources de données basées sur des fichiers et pour prendre en charge les tâches d’actualisation des données pour les connexions virtuelles.

1. Sur l’onglet Bridge, sous Mise en pool, cliquez sur le bouton Ajouter un nouveau pool.
2. Dans la boîte de dialogue, entrez un nouveau nom de pool dans la zone de texte Pool puis cliquez sur Enregistrer.

Une fois que vous avez configuré au moins un pool, dans le cadre du processus de publication, Tableau Cloud associe automatiquement certaines sources de données ou connexions virtuelles à Bridge et aux pools de clients.

### Étape 3 : Configurer les règles de routage pour vos pools

Les règles de routage indiquent à Tableau Cloud quel pool doit traiter les requêtes en direct et les actualisations d’extrait pour un domaine de réseau privé (ou une adresse IP) et, le cas échéant, un ou plusieurs projets. Gérez ces règles sur Tableau Cloud dans **Paramètres > Règles de routage** du site. Pour connaître les étapes de configuration détaillées, consultez [Gestion des règles de routage](https://help.tableau.com/current/online/fr-fr/routing_rules.htm).

Le nombre total de pools et de règles de routage combinés de votre organisation ne peut pas dépasser 100.

#### Base de routage

Les décisions de routage sont prises strictement sur la base du nom d’hôte ou de l’adresse IP et, lors de l’utilisation des Règles de routage, du projet contenant la source de données ou la connexion virtuelle. Les chaînes de connexion et les paramètres de connexion individuels ne sont ni évalués ni utilisés pour le routage.

#### Types de règles

- **Autoriser** : mappe le trafic de réseau privé correspondant vers un pool nommé désigné.
- **Bloquer** : bloque la connectivité Bridge au domaine spécifié sur l’ensemble du site. Aucun pool n’est attribué aux règles de blocage et celles-ci s’appliquent à l’ensemble du site (vous ne pouvez pas bloquer un domaine uniquement pour des projets spécifiques).

#### Domaines partagés entre les pools

Sans définition de la portée du projet, un domaine n’est mappé qu’à un seul pool. Avec les règles de routage, plusieurs pools peuvent partager le même domaine tant que chaque règle associe le domaine à un ensemble unique de projets.

Exemple : routage du même domaine vers des pools différents

Lorsque plusieurs projets doivent accéder au même hôte sous-jacent à l’aide de ressources client dédiées :

- Règle 1 : Hôte `database.myco.lan` + Projet A → routage vers le pool A
- Règle 2 : hôte `database.myco.lan` + projet B → routage vers le pool B

Chaque règle associe le domaine hôte à un projet distinct. Par conséquent, les deux pools peuvent partager le domaine sans conflit.

#### Gestion des spécifications de domaine et d’adresse IP

Lors de la configuration des règles de routage, spécifiez les noms de serveur ou les adresses IP utilisés dans la connexion de source de données ou la connexion virtuelle :

- **Nom de domaine exact** : peut être un FQDN ou un PQDN (par exemple, mssql.myco.lan, fitness-challenge). Les numéros de port ne sont pas autorisés.
- **Caractères génériques** : utilisez un caractère générique de début suivi directement d’un point pour couvrir les sous-domaines (par exemple, \*.myco.lan).
- **Adresse IPv4 exacte** : adresses IPv4 littérales (par exemple, 192.168.0.50). Les adresses IPv6 ne sont pas prises en charge.
- **Plages de sous-réseaux** : utilisez la notation CIDR pour définir des plages d’adresses IP (par exemple, 10.0.0.0/16).

Remarque : n’utilisez pas `*.tableau.com` dans les règles de routage. Le domaine `*.online.tableau.com` est utilisé pour le filtrage proxy des connexions sortantes.

#### Syntaxe et recommandations relatives aux règles de routage

Utilisez les règles suivantes lorsque vous spécifiez les domaines et les projets pour acheminer ou restreindre le trafic Bridge :

- Le nombre total combiné de pools et de règles de routage ne peut pas dépasser 100.
- Chaque combinaison de domaine et de projet doit être unique ; les combinaisons en double ne peuvent pas être enregistrées.
- Le domaine ou l’adresse IP spécifié(e) doit être accessible à tous les clients Bridge du pool attribué.
- Le routage basé sur le projet évalue le projet contenant la source de données publiée ou la connexion virtuelle, et non le classeur ou le flux qui l’utilise. Le contenu créé sur le Web est mis en correspondance uniquement par domaine.
- Assurez-vous qu’il existe au moins un pool nommé avant de créer une règle Autoriser. Le pool par défaut reste disponible à des fins de rétrocompatibilité, mais il est recommandé d’utiliser des pools nommés.
- Un caractère générique de début (\*) facultatif inclut tous les sous-domaines et doit être directement suivi d’un point (`*.myco.com`).
- N’incluez pas les numéros de port. Les noms de domaine exacts peuvent être un FQDN ou un PQDN.
- Les entrées de domaine prennent en charge les caractères alphanumériques (`A–Z, a–z, 0–9`) et symboles courants (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Remarque :** n’utilisez pas `*.tableau.com` dans les règles de routage. Le domaine `*.online.tableau.com` est utilisé pour le filtrage proxy des connexions sortantes.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Scénario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Description</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Exemple</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nom de domaine exact</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Peut être un FQDN ou un PQDN. Les numéros de port ne sont pas autorisés.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plage de noms de domaine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisez un caractère générique de début (*) facultatif pour inclure tous les sous-domaines. Le * doit être suivi directement d’un point.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Adresse IPv4 exacte</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisez une expression littérale IPv4 (les abréviations ne sont pas autorisées). Les adresses IPv6 ne sont pas prises en charge.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plage d’adresses IPv4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisez la notation de masque de sous-réseau CIDR pour inclure une plage d’adresses IPv4.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Règle de blocage</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Refus à l’échelle du site. Bloque la connectivité de Bridge aux hôtes correspondants sur l’ensemble du site, quel que soit le pool. N’accepte pas une affectation de pool.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (Bloqué)</td></tr></tbody></table>

#### Exemples de règles de routage

**Exemple 1 : Données de base de données**

Supposons que vous attendiez de Bridge qu’il :

- Effectue des tâches d’actualisation des données pour les données situées dans `data.lan` et `sqlserver.myco.lan.`
- Empêche les tâches d’actualisation des données pour les données qui se trouvent sur `oracle.myco.lan`.

Pour permettre à Bridge de prendre en charge ce scénario, configurez les règles suivantes dans **Paramètres > Règles de routage** du site :

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Domaine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Type de règle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Projet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Résultat</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autoriser</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pool&nbsp;A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Actualise les données dans <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autoriser</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Pool&nbsp;B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Actualise les données dans<code> sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bloquer</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Aucun - À l’échelle du site)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Toutes installations</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Bloque les tâches d’actualisation des données à l’échelle du site pour <code>*.myco.lan</code> (y compris<code> oracle.myco.lan</code>), tandis que <code>sqlserver.myco.lan</code> reste débloqué via sa règle explicite Autoriser.</td></tr></tbody></table>

**Exemple 2 : Données de fichier**

Supposons que vous ayez des données de fichier (`\\fileserv.myco.lan\Shared\employees.csv`). Pour activer l’accès Bridge à ce partage de fichiers, créez une règle d’autorisation attribuée à votre pool cible à l’aide de l’un des modèles de domaine suivants :

- Option 1 : `*.lan`
- Option 2 : `*.myco.lan`
- Option 3 : `fileserv.myco.lan`

Remarque : l’ordinateur hôte doit autoriser l’accès réseau au dossier partagé, les références doivent utiliser le chemin d’accès UNC complet et les sources de données basées sur des fichiers prennent uniquement en charge les actualisations d’extraits.

### Étape 4 : Ajouter des clients à un pool

Suivez la procédure ci-dessous pour affecter des clients qui ne sont pas déjà affectés à un pool.

**Remarque :** pour prendre en charge les tâches d’actualisation des données pour toutes les données, assurez-vous que les clients du pool exécutent Bridge 2021.4 (ou version ultérieure).

1. Sur l’onglet Bridge de la tabe **Clients non affectés**, accédez au client que vous souhaitez affecter à un pool et cliquez sur Affecter.
2. Dans le menu déroulant Pool, sélectionnez le pool que vous souhaitez associer au client.
3. Répétez l’Étape 2 pour chaque client non affecté que vous souhaitez inclure dans un pool.

## Résolution des problèmes de mise en pool

**Les travaux d’actualisation Bridge échouent avec l’une des erreurs énumérées ci-dessous.**

Vous pouvez consulter les erreurs suivantes dans la page Travaux et la vue administrative Tâches d’arrière-plan hors extraits.

- « errorID=NO\_POOLED\_AGENTS\_ASSIGNED »
    
    Ce problème est spécifique aux pools par défaut et peut se produire pour l’une des deux raisons suivantes : 
    
    - Lorsque l’adresse du serveur ou l’adresse IP d’une source de données ne correspond pas à une règle de routage active. Cela entraîne l’acheminement de tâches d’actualisation au pool par défaut où il n’y a pas nécessairement de clients affectés. Assurez-vous qu’il existe une règle de routage « Autoriser » pour le domaine et le projet de la source de données, et que la règle pointe vers un pool actif.
    - Lorsqu’il n’y a pas de clients dans le pool par défaut. Pour résoudre ce problème, ajoutez au moins un client Bridge 2020.2 (ou ultérieur) au pool par défaut. Pour plus d’informations, consultez [Étape 4 : Ajouter des clients à un pool](#step4).
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    Ce problème peut se produire si le pool nommé ne contient pas de clients. Pour résoudre ce problème, ajoutez au moins un client Bridge 2021.4 (ou ultérieur) au pool nommé. Pour plus d’informations, consultez [Étape 4 : Ajouter des clients à un pool](#step4).
- « errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH »
    
    Ce problème peut se produire lorsqu’un travail d’actualisation tente de s’exécuter sans au moins un client Bridge 2020.2 (ou ultérieur) dans le pool. Pour résoudre ce problème, ajoutez au moins un client Bridge 2020.2 (ou ultérieur) au pool. Pour plus d’informations, consultez [Étape 3 : Configurer les règles de routage pour vos pools](#step3).
- « errorID=NO\_POOLED\_AGENTS\_CONNECTED »
    
    Ce problème peut se produire lorsqu’aucun des clients du pool n’est disponible pour exécuter des tâches d’actualisation des données. Pour plus d’informations, consultez la section [Configurer les pools](#status) ci-dessus.
- « errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY » ou « errorMessage: Maximum concurrency reached » dans le client
    
    Ces problèmes peuvent se produire si le nombre de travaux d’actualisation en cours d’exécution à un moment donné excède la capacité de votre pool de clients. Vous pouvez résoudre ce problème comme suit : 
    
    - Ajoutez des clients supplémentaires au pool. Pour plus d’informations, consultez [Étape 4 : Ajouter des clients à un pool](#step4).
    - Augmentez la taille du paramètre **connectionPool** sur chaque client. Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_change_computer_site.htm#poolcapacity).
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    Depuis Tableau 2021.4, ce problème peut se produire lorsque les clients du pool doivent être mis à niveau vers Bridge 2021.4 (ou une version ultérieure) afin d’exécuter des tâches d’actualisation des données. Pour plus d’informations sur la mise à niveau des clients, consultez [Installer Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm#upgrade-bridge).
- **Règles de routage en double ou erreurs de projet sans correspondance**
    
    Si les requêtes ne parviennent pas à être acheminées ou génèrent une erreur :
    
    - **Règles en double** : vérifiez qu’il n’existe pas de règles en double combinant exactement le même domaine et le même projet.
    - **Correspondance de projet** : vérifiez que la source de données ou la connexion virtuelle se trouve dans le projet spécifié par la règle. Si le contenu est déplacé vers un autre projet, mettez à jour la règle en conséquence.
    
    Pour obtenir d’autres conseils de dépannage, consultez [Gestion des règles de routage](https://help.tableau.com/current/online/fr-fr/routing_rules.htm).

**Les clients de Bridge sont déconnectés**

Ce problème peut se produire si vous déployez un grand nombre de clients sous le même compte de services Microsoft. Lorsqu’il y a plus de 10 clients en cours d’exécution sous un seul compte de services Windows, les mesures de sécurité du compte peuvent entraîner la déconnexion des clients. Pour plus d’informations, voir [Compte de services Windows](https://help.tableau.com/current/online/fr-fr/to_bridge_scale.htm#windows).

**Autres problèmes potentiels de mise en pool**

Lorsque vous essayez de diagnostiquer des problèmes liés à la mise en pool, envisagez de consulter les fichiers journaux suivants pour un client sur la machine client Bridge : _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jprotocolserver\_<process\_id>_. Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_change_computer_site.htm#log-config).

**L’ajout d’un nouveau pool entraîne une erreur, une erreur système interne s’est produite**

Se produit si le nombre total combiné de pools et de règles de routage dépasse la limite de 100.