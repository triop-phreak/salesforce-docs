---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51c0b5bcd1781a0c6011b74a949356d40dccacf69b7fe21870756d9a0dcc145a
title: Configurer OAuth pour Dropbox
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/config_oauth_dropbox.md
canonical_url: https://help.tableau.com/current/server/fr-ca/config_oauth_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a5da146e496860f32d557ad8af49fc073fe91565071b85de77efb712d315300
description: Set up OAuth authentication for Dropbox data sources on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configurer OAuth pour Dropbox

Cette rubrique décrit comment configurer vos sources de données Dropbox pour l’authentification OAuth. Effectuez les étapes pour chaque instance de Tableau Server.

La configuration d’OAuth pour Dropbox comprend les tâches suivantes :

1. Créez une nouvelle application dans la console d’application de votre portail des développeurs Dropbox.
2. Utilisez les informations que vous obtenez dans le cadre de la création de la nouvelle application pour configurer votre serveur.
3. (Facultatif) Configurez OAuth spécifique au site.

## Étape 1 : Créez une nouvelle application

1. Connectez-vous à votre console de développeur Dropbox, puis choisissez **Console d’application**.
2. Cliquez sur le bouton **Créer une application**.
3. Configurez et nommez votre application et choisissez le bouton **Créer une application**.
4. Une fois l’application créée, accédez à son onglet Autorisations et assurez-vous que l’autorisation files.content.read est sélectionnée.
5. Accédez à l’onglet **Paramètres** et ajoutez un URI de redirection à l’aide de l’adresse Internet de votre Tableau Server.
6. Ajoutez le texte suivant à la fin de l’URI : auth/add\_oauth\_token. Par exemple :
7. https://your\_server\_url.com/auth/add\_oauth\_token
8. Copiez la clé d’application, le secret d’application et l’URI de redirection à partir de l’onglet **Paramètres**.

## Étape 2 : Configurez Tableau Server pour Dropbox

Sur l’ordinateur Tableau Server, ouvrez l’interpréteur de commandes bash et exécutez les commandes tsm suivantes :

`tsm configuration set -k oauth.dropbox.redirect_uri -v <your_authorized_redirect_uri>`

`tsm configuration set -k oauth.dropbox.client_id -v <your_app_key>`

`tsm configuration set -k oauth.dropbox.client_secret -v <your_app_secret>`

`tsm pending-changes apply`

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affiche une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-ca/cli_pending-changes.htm#pending-changes-apply).

## Configurer OAuth personnalisé pour un site

Vous pouvez configurer Dropbox OAuth personnalisé pour un site.

Envisagez de configurer un client OAuth personnalisé pour 1) remplacer un client OAuth s’il est configuré pour le serveur ou 2) activer la prise en charge de la connexion sécurisée aux données qui nécessitent des clients OAuth uniques.

Lorsqu’un client OAuth personnalisé est configuré, la configuration au niveau du site est prioritaire sur toute configuration côté serveur et toutes les nouveaux identifiants OAuth créés utilisent le client OAuth au niveau du site par défaut. Aucun redémarrage de Tableau Server n’est requis pour que les configurations prennent effet.

**Important :** Les identifiants OAuth existants établis avant la configuration du client OAuth personnalisé sont utilisables temporairement, mais les administrateurs de serveur et les utilisateurs doivent mettre à jour leurs identifiants enregistrés pour garantir un accès ininterrompu aux données.

### 1 : Préparer l’ID client OAuth, la valeur du secret client, et l’URL de redirection

Avant de pouvoir configurer le client OAuth personnalisé, vous avez besoin des renseignements répertoriés ci-dessous. Une fois ces renseignements préparés, vous pouvez enregistrer le client OAuth personnalisé pour le site.

- **ID client OAuth et valeur du secret client :** Enregistrez d’abord le client OAuth auprès du fournisseur de données (connecteur) pour récupérer l’ID client et la valeur du secret client générés pour Tableau Server.
- **URL de redirection :** notez l’URL de redirection correcte. Vous en aurez besoin pendant le processus d’inscription à l’**Étape 2** ci-dessous.
    
    https://<your\_server\_name> .com/auth/add\_oauth\_token
    
    Par exemple, https://example.com/auth/add\_oauth\_token

### 2 : Enregistrer l’ID client OAuth et le secret client

Suivez la procédure décrite ci-dessous pour enregistrer le client OAuth personnalisé sur le site.

1. Connectez-vous à votre site Tableau Server à l’aide de vos identifiants d’administrateur de et accédez à la page Paramètres.
2. Sous Registre des clients OAuth, cliquez sur le bouton Ajouter un client OAuth.
3. Saisissez l’information requise, y compris l’information de l’**Étape 1** ci-dessus :
    
    1. Dans Type de connexion, sélectionnez le connecteur dont vous souhaitez configurer le client OAuth personnalisé.
    2. L’URL de l’instance OAuth est requis si plusieurs clients OAuth sont enregistrés. Sinon, c’est facultatif.
    3. Pour l’ID client , la clé secrète client et l’URL de redirection, saisissez l’information que vous avez préparée à l’**Étape 1** ci-dessus.
    4. Cliquez sur le bouton Ajouter un client OAuth pour terminer le processus d’enregistrement.
    
    ![Un formulaire pour la création d’un client OAuth, comprenant des champs pour le type de connexion, l’URL de l’instance OAuth, l’ID client, le secret client et l’URL de redirection.](/tableau/current/fr-ca/server/fr-ca/Img/oauth_custom.png)
4. (Facultatif) Répétez l’Étape 3 pour tous les connecteurs pris en charge.
5. Cliquez sur le bouton Enregistrer en bas ou en haut de la page Paramètres pour enregistrer les modifications.

### 3 : Valider et mettre à jour les identifiants enregistrés

Pour garantir un accès ininterrompu aux données, vous (et les utilisateurs de votre site) devez supprimer les identifiants enregistrés précédemment et les ajouter à nouveau pour utiliser le client OAuth personnalisé pour le site.

1. Accédez à votre page Paramètres de mon compte.
2. Sous Informations d’identification enregistrées pour les sources de données, procédez comme suit :
    
    1. Cliquez sur Supprimer en regard des informations d’identification enregistrées existantes pour le connecteur dont vous avez configuré le client OAuth personnalisé à l’**Étape 2** ci-dessus.
    2. À côté du nom du connecteur, cliquez sur Ajouter et suivez les invites pour 1) vous connecter au client OAuth personnalisé configuré à l’**Étape 2** ci-dessus et 2) enregistrer les identifiants les plus récents.

### 4 : Indiquer aux utilisateurs de mettre à jour leurs identifiants enregistrés

Veillez à demander aux utilisateurs de votre site de mettre à jour leurs identifiants enregistrés pour le connecteur dont vous avez configuré le client OAuth personnalisé à l’**Étape 2** ci-dessus. Les utilisateurs du site peuvent utiliser la procédure décrite dans [Mettre à jour les identifiants enregistrés](https://help.tableau.com/current/server/fr-ca/manage_stored_credentials.htm#oauth_update_credentials) pour mettre à jour leurs identifiants enregistrés.

## Proxy de transfert pour l’authentification OAuth

Pour plus d’informations sur la configuration d’un proxy de transfert avec authentification OAuth pour Tableau Server (Windows uniquement), consultez [Configurer un proxy de transfert pour l’authentification OAuth](https://help.tableau.com/current/pro/desktop/fr-ca/config_proxy_oauth.htm#server) dans l’aide de Tableau.