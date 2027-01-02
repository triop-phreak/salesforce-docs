---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 731f719b2b403b112be5c4272cbdb0e91759d6b4df4a585dcf3cc4692f0326fd
title: Configuration d’OAuth SMTP pour une boîte de messagerie Microsoft partagée
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e198ff8e0bdc204050e218ca3c5d3bc468c4a7a9c45fa1d3ffa26069adeb8961
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Passer au contenu principal](#main-content)

# Configuration d’OAuth SMTP pour une boîte de messagerie Microsoft partagée

À partir de la Tableau Server version 2025.1.11, vous pouvez utiliser SMTP avec OAuth pour envoyer des e-mails aux administrateurs de serveur concernant les défaillances du système, et aux utilisateurs du serveur concernant les vues sur abonnement et les alertes basées sur les données.Après avoir configuré SMTP avec OAuth, effectuez les étapes de configuration des notifications ([Configurer la notification d’événement serveur](https://help.tableau.com/current/server-linux/fr-fr/email.htm)). Lorsque vous démarrez ou redémarrez le serveur par la suite, une alerte par e-mail se déclenche, confirmant que vous avez bien configuré les notifications correctement.

Pour pouvoir configurer SMTP avec OAuth, vous devez redémarrer les services Tableau Server.

## SMTP avec OAuth

Cet exemple explique comment configurer Tableau Server pour envoyer des e-mails à l’aide de SMTP configuré avec OAuth (identifiants client) pour le compte d’une boîte aux lettres partagée Microsoft 365.

Décharge de responsabilité : cette documentation comprend une brève vue d’ensemble des étapes de configuration externe nécessaires, mais se concentre sur la configuration dans Tableau Server.Il vous incombe de configurer correctement la boîte aux lettres partagée externe.Vous trouverez des instructions détaillées dans la [documentation Microsoft](https://learn.microsoft.com/fr-fr/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Authentification d’une application IMAP, POP, SMTP à l’aide d’OAuth").

### Étapes externes dans Microsoft pour la configuration de SMTP avec OAuth

Les étapes de configuration externe que vous devez effectuer peuvent inclure une partie ou la totalité des éléments suivants :

1. Enregistrement d’une application dans Microsoft Entra.Les étapes comprennent la création d’un enregistrement d’application, l’ajout d’autorisations d’API et la création d’un secret client :
2. Installation des modules PowerShell requis et connexion.
3. Obtention du principal de service de l’application Entra.
4. Création d’un principal de service Exchange Online.
5. Création d’une boîte aux lettres partagée (s’il n’en existe pas).
6. Attribution d’autorisations à l’application : Accès complet (facultatif) et Envoyer en tant que (obligatoire).
7. Activation de l’authentification SMTP.

### Configuration de Tableau Server pour SMTP OAuth avec Microsoft Office 365

1. Activer OAuth sur Tableau Server :
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. Configurez SMTP :
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Configurer les identifiants client :
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Exécutez la commande `tsm pending-changes apply` pour appliquer les modifications.Consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-fr/cli_pending-changes.htm#pending-changes-apply).
5. Exécutez la commande `tsm email test-smtp-connection` pour afficher et vérifier la configuration de la connexion.Consultez [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/fr-fr/cli_email.htm#tsm).