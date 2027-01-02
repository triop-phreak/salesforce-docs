---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c95f7109d7ac7a14f6ef53b16f77fb7c3bd4456016a20a8ecb1385bfa4c0f90
title: Connecter Tableau Server à Salesforce Data Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/config_oauth_sfdc_cdp.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/config_oauth_sfdc_cdp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6e7079730d606468a473c2f01f0f55572c890f1e175fa644d3204cc1d0551c8
description: Connect Tableau Server to Salesforce Data Cloud (Data 360) using OAuth and the JDBC driver.
products:
  - Data Cloud
---
[Passer au contenu principal](#main-content)

# Connecter Tableau Server à Salesforce Data Cloud

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Le connecteur Salesforce Data Cloud a été publié dans la version 2023.2 de Tableau Desktop et Tableau Prep, en juin 2023 pour Tableau Cloud et dans la version 2023.3 de Tableau Server. Ce connecteur connecte de manière transparente Tableau à Data Cloud et est disponible pour Tableau Desktop, Tableau Cloud, Tableau Server et Tableau Prep. Par rapport à l’ancien connecteur CDP, il est plus facile de se connecter au connecteur Salesforce Data Cloud, il affiche les étiquettes d’objet au lieu des noms d’API et il est optimisé par des requêtes accélérées.

**Remarque :** Data Cloud s’appelait auparavant Customer Data Platform (CDP). Le connecteur CDP est obsolète dans Tableau Server 2023.3, est devenu indisponible dans Tableau Server 2024.2 et est entièrement supprimé à compter de Tableau Server 2025.1. Les ressources existantes qui utilisent le connecteur CDP doivent être recréées à l’aide du connecteur Salesforce Data Cloud.

Si vous utilisez Tableau Desktop 2023.1 ou une version antérieure, consultez [Tableau Server (2023.1 et versions antérieure)](#Tableau).

## Tableau Server (version 2023.3 et versions ultérieures)

### Étape 1 : Activer l’intégration d’applications dans Salesforce

Pour activer l’intégration de Tableau avec Salesforce, vous devez d’abord activer l’intégration d’applications dans Salesforce. Nous vous recommandons vivement d’utiliser des applications clientes externes. Le cas échéant, vous pouvez utiliser les applications connectées à Salesforce.

#### Créer une application cliente externe (recommandé)

Depuis la version du Printemps 26 de Salesforce, les applications clientes externes constituent la nouvelle génération d’applications connectées et sont recommandées pour activer l’intégration de Tableau avec Salesforce.

1. Connectez-vous à votre compte développeur Salesforce.com, cliquez sur votre nom d’utilisateur dans le coin supérieur droit, puis sélectionnez Configurer.
2. Dans la volet de navigation de gauche, sous Applications, sélectionnez Gestionnaire d’applications.
3. Dans le Gestionnaire d’application Lightning Experience, cliquez sur Nouvelle application cliente externe.
4. Dans le Gestionnaire des applications clientes externes, configurez la clé client requise, le secret client et l’URL de rappel nécessaires à l’Étape 2.
5. Cliquez sur Créer.
6. Après avoir créé l’application, sélectionnez l’onglet Paramètres.
7. Vérifiez la Clé consommateur et le Secret dans les paramètres OAuth.

Une fois que vous avez terminé, passez à l’**Étape 2 : Configurer Tableau Server pour Salesforce.com OAuth**.

Pour plus d’informations sur la création d’une application cliente externe, consultez [Création d’une application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) dans l’aide de Salesforce.

#### Créer une application connectée à Salesforce (obsolète)

> [!WARNING]
> 
> **Important :** À compter de la version Printemps 2026 de Salesforce, la création d’applications connectées est restreinte. Vous pouvez continuer à utiliser les applications connectées existantes pendant et après la version Printemps 2026, mais il est vivement recommandé d’utiliser des applications clientes externes. Pour plus d’informations, consultez les sections suivantes de l’aide de Salesforce : [De nouvelles applications connectées ne peuvent plus être créées dans la version Printemps 26](https://help.salesforce.com/s/articleView?id=005228017&type=1), [Création d’une application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) et [Migration d’application connectée vers application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5).

Le connecteur Salesforce Data Cloud nécessite la création d’une application connectée dans Salesforce.

Le connecteur Salesforce Data Cloud et le connecteur Salesforce partagent la même application connectée. De ce fait, si vous utilisez déjà le connecteur Salesforce, il vous suffit d’ajouter à votre application connectée existante les trois portées Customer Data Platform répertoriées à l’étape 7.

Pour les étapes générales, consultez [Configuration des paramètres d’application connectée de base](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5) dans l’aide de Salesforce. Sinon, procédez comme décrit ci-dessous.

1. Connectez-vous à votre compte développeur Salesforce.com, cliquez sur votre nom d’utilisateur dans le coin supérieur droit, puis sélectionnez Configuration.
2. Dans le volet de navigation de gauche, sous Applications, recherchez « Application cliente externe », puis sélectionnez Paramètres d’application cliente externe.
3. Cliquez sur Nouvelle application connectée.
4. Dans Basic Information (Informations de base), donnez un nom à l’application, appuyez sur la touche Tabulation du champ API pour qu’il s’auto-remplisse au format correct, et entrez un e-mail de contact pour l’application.
5. Dans la section API \[Activer les paramètres OAuth\] sélectionnez Enable OAuth Settings (Activer les paramètres OAuth).
6. Dans les nouveaux paramètres OAuth qui s’affichent, dans Callback URL (URL de rappel), entrez le nom de domaine qualifié complet de votre serveur en utilisant le protocole `https` et ajoutez le texte suivant à l’URL : `auth/add_oauth_token`.  
    Par exemple :  
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Déplacez les éléments suivants de Available OAuth Scopes (Portées OAuth disponibles) vers Selected OAuth Scopes (Portées OAuth sélectionnées) :
    - Accéder au service d’URL d’identité (identifiant, profil, e-mail, adresse, téléphone)
    - Gérer les données des utilisateurs via des API (api)
    - Émettre des requêtes à tout moment (refresh\_token, accès hors ligne)
    - Effectuer des requêtes SQL ANSI sur les données de Customer Data Platform (cdp\_query\_api)
    - Gérer les données de profil Customer Data Platform (cdp\_profile\_api)
    - Gérer les données de l’API Ingestion de Customer Data Platform (cdp\_ingest\_api)
8. Cliquez sur Enregistrer.

Une fois que vous avez enregistré l’application, Salesforce remplit la section API avec les ID suivants que vous utiliserez pour configurer Tableau Server :

- Clé client
- Code secret client
- URL de rappel

### Étape 2 : Configurer Tableau Server pour Salesforce.com OAuth

Une fois que votre application connectée est créée dans Salesforce et que vous avez la clé client, le secret client et l’URL de rappel, vous pouvez configurer Tableau Server pour les connexions et les sorties de données Salesforce et Einstein Discovery.

1. Sur l’ordinateur Tableau Server, à l’invite de commande, exécutez les commandes suivantes :  
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`  
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`  
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Facultatif) Pour modifier le serveur de connexion par défaut, entrez la commande suivante :  
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Entrez la commande suivante pour appliquer les modifications :  
    `tsm pending-changes apply`  
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande pending-changes apply affichera une invite pour vous informer d’un redémarrage imminent. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez tsm pending-changes apply.

## Configurer OAuth personnalisé pour un site

Pour les instructions de configuration, consultez la rubrique [Connexions OAuth](https://help.tableau.com/current/server-linux/fr-fr/protected_auth.htm#configure-custom-oauth-for-a-site).

## Tableau Server (2023.1 et versions antérieure)

> [!WARNING]
> 
> **Important :** Customer Data Platform est devenu obsolète en octobre 2023, a cessé d’être disponible dans Tableau Desktop 2024.2 et a été entièrement supprimé à compter de Tableau Desktop 2025.1. Si vous utilisez des ressources qui font appel au connecteur CDP, Tableau vous recommande vivement de procéder à une mise à niveau et d’utiliser le connecteur Salesforce Data Cloud à la place.

Cette section décrit comment se connecter à Salesforce Customer Data Platform depuis Tableau Server via l’authentification OAuth.

Vous devez suivre les étapes décrites dans cette section pour pouvoir utiliser les données Salesforce Customer Data Platform dans Tableau Server.

### Étape 1 : Configurer le connecteur

1. Téléchargez le connecteur Salesforce Customer Data Platform le plus récent (fichier Salesforce\_CDP.taco) depuis le site [Connecteurs Tableau Exchange](https://extensiongallery.tableau.com/products/270).
2. Déplacez le fichier .taco vers le dossier du connecteur Tableau :

- Windows : `C:\Users[Windows User]\Documents\My Tableau Repository\Connectors`
- Linux : `/opt/tableau/connectors` OU `/var/opt/tableau_server/data/tabsvc/vizqlserver/Connectors/`

1. Redémarrez Tableau Server.

### Étape 2 : Installation du pilote Customer Data Platform JDBC

**Remarque :** Tableau version 2023.1 pour Server est uniquement compatible avec la version 18 et supérieure du pilote JDBC.

1. Téléchargez le pilote JDBC le plus récent (fichier Salesforce-CDP-jdbc-\[version\].jar) depuis le site Salesforce CDP GitHub : [https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)
2. Déplacez le fichier téléchargé Salesforce-CDP-jdbc-\[ version \].jar vers l’emplacement suivant :

- Windows : `C:\Program Files\Tableau\Drivers`
- Linux : `/opt/tableau/tableau_driver/jdbc`

### Étape 3 : Créer une application connectée à Salesforce

> [!WARNING]
> 
> **Important :** À compter de la version Printemps 2026 de Salesforce, la création d’applications connectées est restreinte. Vous pouvez continuer à utiliser les applications connectées existantes pendant et après la version Printemps 2026, mais il est vivement recommandé d’utiliser des applications clientes externes. Pour plus d’informations, consultez les sections suivantes de l’aide de Salesforce : [De nouvelles applications connectées ne peuvent plus être créées dans la version Printemps 26](https://help.salesforce.com/s/articleView?id=005228017&type=1), [Création d’une application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) et [Migration d’application connectée vers application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5).

Après avoir créé les portées d’API, créez une application connectée. Pour les étapes générales, consultez [Configuration des paramètres d’application connectée de base](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5) dans l’aide de Salesforce. Sinon, suivez les étapes décrites ci-dessous pour enregistrer votre délégation OAuth auprès de Tableau Server.

1. Connectez-vous à votre compte Salesforce Customer Data Platform en tant qu’administrateur, cliquez sur votre nom d’utilisateur dans le coin supérieur droit, puis sélectionnez Configuration.
2. Dans le volet de navigation de gauche, sous Applications, recherchez « Application cliente externe », puis sélectionnez Paramètres d’application cliente externe.
3. Cliquez sur Nouvelle application connectée.
4. Dans Basic Information (Informations de base), donnez un nom à l’application, par exemple Exemple.com. Appuyez sur la touche Tabulation du champ API pour qu’il s’auto-remplisse au format correct, et entrez une adresse e-mail de contact pour l’application.
5. Dans la section API \[Enable OAuth Settings\] (API \[Activer les paramètres OAuth\]), sélectionnez Enable OAuth Settings (Activer les paramètres OAuth), puis procédez comme suit :
    
    1. Dans les nouveaux paramètres OAuth qui s’affichent, dans Callback URL (URL de rappel), entrez le nom de domaine qualifié complet de votre Tableau Server, en utilisant le protocole `https` et ajoutez le texte suivant à l’URL : `/auth/add_oauth_token`.
        
        Par exemple : `https://example.com/auth/add_oauth_token`
    2. Déplacez les éléments suivants de Available OAuth Scopes (Portées OAuth disponibles) vers Selected OAuth Scopes (Portées OAuth sélectionnées) :
        
        - Gérer les données des utilisateurs via des API (api)
        - Exécuter des demandes en votre nom à n’importe quel moment (refresh\_token, offline\_access)
        - Gérer les données de profil Customer Data Cloud (cdp\_profile\_api)
        - Effectuer des requêtes SQL ANSI sur les données de Customer Data Platform (cdp\_query\_api)
6. Une fois que vous avez terminé, cliquez sur Enregistrer.
7. Accédez à votre liste App Manager, accédez à votre application connectée, cliquez sur la flèche déroulante, puis sélectionnez Ma,age (Gérer).

Une fois que vous avez enregistré l’application, la section API (Enable OAuth Settings) (API (Activer les paramètres API)) se remplit automatiquement avec les ID suivants que vous utiliserez pour configurer Tableau Server :

- Clé client
- Code secret client
- URL de rappel
    
    **Remarque :** enregistrez votre clé client, votre clé secrète et votre URL de rappel pour les utiliser ultérieurement.

## Utiliser OAuth avec Customer Data Platform

Envisagez de configurer un client OAuth personnalisé pour 1) remplacer un client OAuth s’il est configuré pour le serveur ou 2) activer la prise en charge de la connexion sécurisée aux données qui nécessitent des clients OAuth uniques.

Une fois que l’application connectée est créée dans Salesforce et que vous avez la clé consommateur, le secret consommateur et l’URL de rappel, vous pouvez configurer Tableau Server pour les connexions OAuth à Customer Data Platform. Pour commencer, rassemblez les informations suivantes.

- **Clé consommateur :** la clé consommateur, également appelée ID client dans Tableau, est générée à partir de la procédure à la fin de l’étape 4. Utilisez cette valeur pour `[your_consumer_key]` dans la commande tsm suivante.
- **Secret consommateur :** le secret consommateur, également appelé secret client dans Tableau, est généré à partir de la procédure à la fin de l’étape 4. Utilisez cette valeur pour `[your_consumer_secret]` dans la commande tsm suivante.
- **URL de rappel :** l’URL de rappel, également appelée URL de redirection dans Tableau, est votre URL Tableau Server `https://example.com` avec "`/auth/add_oauth_token`" en annexe. Utilisez cette valeur pour `[your_callback_url]` dans la commande tsm suivante.
- **ID de configuration :** il s’agit de la valeur du paramètre `oauth.config.id` de la commande tsm suivante : `customer_360_audience`

##### Utiliser les commandes TSM pour la configuration OAuth

Exécutez les commandes tsm suivantes pour configurer OAuth.

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"customer_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}]" --force-keys`

`tsm pending-changes apply`

##### Configuration de plusieurs connecteurs

Si vous avez plusieurs connecteurs à configurer, vous devez tous les inclure dans une seule commande. Par exemple : 

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"custom_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}, {\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### Étape 1 : Enregistrer l’ID client et le secret client OAuth

Suivez la procédure décrite ci-dessous pour enregistrer le client OAuth personnalisé sur votre site.

1. Connectez-vous à Tableau Server à l’aide de vos informations d’identification d’administrateur de site et accédez à la page **Paramètres**.
2. Sous **Registre des clients Oauth**, sélectionnez le bouton **Ajouter un client OAuth**.
3. Dans **Type de connexion**, sélectionnez Customer Data Platform.
4. Pour le fournisseur OAuth, sélectionnez **IdP personnalisé**.
5. Saisissez l’**ID client**.
6. Saisissez le **secret client**.
7. Saisissez l’**URL de redirection**.
8. Dans Choisir le fichier de configuration OAuth, sélectionnez le bouton **Choisir un fichier** pour télécharger le fichier de configuration.
9. Sélectionnez le bouton **Ajouter un client OAuth** pour terminer le processus d’enregistrement.
10. Sélectionnez le bouton Enregistrer en bas ou en haut de la page Paramètres pour enregistrer les modifications.

### Étape 2 : Valider et mettre à jour les informations d’identification enregistrées

Pour garantir un accès ininterrompu aux données, vous (et les utilisateurs de votre site) devez supprimer toutes les informations d’identification enregistrées précédemment et les ajouter à nouveau.

1. Accédez à votre page Paramètres de Mon compte.
2. Sous **Informations d’identification enregistrées pour les sources de données**, sélectionnez **Supprimer** à côté des informations d’identification enregistrées existantes.
3. À côté du même connecteur, sélectionnez **Ajouter**.
4. Suivez les invites pour vous connecter au connecteur Customer Data Platform.
5. Sélectionnez **Enregistrer**.

### Étape 3 : Informer les utilisateurs de mettre à jour leurs informations d’identification enregistrées

Assurez-vous de demander aux utilisateurs de votre site de mettre à jour leurs informations d’identification enregistrées pour le connecteur Customer Data Platform. Les utilisateurs du site peuvent utiliser la procédure décrite dans Gérer les informations d’identification enregistrées pour les connexions de données pour mettre à jour leurs informations d’identification enregistrées.

##### Voir également

- Aide de Salesforce : [Configurer Tableau dans Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5)
- Aide de Salesforce : [Activer Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5)
- Aide de Salesforce : [Utilisation des données de Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5)