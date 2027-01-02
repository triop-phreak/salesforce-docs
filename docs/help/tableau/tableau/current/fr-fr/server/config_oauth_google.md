---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4901fbde7912cf3623a68216efc9a1d44a7b2d66934b6c21f23f983b2acedaad
title: Configurer OAuth pour Google
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/config_oauth_google.md
canonical_url: https://help.tableau.com/current/server/fr-fr/config_oauth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be60b901e0e6a1c53a31202b912e7a26ab45bd726eca18f99aa8d868bf68e687
description: Set up OAuth for Google connectors like BigQuery and Google Drive on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configurer OAuth pour Google

Par défaut, les connecteurs Google Analytics et Google BigQuery utilisent un trousseau géré pour les jetons OAuth qui sont générés pour Tableau Server par le fournisseur et partagés par tous les utilisateurs sur le même site. Les connexions Google Drive et Google BigQuery (JDBC) utilisent les informations d’identification enregistrées par défaut et, depuis Tableau 2022.3, nécessitent que Tableau Server soit configuré avec un ID client et un secret OAuth pour Google.

Vous pouvez convertir les connecteurs avec trousseau géré de manière à utiliser les informations d’identification enregistrées en configurant Tableau Server avec un ID de client OAuth et un secret pour chaque connecteur.

Cette rubrique décrit comment configurer vos connexions Google pour OAuth avec des informations d’identification enregistrées. Réalisez cette procédure pour chaque instance Tableau Server.

Pour plus d’informations sur les trousseaux gérés et les informations d’identification enregistrées, voir [Connexions OAuth](https://help.tableau.com/current/server/fr-fr/protected_auth.htm).

**Remarques :** 

- Tous les connecteurs basés sur Google nécessitent un trousseau géré (par défaut), OAuth à l’échelle du serveur ou OAuth spécifique au site.
- Pour utiliser les informations d’identification enregistrées pour un site, OAuth à l’échelle du serveur doit d’abord être configuré.
- OAuth à l’échelle du serveur peut être utilisé si OAuth à l’échelle du site est configuré.
- Si vous utilisez OAuth spécifique au site, chaque site doit être configuré individuellement.
- Pour prendre en charge les invites de connexion en direct, la modification des connexions et la création Web, convertissez le trousseau géré en informations d’identification enregistrées pour éviter les erreurs.

### Résumé des étapes

Configurez OAuth en appliquant ces étapes générales :

1. Activez l’accès à l’API et créez un jeton d’accès depuis Google.
2. Utilisez les informations obtenues à l’étape 1 pour configurer Tableau Server.
3. (Facultatif) Configurez OAuth spécifique au site.
4. Créez et modifiez une source de données Google.

## Obtenir un ID Client et activer les API Google

**Remarque** Cette procédure reflète les paramètres de la console de la plate-forme Google Cloud au moment de la rédaction de ce document. Pour plus d’informations, consultez la page [Using OAuth 2.0 for Web Server Applications](https://developers.google.com/accounts/docs/OAuth2WebServer) (Utilisation de OAuth 2.0 pour les applications de serveur Web) de l’assistance Google Developers Console.

1. Connectez-vous à [Plate-forme Google Cloud](http://cloud.google.com/), puis cliquez sur Accéder à ma console.
2. Dans le menu déroulant, sélectionnez un projet, sélectionnez Créer un projet.
3. Dans le formulaire du nouveau projet qui apparaît, complétez les informations suivantes :
    
    - Donnez au projet un nom explicite reflétant l’instanceTableau Server pour laquelle vous utiliserez ce projet.
    - Déterminez si vous souhaitez modifier l’ID du projet.
        
        **Remarque** Une fois le projet créé, vous ne pourrez pas modifier l’ID du projet. Pour plus d’informations, cliquez sur les points d’interrogation.
        
        ![Boîte de dialogue de création d’un nouveau projet.](/tableau/current/fr-fr/server/fr-fr/Img/config_oauth_google3.png)
4. Ouvrez le nouveau projet, accédez à API & Services > **OAuth consent screen** (Écran d’acceptation OAuth), et sélectionnez le type d’utilisateur.
5. Cliquez sur l’onglet **OAuth consent screen** (Écran de consentement OAuth), puis entrez un nom descriptif pour le **Product name** (Nom du produit) affiché.
6. Cliquez sur **Credentials** (Informations d’identification) sur l’onglet Create Credentials (Créer des informations d’identification), puis sur OAuth client ID (ID du client OAuth).
7. Dans l’écran Create OAuth client ID (Créer un ID de client OAuth), remplissez les champs requis. Suivez les étapes pour autoriser vos jetons OAuth :
    
    - Sélectionnez Application Web.
    - Entrez un Nom de client.
    - Dans le champ **Authorized JavaScript Origins** (Origines JavaScript autorisées), cliquez sur ADD URI (Ajouter une URI) et saisissez le nom du domaine Tableau Server en utilisant HTTP ou HTTPs.
    - Dans le champ **Authorized Redirect URI** (URI de redirection autorisée), cliquez sur ADD URI (Ajouter une URI) et remplacez le texte existant par l’adresse Web de votre Tableau Server, puis ajoutez le texte suivant à la fin : **oauth/add\_oauth\_token**. Par exemple :
        
        `https://your_server_url.com/auth/add_oauth_token`
8. Copiez l’URI de redirection autorisée et collez-la dans un emplacement auquel vous pouvez accéder depuis votre ordinateur Tableau Server.
9. Cliquez sur Créer.
10. Copiez les valeurs renvoyées par Google, puis collez-les à un emplacement accessible depuis votre ordinateur Tableau Server :
    
    - ID client
    - Code secret client
11. Dans APIs & services, vérifiez que BigQuery API, Google Drive API (pour activer Google Sheets) ou Analytics API est activé. Pour activer les API, cliquez sur **ENABLE API** (ACTIVER LES API) en haut de la page.
    
    **Remarque :** pour établir une connexion entre Tableau Server et Google Analytics 4, vous devez activer à la fois l’API d’administration de Google Analytics et l’API de données Google Analytics dans la console Google. En ajoutant ces API, vous pouvez éviter toute erreur d’autorisation potentielle susceptible de survenir au cours du processus.

## Configurer Tableau Server pour Google OAuth

En utilisant les informations obtenues en effectuant la procédure [Obtenir un ID Client et activer les API Google](#configure-google) et activer les API Google, vous pouvez configurer votre Tableau Server :

- Sur l’ordinateur Tableau Server, ouvrez l’interpréteur de commandes et exécutez les commandes suivantes pour spécifier le jeton d’accès et l’URI :
    
    `tsm configuration set -k oauth.google.client_id -v <your_client_ID>`
    
    `tsm configuration set -k oauth.google.client_secret -v <your_client_secret>`
    
    `tsm configuration set -k oauth.google.redirect_uri -v <your_authorized_redirect_URI>`
    
    `tsm pending-changes apply`
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-fr/cli_pending-changes.htm#pending-changes-apply).

## Configurer OAuth personnalisé pour un site

Vous pouvez configurer un client Google OAuth personnalisé pour un site.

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

## Créer et modifier une source de données Google

Vous devez ensuite publier les sources de données Google sur le serveur. Par exemple, consultez la rubrique de Tableau Desktop, [Google BigQuery](https://help.tableau.com/current/pro/desktop/fr-fr/examples_googlebigquery.htm).

Après avoir publié les sources de données, l’étape suivante consiste à modifier la connexion de source de données afin d’utiliser le jeton d’accès intégré que vous avez configuré précédemment. Consultez [Modifier les connexions sur Tableau Server](https://help.tableau.com/current/server/fr-fr/connections_modify.htm).

## Gestion des jetons d’accès

Après avoir configuré le serveur pour OAuth, vous pouvez autoriser les utilisateurs à gérer leurs propres jetons d’accès dans leurs paramètres de profil ou vous pouvez gérer les jetons de manière centralisée. Pour plus d’informations, consultez [Autoriser les jetons d’accès enregistrés](https://help.tableau.com/current/server/fr-fr/allow_saved_tokens.htm).

## Proxy de transfert pour l’authentification OAuth

Pour plus d’informations sur la configuration d’un proxy de transfert avec authentification OAuth pour Tableau Server (Windows uniquement), consultez [Configurer un proxy de transfert pour l’authentification OAuth](https://help.tableau.com/current/pro/desktop/fr-fr/config_proxy_oauth.htm#server) dans l’aide de Tableau.