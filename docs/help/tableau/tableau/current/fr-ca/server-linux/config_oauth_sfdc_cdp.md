---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32fb27194e4e51cceb0eb1453eb4808e768c8e82d456b17dcef45fbf647b7151
title: Connecter Tableau Server à Salesforce Data Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/config_oauth_sfdc_cdp.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/config_oauth_sfdc_cdp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e57a52664e61033b264bbc0c859f21ffe46c7af8987be9c3b17f142422139fc
description: Connect Tableau Server to Salesforce Data Cloud (Data 360) using OAuth and the JDBC driver.
products:
  - Data Cloud
---
[Passer au contenu principal](#main-content)

# Connecter Tableau Server à Salesforce Data Cloud

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Le connecteur Salesforce Data Cloud a été lancé pour Tableau Desktop et Tableau Prep en 2023.2, pour Tableau Cloud en juin 2023 et pour Tableau Server en 2023.3. Ce connecteur connecte de manière transparente Tableau à Data Cloud. Il est également disponible pour Tableau Desktop, Tableau Cloud, Tableau Server et Tableau Prep. Par rapport à l’ancien connecteur CDP, le connecteur Salesforce Data Cloud affiche les étiquettes des objets au lieu des noms d’API, est alimenté par des requêtes accélérées et il est plus facile de s’y connecter.

**Remarque :** Data Cloud était auparavant appelé Customer Data Platform (CDP). Le connecteur CDP est devenu obsolète dans Tableau Server 2023.3. Il a été rendu indisponible dans Tableau Server 2024.2 et a été entièrement supprimé de Tableau Server 2025.1 et versions ultérieures. Les ressources existantes qui utilisent le connecteur CDP doivent être recréés à l’aide du connecteur Salesforce Data Cloud.

Si vous utilisez Tableau Server 2023.1 ou une version antérieure, consultez [Tableau Server (version 2023.1 et antérieure)](#Tableau).

## Tableau Server (version 2023.3 et versions ultérieures)

### Étape 1 : Activer l’intégration d’applications dans Salesforce

Pour activer l’intégration de Tableau avec Salesforce, vous devez d’abord configurer l’intégration d’applications dans Salesforce. Nous vous recommandons vivement d’utiliser des applications clientes externes. Le cas échéant, vous pouvez utiliser les applications connectées à Salesforce.

#### Créer une application client externe (recommandé)

Depuis le printemps 2026, Salesforce, les applications clientes externes constituent la nouvelle génération d’applications connectées et sont recommandées pour activer l’intégration de Tableau avec Salesforce.

1. Connectez-vous à votre compte de développeur Salesforce.com, cliquez sur votre nom d’utilisateur dans le coin supérieur droit de la page, puis sélectionnez Configuration.
2. Dans le volet de navigation de gauche, sous Applications, sélectionnez Gestionnaire d’applications.
3. Dans le Gestionnaire d’applications Lightning Experience, cliquez sur Nouvelle application cliente externe.
4. Dans Gestionnaire des applications clientes externes, configurez la clé client, le secret client et l’URL de rappel nécessaires à l’étape 2.
5. Cliquez sur Créer.
6. Après avoir créé l’application, sélectionnez l’onglet Paramètres.
7. Vérifiez la Clé consommateur et le Secret dans les paramètres OAuth.

Une fois terminé, passez à l’**Étape 2 : Configurer Tableau Server pour Salesforce.com OAuth**.

Pour plus d’informations sur la création d’une application client externe, consultez [Créer une application client externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) dans l’aide de Salesforce.

#### Créer une application connectée à Salesforce (obsolète)

> [!WARNING]
> 
> **Important :** La version Printemps 26 de Salesforce introduit des limites concernant la création d’applications connectées. Vous pouvez continuer à utiliser les applications connectées existantes pendant et après le printemps 26, mais il est vivement conseillé d’utiliser des applications client externes. Pour plus d’informations, consultez les sections suivantes de l’aide de Salesforce : [Impossible de créer de nouvelles applications connectées à partir de la version Printemps 2026](https://help.salesforce.com/s/articleView?id=005228017&type=1) (en anglais), [Création d’une application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) et [Migration d’application connectée vers application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5).

Le connecteur Salesforce Data Cloud nécessite la création d’une application connectée dans Salesforce.

Le connecteur Salesforce Date Cloud et le connecteur Salesforce peuvent utiliser la même application connectée. Par conséquent, si vous utilisez déjà le connecteur Salesforce, il vous suffit d’ajouter les trois portées Customer Data Platform répertoriées à l’étape 7 à votre application connectée existante.

Pour connaître les grandes étapes, consultez [Configurer les paramètres de base des applications connectées](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5) dans l’aide de Salesforce. Vous pouvez aussi suivre les instructions ci-dessous.

1. Connectez-vous à votre compte développeur Salesforce.com, cliquez sur votre nom d’utilisateur situé dans le coin supérieur droit, puis sélectionnez Configuration.
2. Dans le volet de navigation de gauche, sous Applications, recherchez « Applications clientes externes », puis sélectionnez Paramètres de l’application cliente externe.
3. Cliquez sur Nouvelle application connectée.
4. Dans Basic Information (Information de base), donnez un nom à l’application, appuyez sur la touche Tabulation du champ API pour qu’il s’auto-remplisse au format correct, et entrez un courriel de contact pour l’application.
5. Dans la section API \[Activer les paramètres OAuth\] sélectionnez Enable OAuth Settings (Activer les paramètres OAuth).
6. Dans les nouveaux paramètres OAuth qui s’affichent, dans Callback URL (URL de rappel), entrez le nom de domaine qualifié complet de votre serveur, en utilisant le protocole `https` et ajoutez le texte suivant à l’URL : `auth/add_oauth_token`.  
    Par exemple :  
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Déplacez les éléments suivants de Available OAuth Scopes (Portées OAuth disponibles) vers Selected OAuth Scopes (Portées OAuth sélectionnées) :
    - Accéder au service URL d’identité (identifiant, profil, courriel, adresse, téléphone)
    - Gérer les données des utilisateurs par le biais des API (api)
    - Effectuer des requêtes à tout moment (refresh\_token, accès hors ligne)
    - Exécuter des requêtes SQL ANSI sur les données du Customer Data Platform (cdp\_query\_api)
    - Gérer les données de profil de Salesforce Data Cloud (cdp\_profile\_api)
    - Gérer les données de l’API d’ingestion de Salesforce Data Cloud (cdp\_ingest\_api)
8. Cliquez sur Enregistrer.

Une fois l’application enregistrée, Salesforce renseigne la section API avec les ID ci-dessous qui vous serviront à configurer Tableau Server :

- Clé client
- Code secret client
- URL de rappel

### Étape 2 : Configurer Tableau Server pour Salesforce.com OAuth

Une fois que votre application connectée est créée dans Salesforce et que vous avez la clé client, le secret client et l’URL de rappel, vous pouvez configurer Tableau Server pour les connexions de données et les sorties Salesforce et Einstein Discovery.

1. Sur l’ordinateur Tableau Server, à l’invite de commande, exécutez les commandes suivantes :  
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`  
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`  
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Facultatif) Pour modifier le serveur de connexion par défaut, entrez la commande suivante :  
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Entrez la commande suivante pour appliquer les modifications :  
    `tsm pending-changes apply`  
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande d’application de modifications en attente affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même lorsque le serveur est arrêté, mais dans ce cas, sans redémarrage . Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez tsm pending-changes apply.

## Configurer OAuth personnalisé pour un site

Pour les instructions de configuration, consultez la rubrique [Connexions OAuth](https://help.tableau.com/current/server-linux/fr-ca/protected_auth.htm#configure-custom-oauth-for-a-site).

## Tableau Server (version 2023.1 et antérieure)

> [!WARNING]
> 
> **Important :** Le connecteur Customer Data Platform est obsolète depuis octobre 2023. Il n’est plus disponible dans Tableau Server 2024.2 et a été entièrement supprimé de Tableau Server 2025.1 et des versions ultérieures. Si vous utilisez des actifs qui utilisent le connecteur CDP, Tableau recommande fortement de procéder à une mise à niveau et d’utiliser plutôt le connecteur Salesforce Data Cloud.

Cette section décrit comment se connecter depuis Tableau Server à Salesforce Data Cloud via l’authentification OAuth.

Les étapes décrites dans cette section sont requises pour utiliser les données de Salesforce Data Cloud dans Tableau Server.

### Étape 1 : Configurer le connecteur

1. Téléchargez le connecteur Salesforce Customer Data Platform (fichier Salesforce\_CDP.taco) le plus récent à partir du site [Tableau Exchange Connectors](https://extensiongallery.tableau.com/products/270).
2. Déplacez le fichier .taco vers le dossier de connecteurs de Tableau :

- Windows : `C:\Users[Windows User]\Documents\My Tableau Repository\Connectors`
- Linux : `/opt/tableau/connectors` OU `/var/opt/tableau_server/data/tabsvc/vizqlserver/Connectors/`

1. Redémarrez Tableau Server.

### Étape 2 : Installer le pilote JDBC de Customer Data Platform

**Remarque :** Tableau version 2023.1 pour Server est compatible uniquement avec le pilote JDBC version 18 et versions ultérieures.

1. Téléchargez le pilote JDBC (fichier Salesforce-CDP-jdbc-\[version\].jar) le plus récent à partir du site GitHub de téléchargement de Salesforce CDP : [https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)
2. Déplacez le fichier Salesforce-CDP-jdbc-\[version\].jar téléchargé vers l’emplacement suivant :

- Windows : `C:\Program Files\Tableau\Drivers`
- Linux : `/opt/tableau/tableau_driver/jdbc`

### Étape 3 : Créer une application connectée à Salesforce

> [!WARNING]
> 
> **Important :** La version Printemps 26 de Salesforce introduit des limites concernant la création d’applications connectées. Vous pouvez continuer à utiliser les applications connectées existantes pendant et après le printemps 26, mais il est vivement conseillé d’utiliser des applications client externes. Pour plus d’informations, consultez les sections suivantes de l’aide de Salesforce : [Impossible de créer de nouvelles applications connectées à partir de la version Printemps 2026](https://help.salesforce.com/s/articleView?id=005228017&type=1) (en anglais), [Création d’une application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) et [Migration d’application connectée vers application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5).

Après avoir créé les portées d’API, créez une application connectée. Pour connaître les grandes étapes, consultez [Configurer les paramètres de base des applications connectées](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5) dans l’aide de Salesforce. Vous pouvez aussi suivre les instructions ci-dessous pour traiter la délégation Oauth de Tableau Server.

1. Connectez-vous à votre compte Salesforce Customer Data Platform en tant qu’administrateur, cliquez sur votre nom d’utilisateur dans le coin supérieur droit, puis sélectionnez Configurer.
2. Dans le volet de navigation de gauche, sous Applications, recherchez « Applications clientes externes », puis sélectionnez Paramètres de l’application cliente externe.
3. Cliquez sur Nouvelle application connectée.
4. Dans Basic Information (Information de base), donnez un nom à l’application (par exemple Exemple.com). Appuyez sur la touche Tabulation du champ API pour qu’il s’auto-remplisse au format correct, et entrez une adresse de courriel de contact pour l’application.
5. Dans la section API \[Enable OAuth Settings\] (API \[Activer les paramètres OAuth\]), sélectionnez Enable OAuth Settings (Activer les paramètres Oauth), puis procédez comme suit :
    
    1. Dans les nouveaux paramètres OAuth qui s’affichent, dans Callback URL (URL de rappel), entrez le nom de domaine qualifié complet de votre Tableau Server, en utilisant le protocole `https` et ajoutez le texte suivant à l’URL : `/auth/add_oauth_token`.
        
        Par exemple : `https://example.com/auth/add_oauth_token`
    2. Déplacez les éléments suivants de Available OAuth Scopes (Portées OAuth disponibles) vers Selected OAuth Scopes (Portées OAuth sélectionnées) :
        
        - Gérer les données des utilisateurs par le biais des API (api)
        - Exécuter des demandes en votre nom à n’importe quel moment (refresh\_token, offline\_access)
        - Gérer les données de profil de Customer Data Cloud (cdp\_profile\_api)
        - Exécuter des requêtes SQL ANSI sur les données du Customer Data Platform (cdp\_query\_api)
6. Lorsque vous avez terminé, cliquez sur Enregistrer.
7. Accédez à votre liste App Manager, accédez à votre application connectée, cliquez sur la flèche déroulante, puis sélectionnez Manage (Gérer).

Une fois que vous avez enregistré l’application, la section API (Enable OAuth Settings) (API (Activer les paramètres Oauth)) se remplit automatiquement avec les ID suivants que vous utiliserez pour configurer Tableau Server :

- Clé client
- Code secret client
- URL de rappel
    
    **Remarque :** enregistrez votre clé client, votre secret et votre URL de rappel pour les utiliser ultérieurement.

## Utiliser OAuth avec la plateforme de données client

Envisagez de configurer un client OAuth personnalisé pour 1) remplacer un client OAuth s’il est configuré pour le serveur ou 2) activer la prise en charge de la connexion sécurisée aux données qui nécessitent des clients OAuth uniques.

Une fois que l’application connectée est créée dans Salesforce et que vous disposez de la clé client, du code secret client et de l’URL de rappel, vous pouvez configurer Tableau Server pour les connexions OAuth de la Customer Data Platform. Pour commencer, recueillez l’information suivante.

- **Clé client :** la clé client, également appelée ID client dans Tableau, est générée à partir de la procédure décrite à la fin de l’étape 4. Utilisez cette valeur pour `[your_consumer_key]` dans la troisième commande tsm.
- **Code secret consommateur :** le code secret consommateur, également appelé secret client dans Tableau, est généré à partir de la procédure décrite à la fin de l’étape 4. Utilisez cette valeur pour `[your_consumer_secret]` dans la troisième commande tsm.
- **URL de rappel :** l’URL de rappel, également appelée URL de redirection dans Tableau, est votre URL Tableau Server `https://example.com` avec "`/auth/add_oauth_token`" en annexe. Utilisez cette valeur pour `[your_callback_url]` dans la troisième commande tsm.
- **ID de configuration :** il s’agit de la valeur du paramètre `oauth.config.id` utilisé dans la commande tsm suivante : `customer_360_audience`

##### Utiliser les commandes TSM pour la configuration OAuth

Exécutez les commandes tsm suivantes pour configurer OAuth.

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"customer_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}]" --force-keys`

`tsm pending-changes apply`

##### Configuration de plusieurs connecteurs

Si vous avez plusieurs connecteurs à configurer, vous devez tous les inclure dans une seule commande. Par exemple : 

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"custom_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}, {\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### Étape 1 : Enregistrer l’ID client OAuth et le secret client

Suivez la procédure suivante pour enregistrer le client OAuth personnalisé sur votre site.

1. Connectez-vous à Tableau Serveur à l’aide de vos informations d’identification d’administrateur de site et accédez à la page **Paramètres**.
2. Sous **Registre des clients OAuth**, cliquez sur le bouton **Ajouter un client OAuth**.
3. Sous **Type de connexion**, sélectionnez Customer Data Platform.
4. Sous Fournisseur OAuth, sélectionnez **IDP personnalisé**.
5. Saisissez l’**ID client**.
6. Saisissez le **Secret client**.
7. Saisissez l’**URL de redirection**.
8. Sous Choisir le fichier de configuration OAuth, cliquez sur le bouton **Choisir un fichier** pour téléverser le fichier de configuration.
9. Cliquez sur le bouton **Ajouter un client OAuth** pour terminer le processus d’enregistrement.
10. Cliquez sur le bouton Enregistrer en bas ou en haut de la page Paramètres pour enregistrer les modifications.

### Étape 2 : Valider et mettre à jour les identifiants enregistrés

Pour garantir un accès ininterrompu aux données, vous (et les utilisateurs de votre site) devez supprimer toutes les informations d’identification enregistrées précédemment et les ajouter à nouveau.

1. Accédez à votre page Paramètres de mon compte.
2. Sous **Identifiants enregistrés pour les sources de données**, sélectionnez **Supprimer** à côté des identifiants déjà enregistrés.
3. À côté du même connecteur, sélectionnez **Ajouter**.
4. Suivez les invites pour vous connecter au connecteur Customer Data Platform.
5. Sélectionnez **Enregistrer**.

### Étape 3 : Informer les utilisateurs de mettre à jour leurs identifiants enregistrés

Assurez-vous de demander aux utilisateurs de votre site de mettre à jour leurs informations d’identification enregistrées pour le connecteur Customer Data Platform. Les utilisateurs du site peuvent utiliser la procédure décrite dans Gérer les identifiants enregistrés pour les connexions de données pour mettre à jour leurs identifiants enregistrés.

##### Voir également

- Aide de Salesforce : [Configurer Tableau dans Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=fr_ca)
- Aide de Salesforce : [Activer Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=fr_ca)
- Aide de Salesforce : [Utiliser les données de Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=fr_ca)