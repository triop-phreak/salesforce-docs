---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10d9dfb4f920734612d55e684bac31e8c9e0673afa648a233a1e17f555f82c38
title: Gespeicherte Zugriffstoken erlauben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48fcb4d314dd0d8f51d3f5c90b0e5fed0cd6c6d58b3c05d98b4f7ea16ae96295
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[Zum Hauptinhalt springen](#main-content)

# Gespeicherte Zugriffstoken erlauben

Nachdem Sie Tableau Server für OAuth konfiguriert haben, können Sie Benutzern die Verwaltung Ihrer eigenen OAuth-Anmeldeinformationen erlauben. Alternativ können Sie beschließen, sie zentral zu verwalten. Wenn Sie Benutzern die Verwaltung ihrer eigenen Informationen erlauben wollen, müssen Sie Benutzerprofileinstellungen vom Server aus aktivieren.

**Hinweis:** Falls Sie Ihren Server noch nicht für die Aktivierung von OAuth-Datenverbindungen konfiguriert haben, lesen Sie die unten aufgeführten verwandten Themen.

**Hinweis**: Einmalig zu verwendende Aktualisierungstoken werden für OAuth-Verbindungen zu Tableau derzeit nicht unterstützt. In den meisten Fällen können Sie Ihren Identitätsanbieter (z. B. Okta oder Redshift IDC) so einrichten, dass er stattdessen rollierende Aktualisierungstoken verwendet. Weitere Informationen finden Sie in der OAuth-Dokumentation Ihres Anbieters.

1. Melden Sie sich bei Tableau Server als Server-Administrator an.
2. **Einzelne Site**: Klicken Sie auf Einstellungen > Allgemein.
    
    **Mehrere Sites**: Klicken Sie im Menü „Site“ auf **Alle Sites verwalten**, und klicken Sie dann auf Einstellungen > Allgemein.
3. Wählen Sie im Bereich Gespeicherte Anmeldeinformationen für Datenquellen Folgendes aus:
    
    - Benutzer Kennwörter für Datenquellen speichern lassen (dadurch erlauben Sie es Benutzern, ihre eigenen Anmeldedaten mit Datenquellen zu speichern).
    - Benutzer OAuth-Zugriffstoken für Datenquellen speichern lassen
    
    ![](/tableau/current/de-de/server-linux/de-de/Img/allow_saved_tokens.png)
4. Klicken Sie auf Speichern.

Nachdem Sie diese Kontrollkästchen markiert haben, wird Benutzern in ihren Profileinstellungen der Abschnitt Anmeldeinformationen verwalten angezeigt. Dort können Sie Zugriffstoken für OAuth-Datenverbindungen hinzufügen.

![](/tableau/current/de-de/server-linux/de-de/Img/allow_saved_tokens3.png)

## Anmeldeinformationen zentral verwalten

Alternativ können Server-Administratoren OAuth-Anmeldeinformationen zentral verwalten. Dies ist beispielsweise dann sinnvoll, wenn mehrere Benutzer mit den gleichen Daten arbeiten und Sie über ein eigenes Benutzerkonto für Ihren Datenanbieter verfügen.

Gehen Sie wie folgt vor, um Anmeldeinformationen zentral zu verwalten:

- Entfernen Sie die Markierungen in den Kontrollkästchen, die in dem vorangegangenen Vorgang beschrieben wurden.
- Bearbeiten Sie die Verbindungsinformationen, wenn Datenquellen veröffentlicht werden.
    
    Bei der Bearbeitung der Verbindung betten Sie Anmeldeinformationen ein, die ein OAuth-Zugriffstoken statt den Benutzernamen und das Kennwort einer Person verwenden.

Wenn die Einstellungen zum Speichern von Kennwörtern und Zugriffstoken nicht aktiviert sind, wird der Abschnitt „Anmeldeinformationen verwalten“ aus den Profileinstellungen des Benutzers ausgeschlossen.

## Siehe auch

[Einrichten von OAuth für Google](https://help.tableau.com/current/server-linux/de-de/config_oauth_google.htm)

[Ändern von OAuth für Salesforce.com zu "Gespeicherte Anmeldeinformationen"](https://help.tableau.com/current/server-linux/de-de/config_oauth_sfdc.htm)

[Konfigurieren von OAuth für Snowflake-Verbindungen in Tableau Server](https://help.tableau.com/current/server-linux/de-de/config_oauth_snowflake.htm)

[Einrichten von OAuth für Intuit QuickBooks Online](https://help.tableau.com/current/server-linux/de-de/config_oauth_qbo.htm)