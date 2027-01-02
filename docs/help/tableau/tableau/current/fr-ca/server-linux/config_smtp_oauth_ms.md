---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a49b72fea756eccddbcab57261c5d093bf4d06ceb76b1aecdeb25781bf3e816
title: Configurer OAuth SMTP pour une boîte aux lettres partagée Microsoft
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4012d864f4924211711f1846125c397170a80460238b49fccec6308417f62cb9
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Passer au contenu principal](#main-content)

# Configurer OAuth SMTP pour une boîte aux lettres partagée Microsoft

Depuis la Tableau Server version 2025.1.11, vous pouvez utiliser SMTP avec OAuth pour envoyer un courriel aux administrateurs de serveur pour les informer de pannes système, et aux utilisateurs du serveur pour les renseigner sur les vues auxquelles ils sont abonnés et les alertes basées sur les données.Après avoir configuré SMTP avec OAuth, faites le nécessaire pour configurer les notifications ([Configurer la notification d’événement serveur](https://help.tableau.com/current/server-linux/fr-ca/email.htm)). Lorsque vous démarrerez ou redémarrerez le serveur, celui-ci déclenchera une notification par courriel, ce qui confirmera que vous avez correctement configuré les notifications.

Pour pouvoir configurer SMTP avec OAuth, vous devez redémarrer les services Tableau Server.

## SMTP avec OAuth

Cet exemple explique comment configurer Tableau Server pour permettre l’envoi des courriels à l’aide de SMTP configuré avec OAuth (identifiants client) au nom d’une boîte aux lettres partagée Microsoft 365.

Avis de non-responsabilité : Cette documentation comprend une brève présentation des étapes de configuration externe nécessaires, mais se concentre essentiellement sur la configuration dans Tableau Server.Vous êtes responsable de configurer correctement la boîte aux lettres partagée externe.Vous trouverez des instructions détaillées dans la [documentation Microsoft](https://learn.microsoft.com/fr-ca/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Authentifier une connexion IMAP, POP ou SMTP à l’aide d’OAuth").

### Étapes de configuration externe à réaliser dans Microsoft pour configurer SMTP avec OAuth

Les étapes de configuration externe que vous devez accomplir peuvent inclure certaines ou toutes les tâches qui suivent :

1. Enregistrement d’une application dans Microsoft Entra.Les étapes comprennent la création d’un enregistrement d’application, l’ajout d’autorisations d’API et la création d’un secret client :
2. Installation de tous les modules PowerShell requis et connexion à ceux-ci.
3. Obtention du principal de service de l’application Entra.
4. Création d’un principal de service Exchange Online.
5. Création d’une boîte aux lettres partagée (s’il n’en existe pas).
6. Attribution des autorisations à l’application : Accès complet (facultatif) et Envoyer en tant que (obligatoire).
7. Activation de l’authentification SMTP.

### Configurer Tableau Server pour SMTP avec Oauth, avec Microsoft Office 365

1. Activez OAuth sur Tableau Server :
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. Configurez SMTP :
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Configurez les identifiants client :
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Exécutez la commande `tsm pending-changes apply` pour appliquer les modifications.Consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).
5. Exécutez la commande `tsm email test-smtp-connection` pour afficher et vérifier la configuration de la connexion.Consultez [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/fr-ca/cli_email.htm#tsm).