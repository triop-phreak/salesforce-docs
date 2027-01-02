---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c3d5122fae7abb11880fd0e330425913367f4552749d1ad7339d1fef292dde0
title: SMTP met OAuth configureren voor een gedeeld Microsoft-postvak
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6af2744c526dea53c66d36ce12bbe8741b6e9f947d119b6d2baf6ee9d6b9330d
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SMTP met OAuth configureren voor een gedeeld Microsoft-postvak

Vanaf Tableau Server versie 2025.1.11 kunt u SMTP met OAuth gebruiken om serverbeheerders e-mailberichten te sturen over systeemfouten, en servergebruikers e-mailberichten te sturen over weergaven waarop ze zijn geabonneerd en datagestuurde meldingen.Nadat u SMTP met OAuth hebt geconfigureerd, voert u de stappen uit om meldingen te configureren ([Server-gebeurtenismelding configureren](https://help.tableau.com/current/server-linux/nl-nl/email.htm)). Wanneer u de server vervolgens start of opnieuw opstart, wordt er een e-mailmelding geactiveerd die bevestigt dat u meldingen correct hebt ingesteld.

Voor het configureren van SMTP met OAuth moet u de Tableau Server-services opnieuw starten.

## SMTP met Oauth

In dit voorbeeld wordt uitgelegd hoe u Tableau Server configureert om e-mail te verzenden via SMTP die is geconfigureerd met OAuth (clientreferenties) namens een gedeeld Microsoft 365-postvak.

Disclaimer: deze documentatie bevat een kort overzicht van de benodigde externe configuratiestappen, maar richt zich op de configuratie in Tableau Server.U bent verantwoordelijk voor het correct configureren van het externe, gedeelde postvak.Voor gedetailleerde instructies raadpleegt u de [Microsoft-documentatie](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Een IMAP-, POP- of SMTP-toepassing verifiëren met behulp van OAuth").

### Externe stappen in Microsoft voor het configureren van SMTP met OAuth

De externe configuratiestappen die u moet uitvoeren, omvatten mogelijk enkele van of alle onderstaande stappen:

1. Een app registreren in Microsoft Entra.Tot de stappen behoren het uitvoeren van een app-registratie, het toevoegen van API-machtigingen en het maken van een clientgeheim:
2. Eventuele vereiste PowerShell-modules installeren en verbinden.
3. De service-principal van de Entra-app ophalen.
4. Een Exchange Online-service-principal maken.
5. Een gedeeld postvak maken (als dit nog niet bestaat).
6. Machtigingen toewijzen aan de app: Volledige toegang (optioneel) en Verzenden als (vereist).
7. SMTP Auth inschakelen.

### Tableau Server configureren voor SMTP met OAuth met Microsoft Office 365

1. OAuth inschakelen op Tableau Server:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. SMTP configureren:
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Clientreferenties configureren:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Voer de opdracht `tsm pending-changes apply` uit om de wijzigingen toe te passen.Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply).
5. Voer de opdracht `tsm email test-smtp-connection` uit om de verbindingsconfiguratie te bekijken en te verifiëren.Zie [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/nl-nl/cli_email.htm#tsm).