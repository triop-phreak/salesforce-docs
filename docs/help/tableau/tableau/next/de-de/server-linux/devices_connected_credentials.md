---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 835c12c79540523d0b4cd074b5154282f2a74c89c9c5364941cce1337d1742a2
title: Deaktivieren der automatischen Client-Authentifizierung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99c061abf486b3cf3318d73fb51b7c8525601ce3a435442a8f80740c0f69fe8d
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Deaktivieren der automatischen Client-Authentifizierung

Wenn sich Tableau-Clients (z. B. Tableau Desktop, Tableau Mobile, Tableau Prep Builder) und persönliche Zugangstoken (PAT) erfolgreich bei Tableau Server angemeldet haben, werden sie in Zukunft automatisch authentifiziert. Sowohl verbundene Clientsitzungen als auch PATs werden von -Aktualisierungstoken verwaltet.

Standardmäßig werden alle -Aktualisierungstoken nach einem Jahr zurückgesetzt. Falls ein Aktualisierungstoken 14 Tage lang nicht verwendet wurde, läuft es ab. Als Serveradministrator können Sie diese Werte durch Anpassen der Optionen `refresh_token.absolute_expiry_in_seconds` und `refresh_token.idle_expiry_in_seconds` ändern. Siehe [tsm configuration set-Optionen](https://help.tableau.com/v0.0/server-linux/de-de/cli_configuration-set_tsm.htm).

Als Tableau Server-Administrator können Sie auch die automatische -Authentifizierung für verbundene Clients deaktivieren. In diesem Fall wird der Ablauf der Sitzung ausschließlich durch das Tableau Server-Sitzungsverhalten gesteuert, das Webdokumenterstellungssitzungen verwaltet. Siehe [9.Überprüfen der konfigurierten Sitzungsdauer](https://help.tableau.com/v0.0/server-linux/de-de/security_harden.htm#9.). Webdokumenterstellungssitzungen werden nicht als „verbundener Client“ betrachtet, und sie verwenden keine -Aktualisierungstoken.

Gehen Sie wie folgt vor, um sofort die Verbindung verbundener Clients mit Tableau Server zu trennen und für Benutzer die Anmeldung bei jeder Verbindung erforderlich zu machen:

1. Melden Sie sich bei Tableau Server als Serveradministrator an.
2. Klicken Sie im Menü "Site" auf die Option Alle Sites verwalten und dann auf Einstellungen > Allgemein.
3. Deaktivieren Sie unter Verbundene Clients das Kontrollkästchen Clients automatisch mit Tableau Server verbinden lassen.
4. Klicken Sie oben auf der Seite auf Speichern.

**Hinweis:** Diese oben beschriebene Einstellung gilt nur für verbundene Clients und hat keinen Einfluss auf die Erstellung und Einlösung von PATs.