---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2fc3416f2bb604a569730822d5845ac4f65a3b0e6b8186cb7913fd028d48f82
title: Configurer Kerberos
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/config_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/config_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90af91f14d59dcf9e987e756ab0ca0b7ffb3ba2a39b7b504762653dcecd63e2f
description: Configure Tableau Server for Kerberos to provide single sign-on across your organization.
---
[Passer au contenu principal](#main-content)

# Configurer Kerberos

Vous pouvez configurer Tableau Server en vue de l’utilisation de Kerberos. Ceci vous permet de fournir une expérience ne nécessitant qu’une seule ouverture de session (SSO) pour toutes les applications dans votre organisation. Avant de configurer Tableau Server pour Kerberos, assurez-vous que votre environnement est conforme aux [Conditions requises pour Kerberos](https://help.tableau.com/current/server-linux/fr-fr/kerberos_requ.htm).

**Remarque :** la délégation contrainte Kerberos pour SSO vers Tableau Server n’est pas prise en charge. (La délégation contrainte pour les sources de données est prise ne charge.) Pour plus d’informations, consultez l’authentification SSO dans les [Conditions requises pour Kerberos](https://help.tableau.com/current/server-linux/fr-fr/kerberos_requ.htm).

Pour configurer Kerberos, vous devez d’abord activer Kerberos, puis spécifier un fichier keytab à des fins d’authentification de l’utilisateur. Le fichier keytab que vous spécifiez doit être configuré avec le nom du fournisseur de service pour Tableau Server à des fins d’authentification de l’utilisateur. Si vous utilisez l’authentification Kerberos pour les sources de données, vous devez inclure ces informations d’identification dans le fichier keytab unique que vous allez spécifier durant la configuration de Kerberos sur Tableau Server.

Dans le cadre de votre plan de récupération après sinistre, nous vous recommandons de conserver une sauvegarde du fichier keytab dans un emplacement sûr hors de Tableau Server. Le fichier keytab que vous ajoutez à Tableau Server sera stocké et distribué sur d’autres nœuds par le service des fichiers client. Toutefois, le fichier n’est pas stocké dans un format récupérable. Consultez [Service des fichiers client Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server_process_cfs.htm).

1. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850. Pour plus d’informations, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-fr/sign_in_tsm.htm).
2. Cliquez sur Identité de l’utilisateur et accès dans l’onglet Configuration puis cliquez sur Méthode d’authentification.
3. Sous Méthode d’authentification, sélectionnez Kerberos dans le menu déroulant.
4. Sous Kerberos, sélectionnez Activer Kerberos pour l’ouverture de session unique (SSO).
5. Pour copier le fichier keytab sur le serveur, cliquez sur Sélectionner un fichier, et accédez au fichier sur votre ordinateur.
    
    ![Capture d’écran Configurer Kerberos](/tableau/current/fr-fr/server-linux/fr-fr/Img/tsm-ui-kerberos.png)
6. Cliquez sur Enregistrer les modifications en attente après avoir saisi vos informations de configuration.
7. Cliquez sur Modifications en attente en haut de la page :
    
    ![Barre d’outils de Tableau Server Manager indiquant que des modifications sont en attente.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tsm-ui-pending-changes-btn.png)
8. Cliquez sur Appliquer les modifications et redémarrer.

1. Copiez le fichier keytab sur l’ordinateur exécutant Tableau Server et exécutez la commande suivante pour définir les autorisations sur le fichier :
    
    `chmod 644 "/path/keytab_file"`
    
    Si vous exécutez Tableau Server dans un déploiement de cluster distribué, vous devrez distribuer manuellement le fichier keytab sur chaque nœud, puis définir les autorisations. Copiez le fichier keytab dans le même répertoire sur chaque nœud du cluster. Après avoir copié le fichier keytab sur chaque nœud et défini les autorisations sur le fichier, exécutez les commandes TSM suivantes sur un nœud. La configuration se propage sur chaque nœud.
2. Entrez la commande suivante pour spécifier l’emplacement et le nom du fichier keytab :
    
    `tsm authentication kerberos configure --keytab-file <path-to-keytab_file>`
3. Entrez la commande suivante pour activer Kerberos :
    
    `tsm authentication kerberos enable`
4. Exécutez `tsm pending-changes apply` pour appliquer les modifications.
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-fr/cli_pending-changes.htm#pending-changes-apply).

## Confirmer votre configuration SSO

Après avoir redémarré Tableau Server, testez votre configuration Kerberos depuis un navigateur Web installé sur un autre ordinateur en tapant le nom de Tableau Server dans la fenêtre URL :

![Une fenêtre de navigateur Web vide affiche « http://tableau\_server » dans la barre d’adresses.](/tableau/current/fr-fr/server-linux/fr-fr/Img/saml_browser.png)

Vous devez être automatiquement authentifié dans Tableau Server.