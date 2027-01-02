---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01f3d239879fa776332bfa57659b5dce63c42ee66c1cc6a6744bb93760ea6f09
title: Konfigurera SMTP OAuth för en delad Microsoft-postlåda
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79fe4924f83e3f8de54c20f4927d54a50bca71f11f22c8beefe6f9ed55a0e64f
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SMTP OAuth för en delad Microsoft-postlåda

Från och med Tableau Server version 2025.1.11 kan du använda SMTP med OAuth för att skicka mejl till serveradministratörer om systemfel och till serveranvändare om prenumerationsvyer och datadrivna aviseringar.När du har konfigurerat SMTP med OAuth slutför du stegen för att konfigurera aviseringar ([Konfigurera aviseringar för serverhändelser](https://help.tableau.com/current/server-linux/sv-se/email.htm)). När du sedan startar eller startar om servern utlöser detta ett mejl som bekräftar att du har konfigurerat aviseringarna korrekt.

För att konfigurera SMTP med OAuth måste du starta om Tableau Server-tjänsterna.

## SMTP med OAuth

I det här exemplet förklarar vi hur du konfigurerar Tableau Server för att skicka mejl med SMTP konfigurerat med OAuth (klientens inloggningsuppgifter) på uppdrag av en delad Microsoft 365-postlåda.

Ansvarsfriskrivning: Den här dokumentationen innehåller en kort översikt över de externa konfigurationssteg som krävs, men fokuserar på konfigurationen i Tableau Server.Du ansvarar för att konfigurera den externa, delade postlådan korrekt.Detaljerade anvisningar finns i [Microsofts dokumentation](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Autentisera ett IMAP-, POP- eller SMTP-program med hjälp av OAuth").

### Externa steg hos Microsoft för att konfigurera SMTP med OAuth

De externa konfigurationsstegen du behöver utföra kan omfatta några eller alla av dessa:

1. Registrera ett program i Microsoft Entra.I stegen ingår att skapa en programregistrering, lägga till API-behörigheter och skapa en klienthemlighet:
2. Installera de PowerShell-moduler som krävs och ansluta.
3. Hämta tjänstens huvudnamn i Entra-programmet.
4. Skapa tjänstens huvudnamn för Exchange Online.
5. Skapa en delad postlåda (om det inte finns någon).
6. Tilldela behörigheter till programmet: Fullständig åtkomst (valfritt) och Skicka som (obligatoriskt).
7. Aktivera SMTP-autentisering.

### Konfigurera Tableau Server för SMTP OAuth med Microsoft Office 365

1. Aktivera OAuth i Tableau Server:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. Konfigurera SMTP:
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Konfigurera klientens inloggningsuppgifter:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Tillämpa ändringarna genom att köra kommandot `tsm pending-changes apply`.Läs mer i avsnittet om [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).
5. Visa och verifiera anslutningskonfigurationen genom att köra kommandot `tsm email test-smtp-connection`.Läs mer i avsnittet om [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/sv-se/cli_email.htm#tsm).