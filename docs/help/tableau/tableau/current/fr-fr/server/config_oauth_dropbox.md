---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c7c66e89333447369f8989e0a84ee91ac2532236ceea077212593e466b6e51f
title: Configurer OAuth pour Dropbox
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/config_oauth_dropbox.md
canonical_url: https://help.tableau.com/current/server/fr-fr/config_oauth_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb1b11db8b548fecb94bb420fe32f06b03b53838284548c6e82ed5e4dc76dae8
description: Set up OAuth authentication for Dropbox data sources on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configurer OAuth pour Dropbox

Cette rubrique décrit comment configurer des sources de données Dropbox pour l’authentification OAuth. Réalisez cette procédure pour chaque instance de Tableau Server.

La configuration d’OAuth pour Dropbox comprend les tâches suivantes :

1. Créez une nouvelle application dans la console d’application de votre portail des développeurs Dropbox.
2. Utilisez les informations obtenues dans le cadre de la création de la nouvelle application pour configurer votre serveur.
3. (Facultatif) Configurez OAuth spécifique au site.

## Étape 1 : Créer une nouvelle application

1. Connectez-vous à votre compte de développeur Dropbox, puis cliquez sur **App console** (Console d’applications).
2. Cliquez sur le bouton **Create app** (Créer une application).
3. Configurez et nommez votre application et choisissez le bouton **Create app**.
4. Une fois l’application créée, accédez à son onglet Permissions et assurez-vous que l’autorisation files.content.read est sélectionnée.
5. Accédez à l’onglet **Settings** (Paramètres) et ajoutez une URI de redirection à l’aide de l’adresse Internet de votre Tableau Server.
6. Ajoutez le texte suivant à la fin de l’URI : auth/add\_oauth\_token. Par exemple :
7. https://your\_server\_url.com/auth/add\_oauth\_token
8. Copiez la clé d’application, le secret d’application et l’URI de redirection depuis l’onglet **Settings**.

## Étape 2 : Configurer Tableau Server pour Dropbox

Sur l’ordinateur Tableau Server, ouvrez l’interpréteur de commandes bash et exécutez les commandes tsm suivantes :

`tsm configuration set -k oauth.dropbox.redirect_uri -v <your_authorized_redirect_uri>`

`tsm configuration set -k oauth.dropbox.client_id -v <your_app_key>`

`tsm configuration set -k oauth.dropbox.client_secret -v <your_app_secret>`

`tsm pending-changes apply`

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affiche une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-fr/cli_pending-changes.htm#pending-changes-apply).

## Configurer OAuth personnalisé pour un site

Vous pouvez configurer Dropbox OAuth personnalisé pour un site.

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

## Proxy de transfert pour l’authentification OAuth

Pour plus d’informations sur la configuration d’un proxy de transfert avec authentification OAuth pour Tableau Server (Windows uniquement), consultez [Configurer un proxy de transfert pour l’authentification OAuth](https://help.tableau.com/current/pro/desktop/fr-fr/config_proxy_oauth.htm#server) dans l’aide de Tableau.