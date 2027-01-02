---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 482ae1316f669d0a2e3642eb15fb96a6f22f6fb2dc0b4d2f6d5f050888d77e65
title: Löschen der gespeicherten Kennwörter für Datenverbindungen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f548208e1d064ec1ed11ebba009254fb3129300a6f9c9a6aa5ddfdf7ef6c9ca4
description: Clear saved data connection passwords for all Tableau Server users.
---
[Zum Hauptinhalt springen](#main-content)

# Löschen der gespeicherten Kennwörter für Datenverbindungen

Wenn Sie als Serveradministrator Benutzern erlauben, Datenquellenkennwörter zu speichern, können Serverbenutzer ihre Datenquellenkennwörter über mehrere Besuche und Browser hinweg speichern, sodass sie nicht mehr bei jeder Verbindung zu einer Datenquelle aufgefordert werden, ihre Anmeldeinformationen einzugeben.

Sie können die Datenquellenkennwörter für alle Tableau Server-Benutzer zurücksetzen. Dadurch werden sie gezwungen, sich beim nächsten Besuch einer Ansicht, die eine Datenbankauthentifizierung erfordert, an den Datenquellen anzumelden. Serverbenutzer können ihre gespeicherten Datenverbindungskennwörter auf der Seite [Benutzereinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm) auf individueller Basis löschen.

### So löschen Sie gespeicherte Kennwörter für Datenverbindungen für alle Serverbenutzer:

1. Klicken Sie auf einem Einzel-Site-Server auf Einstellungen > Allgemein. Wählen Sie auf einem nicht standardmäßigen SiteßServer Alle Sites verwalten und klicken Sie dann Einstellungen > Allgemein.
    
    ![Registerkarte „Allgemein“ der Einstellungsseite der Tableau-Site.](/tableau/next/de-de/server/de-de/Img/maintenance1a.png)
2. Klicken Sie unter "Gespeicherte Anmeldeinformationen" auf Alle gespeicherten Anmeldeinformationen löschen.
    
    ![Einstellungen für gespeicherte Anmeldeinformationen mit hervorgehobener Schaltfläche zum Löschen aller gespeicherten Anmeldeinformationen.](/tableau/next/de-de/server/de-de/Img/maintenance5.png)