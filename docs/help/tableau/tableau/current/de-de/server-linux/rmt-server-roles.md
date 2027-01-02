---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9bd890574104bdf7496a611e20534557745a78ddfd41de906fc50762927d362
title: Verwalten von Benutzern und Authentifizierung in Tableau Resource Monitoring Tool (RMT)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fbd9376c7c5d5ca706d07ccf4ae07f64830882e118f5dc52ba907adf5bd40b8
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Benutzern und Authentifizierung in Tableau Resource Monitoring Tool (RMT)

Wenn Sie RMT installieren, erstellen Sie während der Konfiguration einen Benutzer mit Administratorrechten. Dieser Benutzer ist berechtigt, alle Aufgaben auf dem RMT-Server auszuführen. Sie können später andere Benutzer hinzufügen und angeben, welche Aufgaben sie im Zusammenhang mit RMT ausführen können.

## Hinzufügen eines lokalen Benutzers

Um Benutzer zu RMT hinzuzufügen, klicken Sie auf das Menü Admin und wählen Sie Users aus (diese Option ist möglicherweise nicht verfügbar, wenn Sie keine Umgebung konfiguriert haben).

So fügen Sie in Resource Monitoring Tool einen neuen Benutzer hinzu:

1. Wählen Sie im Menü **Admin**Users.
2. Klicken Sie auf New User.
3. Geben Sie einen Benutzernamen und ein Kennwort an, und wenden Sie die Serverrollen an.
4. Klicken Sie auf Save.

## Hinzufügen eines delegierten Benutzers

Ab Version 2023.1 können Benutzer über ihre Anmeldeinformationen für das Domänenkonto anstatt über ein separates, lokal in RMT gespeichertes Kennwort authentifiziert werden. Wenn sich ein für die delegierte Authentifizierung konfigurierter Benutzer bei RMT anmeldet, leitet RMT den Benutzer und das eingegebene Kennwort zur Überprüfung an das Computerbetriebssystem (OS) weiter.

**Hinweis:** Ab Version 2025.2 können Sie die PAM-Authentifizierung für die delegierte Authentifizierung verwenden. Weitere Informationen finden Sie unter [PAM-basierte Authentifizierung in Tableau Resource Monitoring Tool (RMT)](https://help.tableau.com/current/server-linux/de-de/rmt-admin-authentication-PAM.htm).

So fügen Sie in Resource Monitoring Tool einen neuen delegierten Benutzer hinzu:

1. Wählen Sie im Menü **Admin**Users.
2. Klicken Sie auf New User. Der Standardwert ist ein lokaler Benutzer.
3. Wählen Sie Operating System (Delegated).
4. Geben Sie einen Benutzernamen ein.
    
    Geben Sie dabei _nur_ den Benutzernamen ein. Geben Sie keine Domäne an.
    
    Bei der Anmeldung bei RMT gibt der Benutzer sein Standard-Netzwerkkennwort ein, das vom Betriebssystem überprüft wird.
5. Wählen Sie die Serverrollen aus, die der Benutzer haben soll. Weitere Details zu Serverrollen finden Sie weiter unten.
6. Klicken Sie auf Save.

## Ändern der Benutzerauthentifizierung

Ab Version 2023.1.0 können Sie den Authentifizierungstyp eines vorhandenen Benutzers in einen anderen ändern. So ändern Sie die Authentifizierung eines vorhandenen Benutzers:

1. Klicken Sie auf das Bearbeitungssymbol.
2. Wählen Sie den gewünschten Authentifizierungsmodus aus:
    - Wenn Sie zum Modus Operating System (Delegated) wechseln, müssen Sie nur den Benutzernamen (ohne Domäne) eingeben. Der Benutzer gibt bei der Anmeldung sein eigenes Kennwort ein. Ein vorhandenes, in RMT gespeichertes Kennwort wird gelöscht und kann nicht wiederhergestellt werden.
    - Wenn Sie in den Modus RMT (lokal) wechseln, müssen Sie einen Benutzernamen und ein Kennwort eingeben. Diese werden von RMT lokal gespeichert.
3. Bestätigen Sie die für den Benutzer ausgewählten Serverrollen.
4. Klicken Sie auf **Save**, um Ihre Änderungen zu speichern.

## Serverrollen in Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool verfügt über verschiedene Serverrollen, die Sie einem Benutzer zuweisen können, um ihm Berechtigungen zum Ausführen bestimmter Aufgaben zu erteilen.

Die folgende Tabelle listet die verfügbaren Rollen auf und was jede Rolle dem Benutzer erlaubt:

| Serverrollen | Rollenbeschreibung |
| --- | --- |
| Protokollpakete herunterladen | Herunterladen von Protokolldateien. |
| TDS-Dateien herunterladen | Herunterladen von **.tds**\-Dateien. |
| Chargeback-Berichte generieren | Erstellen von Chargeback-Berichten. |
| Server-/Umgebungsverwaltung | Berechtigungen zum Aktualisieren aller Konfigurationen. |
| Benutzerverwaltung | Erstellen und Bearbeiten von Benutzern. |
| Webhook-Verwaltung | Verwalten von Einstellungen für Slack-Benachrichtigungen. |

### Authentifizierungsprobleme beheben

Informationen zur Behebung von Problemen bei der Benutzeranmeldung und -authentifizierung finden Sie unter [Fehlerbehebung bei der Benutzerauthentifizierung](https://help.tableau.com/current/server-linux/de-de/rmt-troubleshoot-user-signin.htm).

## Andere Artikel in diesem Abschnitt