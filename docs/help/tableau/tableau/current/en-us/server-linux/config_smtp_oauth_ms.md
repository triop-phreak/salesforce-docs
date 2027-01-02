---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0263cc3ebf241fae99f1a8cb3e103faeb5db4fb04b2f272ab4e53ed97784986e
title: Configure SMTP OAuth for a Shared Microsoft Mailbox
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b41b465219de79f9ef58dff28d9db93b1d5c0f730b2dce898da12679c910c1f
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Skip to main content](#main-content)

# Configure SMTP OAuth for a Shared Microsoft Mailbox

Beginning with Tableau Server version 2025.1.11 you can use SMTP with OAuth to send email to server administrators about system failures, and email server users about subscribed views and data-driven alerts. After configuring SMTP with OAuth, complete the steps to configure notifications ([Configure Server Event Notification](https://help.tableau.com/current/server-linux/en-us/email.htm)), then when you start or restart the server, it will trigger an email notification, which confirms that you have set up notifications correctly.

Configuring SMTP with OAuth requires that you restart Tableau Server services.

## SMTP with OAuth

This example explains how to configure Tableau Server to send email using SMTP configured with OAuth (client credentials) on behalf of a Microsoft 365 shared mailbox.

Disclaimer: This documentation includes a brief overview of the external configuration steps necessary but focuses on the configuration in Tableau Server. You are responsible for configuring the external, shared mailbox correctly. You can find detailed instructions in the [Microsoft documentation](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Authenticate an IMAP, POP, SMTP application by using OAuth").

### External steps in Microsoft to configure SMTP with OAuth

The external configuration steps you need to perform may include some or all of these:

1. Registering an app in Microsoft Entra. Steps include creating an app registration, adding API permissions, and creating a client secret:
2. Installing any required PowerShell Modules and connecting.
3. Getting the Entra app Service Principal.
4. Creating an Exchange Online Service Principal.
5. Creating a shared mailbox (if one does not exist).
6. Assigning permissions to the app: Full Access (optional) and Send As (required).
7. Enabling SMTP Auth.

### Configure Tableau Server for SMTP OAuth with Microsoft Office 365

1. Enable OAuth on Tableau Server:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. Configure SMTP:
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Configure client credentials:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Run the `tsm pending-changes apply` command to apply the changes. See [tsm pending-changes apply](https://help.tableau.com/current/server-linux/en-us/cli_pending-changes.htm#pending-changes-apply).
5. Run the `tsm email test-smtp-connection` to view and verify the connection configuration. See [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/en-us/cli_email.htm#tsm).