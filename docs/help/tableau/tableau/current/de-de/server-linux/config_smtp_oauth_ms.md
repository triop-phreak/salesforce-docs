---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59740f8f43d825b9275629191302611a106431b498d58a5593c0aa05493a000b
title: Konfigurieren von SMTP-OAuth für ein freigegebenes Microsoft-Postfach
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c9397f1184ff936b854ea7ab32fa6e30817fd3c4f0a81332e500e395b73067f
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von SMTP-OAuth für ein freigegebenes Microsoft-Postfach

Ab Tableau Server 2025.1.11 können Sie SMTP mit OAuth verwenden, um E-Mails zu Systemausfällen an Serveradministratoren und E-Mails zu abonnierten Ansichten und Datenbenachrichtigungen an Serverbenutzer zu senden.Führen Sie nach der Konfiguration von SMTP mit OAuth die Schritte zur Konfiguration von Benachrichtigungen aus ([Konfigurieren von Serverereignisbenachrichtigungen](https://help.tableau.com/current/server-linux/de-de/email.htm)). Wenn Sie den Server dann starten oder neu starten, wird eine E-Mail-Benachrichtigung ausgelöst, die bestätigt, dass Sie die Benachrichtigungen korrekt eingerichtet haben.

Für die Konfiguration von SMTP mit OAuth müssen Sie Tableau Server-Dienste neu starten.

## SMTP mit OAuth

In diesem Beispiel wird erläutert, wie Sie Tableau Server konfigurieren, um E-Mails über SMTP, das mit OAuth (Client-Anmeldeinformationen) konfiguriert ist, im Namen eines freigegebenen Microsoft 365-Postfachs zu senden.

Haftungsausschluss: Diese Dokumentation enthält eine kurze Übersicht über die externen Konfigurationsschritte, die erforderlich sind, konzentriert sich jedoch auf die Konfiguration in Tableau Server.Sie sind dafür verantwortlich, das externe, freigegebene Postfach korrekt zu konfigurieren.Detaillierte Anweisungen finden Sie in der [Microsoft-Dokumentation](https://learn.microsoft.com/de-de/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Authentifizieren einer IMAP-, POP- oder SMTP-Anwendung mithilfe von OAuth").

### Externe Schritte in Microsoft zum Konfigurieren von SMTP mit OAuth

Die externen Konfigurationsschritte, die Sie ausführen müssen, können einige oder alle der folgenden Schritte beinhalten:

1. Das Registrieren einer App in Microsoft Entra.Zu den Schritten gehören das Erstellen einer App-Registrierung, das Hinzufügen von API-Berechtigungen und das Erstellen eines Client-Geheimnisses:
2. Das Installieren aller erforderlichen PowerShell-Module und das Herstellen einer Verbindung
3. Das Abrufen des Dienstprinzipals für die Entra-App
4. Das Erstellen eines Exchange Online-Dienstprinzipals
5. Das Erstellen eines freigegebenen Postfachs (falls nicht vorhanden)
6. Das Zuweisen von Berechtigungen an die App: „Vollzugriff“ (optional) und „Senden als“ (erforderlich)
7. Das Aktivieren von SMTP-Authentifizierung

### Konfigurieren von Tableau Server für SMTP OAuth mit Microsoft Office 365

1. Aktivieren von OAuth in Tableau Server:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. Konfigurieren von SMTP:
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Konfigurieren von Client-Anmeldeinformationen:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Führen Sie den Befehl `tsm pending-changes apply` aus, um die Änderungen anzuwenden.Siehe [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).
5. Führen Sie `tsm email test-smtp-connection` aus, um die Verbindungskonfiguration anzuzeigen und zu verifizieren.Siehe [tsm E-Mail Test-smtp-Verbindung](https://help.tableau.com/current/server-linux/de-de/cli_email.htm#tsm).