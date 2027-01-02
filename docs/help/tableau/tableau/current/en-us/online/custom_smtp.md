---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f97f3dfc90885d02d8b393306c744060862591615ff6aff8d6a6604bd98e519
title: Use a Custom SMTP Server for Email Notifications
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/custom_smtp.md
canonical_url: https://help.tableau.com/current/online/en-us/custom_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9178ebd558f027dcdd88df174c287e1a1e399e3c75e715b4eb7f3c15a38b8a82
description: Route Tableau Cloud email notifications through your own custom SMTP server.
---
[Skip to main content](#main-content)

# Use a Custom SMTP Server for Email Notifications

Tableau Cloud sends email notifications when users subscribe to workbooks and views or receive data-driven alerts. By default, these emails come from a built-in Tableau email server (`@cloudmail.tableau.com`).

You can update this setting to route emails through your own Simple Mail Transfer Protocol (SMTP) server. With a custom server, notifications come from your domain and subscription attachments can be up to 10 MB instead of the default 2 MB. Tableau Cloud supports basic authentication and OAuth 2.0 for Microsoft SMTP.

## Prerequisites

Before you use a custom mail server, confirm you have site administrator access to your site. Your organization's email gateway and spam filters must allow emails from the specific domain and sender values you configure in your site settings.

Your network must also allow inbound traffic from these dedicated Tableau Cloud IP addresses:

- `155.226.128.24/32`
- `155.226.128.25/32`
- `155.226.128.26/32`

Depending on your authentication method, gather the required information:

### Requirements for basic authentication

- **SMTP server address.** For example, `mail.example.com`.
- **Port number.** Use port `587` for secure delivery.
- **Username and password.** This is the identity for the sending mailbox account.

### Requirements for OAuth 2.0 for Microsoft SMTP

- **SMTP server address.** This is typically `smtp.office365.com`.
- **Port number.** Use port `587` for secure delivery.
- **Microsoft Entra app credentials and API permissions.** You need a `Tenant ID`, `Client ID`, and `Client Secret`. Your Microsoft administrator must register the application in the Microsoft Entra admin center and assign the specific mail permissions required for SMTP access. If your team hasn't configured these settings yet, see [Authenticate an IMAP, POP, or SMTP application by using OAuth](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application) on Microsoft Learn for the exact permission assignment steps.

**Note:** These requirements reflect a third-party application and are subject to change without our knowledge. If the field names or labels don't match your Microsoft Entra admin center, refer to Microsoft's documentation.

## Configure custom SMTP settings in Tableau Cloud

To use a custom SMTP server for your site:

1. Sign in to your Tableau Cloud site as a site administrator.
2. In the navigation pane, select Settings.
3. On the General tab, scroll to the Customize Email Notifications section.
4. Select the Use your SMTP server (links go to the domain you set) option.
5. Enter your mail server address in the SMTP server address field.
6. Enter your network port in the Port number field.
7. Select one of the choices for SMTP authentication method:
    
    - **Basic authentication:** Enter the Username and Password for the mail account.
    - **OAuth 2.0 for Microsoft SMTP:** Enter your Microsoft Tenant, Client ID, and Client secret values exactly as they appear in the Microsoft Entra admin center.
8. Enter the domain name you want Tableau Cloud to use for navigation hyperlinks in the Domain used for links field.
9. Enter an Email sender name and an Email local name or email address to customize the From line of your notifications.
10. Select the Include links in notification emails check box if you want to include links back to Tableau Cloud. An unsubscribe link is always included.
11. Select Save.

## SMTP field reference

Use this table to map your mail settings to the fields in Tableau Cloud:

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 30%;"> <col style="width: 70%;"> <col></colgroup><tbody><tr><th>Field name</th><th>Description</th></tr><tr><td>SMTP server address</td><td>The address of your outbound mail server. For example, <code>smtp.office365.com</code>.</td></tr><tr><td>Port number</td><td>The network port your server uses for secure mail.</td></tr><tr><td>SMTP authentication method</td><td>The security type for your mailbox. Either <span class="uicontrol">Basic authentication</span> or <span class="uicontrol">OAuth 2.0 for Microsoft SMTP</span>.</td></tr><tr><td>Tenant</td><td>The tenant ID for your Microsoft app registration. This field only appears for OAuth 2.0.</td></tr><tr><td>Client ID</td><td>The application ID for your Microsoft app registration. This field only appears for OAuth 2.0.</td></tr><tr><td>Client secret</td><td>The secret value, also known as the application password, generated for your Microsoft app registration. This field only appears for OAuth 2.0.</td></tr><tr><td>Domain used for links</td><td>The domain name <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> adds to navigation links inside your emails.</td></tr><tr><td>Email sender name</td><td>The name that users see in the From line of their inbox. For example, <code>Internal Analytics Alerts</code>.</td></tr><tr><td>Email local name or email address</td><td>The email address that sends the messages, such as <code>no-reply@yourdomain.com</code>.</td></tr><tr><td>Include links in notification emails</td><td>The option to add links back to the view inside the email text. An unsubscribe link is always included.</td></tr></tbody></table>

## Revert to the default Tableau email server

To stop using your custom SMTP configuration, select the default Tableau email server option in your site settings.

Confirm your organization's security policies allow traffic from these addresses to avoid blocked auser accounts and delivery failures:

- **Default domain:** `@cloudmail.tableau.com`
- **Default IP addresses:** `54.240.86.205`, `54.240.86.204`, `54.240.119.142`, and `54.240.119.141`

## Troubleshooting custom SMTP connections

### Missing or partial email attachments

Custom SMTP servers support subscription attachments up to 10 MB. If a workbook exceeds this size, Tableau Cloud attempts to send a partial attachment. If the attachment is still too large to deliver, the subscriber receives an error notification.

### Emails stop sending

If your custom SMTP account password changes or your Microsoft client secret expires, the authentication handshake fails and Tableau Cloud stops sending notifications. To prevent service disruptions, regularly review your credential lifecycles.