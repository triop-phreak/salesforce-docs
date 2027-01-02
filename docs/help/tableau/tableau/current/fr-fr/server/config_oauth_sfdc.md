---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11462c81e7e304c0ae94bc2ad61126a01224dea5db229fe1c24bffde8f12e318
title: Modifier Salesforce.com OAuth pour utiliser les informations d’identification enregistrées
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/config_oauth_sfdc.md
canonical_url: https://help.tableau.com/current/server/fr-fr/config_oauth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2520779a6058ba3f3ae269d089ee89f6c03af8888526fa779dbbef91e9c47d3
description: Configure Salesforce.com OAuth with saved client ID and secret credentials on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Modifier Salesforce.com OAuth pour utiliser les informations d’identification enregistrées

Par défaut, le connecteur Salesforce utilise un trousseau géré pour les jetons OAuth qui sont générés pour Tableau Server par le fournisseur de données et partagés par tous les utilisateurs du même site. Vous pouvez configurer Tableau Server avec l’ID client et le secret client enregistrés. Vous souhaiterez peut-être le faire dans les trois cas suivants :

- **Connecteur Salesforce** : si vous utilisez le connecteur de données Salesforce, vous pouvez configurer Tableau Server avec un identifiant client et un secret OAuth afin que le connecteur puisse utiliser les informations d’identification enregistrées.
- **Écrire dans CRM Analytics** : si vous écrivez des données de flux Tableau Prep dans Salesforce CRM Analytics (à partir de la version 2022.3), configurez Tableau Server avec un ID client et un secret OAuth, afin que le flux puisse s’exécuter dans Tableau Server à l’aide des informations d’identification enregistrées.
- **Einstein Discovery** : si vous intégrez les extensions Einstein Discovery à Tableau Server, vous devez effectuer cette configuration d’ID et de secret client OAuth. La possibilité d’intégrer Einstein Discovery et Tableau Server a été ajoutée dans la version 2021.1.0. Pour plus d’informations, consultez [Configurer l’intégration Einstein Discovery](https://help.tableau.com/current/server/fr-fr/config_einstein_extensions.htm).

Cette rubrique décrit comment configurer vos sources de données Salesforce.com et vos extensions Einstein Discovery pour vos informations d’identification enregistrées OAuth. Réalisez cette procédure pour chaque instance Tableau Server.

Pour plus d’informations sur les trousseaux gérés et les informations d’identification enregistrées, voir [Connexions OAuth](https://help.tableau.com/current/server/fr-fr/protected_auth.htm).

**Remarques :** 

- Le connecteur Salesforce nécessite un trousseau géré (par défaut), OAuth à l’échelle du serveur ou OAuth spécifique au site.
- Pour utiliser les informations d’identification enregistrées pour un site, OAuth à l’échelle du serveur doit d’abord être configuré.
- OAuth à l’échelle du serveur peut être utilisé si OAuth à l’échelle du site est configuré.
- Si vous utilisez OAuth spécifique au site, chaque site doit être configuré individuellement.
- Pour prendre en charge les invites de connexion en direct, la modification des connexions et la création Web, convertissez le trousseau géré en informations d’identification enregistrées pour éviter les erreurs.

### Résumé des étapes

Configurez OAuth en appliquant ces étapes générales :

1. Configurez l’intégration d’applications en créant une application cliente externe (recommandé) ou une application connectée (obsolète) dans Salesforce.
2. Utilisez les informations obtenues à l’étape 1 pour configurer Tableau Server.
3. (Facultatif) Configurez OAuth spécifique au site.

## Étape 1 : Configurer l’intégration d’applications dans Salesforce

Pour activer l’intégration de Tableau avec Salesforce, vous devez d’abord activer l’intégration d’applications dans Salesforce. Nous vous recommandons vivement d’utiliser des applications clientes externes. Le cas échéant, vous pouvez utiliser les applications connectées à Salesforce.

### Application cliente externe Salesforce (recommandé)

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

### Application connectée à Salesforce (obsolète)

> [!WARNING]
> 
> **Important :** À compter de la version Printemps 2026 de Salesforce, la création d’applications connectées est restreinte. Vous pouvez continuer à utiliser les applications connectées existantes pendant et après la version Printemps 2026, mais il est vivement recommandé d’utiliser des applications clientes externes. Pour plus d’informations, consultez les sections suivantes de l’aide de Salesforce : [De nouvelles applications connectées ne peuvent plus être créées dans la version Printemps 26](https://help.salesforce.com/s/articleView?id=005228017&type=1), [Création d’une application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) et [Migration d’application connectée vers application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5).

**Remarque :** cette procédure documente le processus dans Salesforce Lightning. Si vous utilisez l’interface traditionnelle, la navigation peut être différente, mais la configuration est la même.

1. Connectez-vous à votre compte développeur Salesforce.com, cliquez sur votre nom d’utilisateur dans le coin supérieur droit, puis sélectionnez Configuration.
2. Dans le volet de navigation de gauche, sous Applications, recherchez « Application cliente externe », puis sélectionnez Paramètres d’application cliente externe.
3. Cliquez sur Nouvelle application connectée.
4. Dans Basic Information (Informations de base), donnez un nom à l’application, appuyez sur la touche Tabulation du champ API pour qu’il s’auto-remplisse au format correct, et entrez un e-mail de contact pour l’application.
5. Dans la section API \[Activer les paramètres OAuth\] sélectionnez Enable OAuth Settings (Activer les paramètres OAuth).
6. Dans les nouveaux paramètres OAuth qui s’affichent, dans Callback URL (URL de rappel), entrez le nom de domaine qualifié complet de votre serveur, en utilisant le protocole `https` et ajoutez le texte suivant à l’URL : `auth/add_oauth_token`.
    
    Par exemple :
    
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Déplacez les éléments suivants de Available OAuth Scopes (Portées OAuth disponibles) vers Selected OAuth Scopes (Portées OAuth sélectionnées) :
    
    - Accéder au service d’URL d’identité (identifiant, profil, e-mail, adresse, téléphone)
    - Gérer les données des utilisateurs via des API (api)
    - Émettre des requêtes à tout moment (refresh\_token, accès hors ligne)
8. Cliquez sur Enregistrer.

Après que vous avez enregistré l’application, Salesforce remplit la section API avec les ID suivants que vous utiliserez pour configurer Tableau Server :

- Clé client
- Code secret client
- URL de rappel

## Étape 2 : Configurer Tableau Server pour Salesforce.com OAuth

Une fois que vous avez activé l’intégration Tableau avec Salesforce et que vous avez la clé client, le secret client et l’URL de rappel, vous pouvez configurer Tableau Server pour les connexions et les sorties de données Salesforce et Einstein Discovery.

1. Sur l’ordinateur Tableau Server, à l’invite de commande, exécutez les commandes suivantes :
    
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`
    
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`
    
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Facultatif) Pour modifier le serveur de connexion par défaut, entrez la commande suivante :
    
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Entrez la commande suivante pour appliquer les modifications :
    
    `tsm pending-changes apply`
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-fr/cli_pending-changes.htm#pending-changes-apply).

## Configurer OAuth personnalisé pour un site

Vous pouvez configurer un client Salesforce OAuth personnalisé pour un site.

Envisagez de configurer un client OAuth personnalisé pour 1) remplacer un client OAuth s’il est configuré pour le serveur ou 2) activer la prise en charge de la connexion sécurisée aux données qui nécessitent des clients OAuth uniques.

Lorsqu’un client OAuth personnalisé est configuré, la configuration au niveau du site est prioritaire sur toute configuration côté serveur et toutes les nouvelles informations d’identification OAuth créées utilisent le client OAuth au niveau du site par défaut. Aucun redémarrage de Tableau Server n’est requis pour que les configurations prennent effet.

**Important :** les informations d’identification OAuth existantes établies avant la configuration du client OAuth personnalisé sont utilisables temporairement, mais les administrateurs de serveur et les utilisateurs doivent mettre à jour leurs informations d’identification enregistrées pour garantir un accès ininterrompu aux données.

### 1 : Préparer la valeur d’ID client et de secret client OAuth ainsi que l’URL de redirection

Avant de pouvoir configurer le client OAuth personnalisé, vous avez besoin des informations répertoriées ci-dessous. Une fois ces informations préparées, vous pouvez enregistrer le client OAuth personnalisé pour le site.

- **Valeur d’ID client et de secret client OAuth :** commencez par enregistrer le client OAuth auprès du fournisseur de données (connecteur) pour récupérer la valeur d’ID et de secret client générée pour Tableau Server.
- **URL de redirection :** notez l’URL de redirection correcte. Vous en aurez besoin pendant le processus d’inscription à l’**Étape 2** ci-dessous.
    
    https://<your\_server\_name> .com/auth/add\_oauth\_token
    
    Par exemple : https://example.com/auth/add\_oauth\_token

### 2 : Enregistrer l’ID client et le secret client OAuth

Suivez la procédure décrite ci-dessous pour enregistrer le client OAuth personnalisé sur le site.

1. Connectez-vous à votre site Tableau Serveur à l’aide de vos informations d’identification d’administrateur de et accédez à la page Paramètres.
2. Sous Registre des clients OAuth, cliquez sur le bouton Ajouter un client OAuth.
3. Saisissez les informations requises, y compris les informations de l’**Étape 1** ci-dessus :
    
    1. Dans Type de connexion, sélectionnez le connecteur dont vous souhaitez configurer le client OAuth personnalisé.
    2. Vous devez indiquer l’URL de l’instance OAuth si plusieurs clients OAuth sont enregistrés (facultatif, si ce n’est pas le cas).
    3. Pour ID client, Secret client et URL de redirection, saisissez les informations que vous avez préparées à l’**Étape 1** ci-dessus.
    4. Cliquez sur le bouton Ajouter un client OAuth pour terminer le processus d’enregistrement.
    
    ![Un formulaire pour la création d’un client OAuth, comprenant des champs pour le type de connexion, l’URL de l’instance OAuth, l’ID client, le secret client et l’URL de redirection.](/tableau/current/fr-fr/server/fr-fr/Img/oauth_custom.png)
4. (Facultatif) Répétez l’Étape 3 pour tous les connecteurs pris en charge.
5. Cliquez sur le bouton Enregistrer en bas ou en haut de la page Paramètres pour enregistrer les modifications.

### 3 : Valider et mettre à jour les informations d’identification enregistrées

Pour garantir un accès ininterrompu aux données, vous (et les utilisateurs de votre site) devez supprimer les informations d’identification enregistrées précédemment et les ajouter à nouveau pour utiliser le client OAuth personnalisé pour le site.

1. Accédez à votre page Paramètres de Mon compte.
2. Sous Informations d’identification enregistrées pour les sources de données, procédez comme suit :
    
    1. Cliquez sur Supprimer en regard des informations d’identification enregistrées existantes pour le connecteur dont vous avez configuré le client OAuth personnalisé à l’**Étape 2** ci-dessus.
    2. À côté du nom du connecteur, cliquez sur Ajouter et suivez les invites pour 1) vous connecter au client OAuth personnalisé configuré à l’**Étape 2** ci-dessus et 2) enregistrer les informations d’identification les plus récentes.

### 4 : Informer les utilisateurs de mettre à jour leurs informations d’identification enregistrées

Veillez à demander aux utilisateurs de votre site de mettre à jour leurs informations d’identification enregistrées pour le connecteur dont vous avez configuré le client OAuth personnalisé à l’**Étape 2** ci-dessus. Les utilisateurs du site peuvent utiliser la procédure décrite dans [Mettre à jour les informations d’identification enregistrées](https://help.tableau.com/current/server/fr-fr/manage_stored_credentials.htm#oauth_update_credentials) pour mettre à jour leurs informations d’identification enregistrées.

## Gérer les jetons d’accès

Après avoir configuré le serveur pour OAuth, vous pouvez autoriser les utilisateurs à gérer leurs propres jetons d’accès dans leurs paramètres de profil ou vous pouvez gérer les jetons de manière centralisée. Pour plus d’informations, consultez [Autoriser les jetons d’accès enregistrés](https://help.tableau.com/current/server/fr-fr/allow_saved_tokens.htm).

## Proxy de transfert pour l’authentification OAuth

Pour plus d’informations sur la configuration d’un proxy de transfert avec authentification OAuth pour Tableau Server (Windows uniquement), consultez [Configurer un proxy de transfert pour l’authentification OAuth](https://help.tableau.com/current/pro/desktop/fr-fr/config_proxy_oauth.htm#server) dans l’aide de Tableau.