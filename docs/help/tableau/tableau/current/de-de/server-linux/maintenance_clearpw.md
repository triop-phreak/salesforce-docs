---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1ca1d4a0df8768b09e1b107b748d0ac88558f06c90de61b9e793a7afb1b197e
title: Löschen der gespeicherten Kennwörter für Datenverbindungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ca74d7b0f2622a5b25ebcc688657fb6400b3f6b8567db6bed0f92e9c4a5a09d
description: Clear saved data connection passwords for all Tableau Server users.
---
[Zum Hauptinhalt springen](#main-content)

# Löschen der gespeicherten Kennwörter für Datenverbindungen

Wenn Sie als Serveradministrator Benutzern erlauben, Datenquellenkennwörter zu speichern, können Serverbenutzer ihre Datenquellenkennwörter über mehrere Besuche und Browser hinweg speichern, sodass sie nicht mehr bei jeder Verbindung zu einer Datenquelle aufgefordert werden, ihre Anmeldeinformationen einzugeben.

Sie können die Datenquellenkennwörter für alle Tableau Server-Benutzer zurücksetzen. Dadurch werden sie gezwungen, sich beim nächsten Besuch einer Ansicht, die eine Datenbankauthentifizierung erfordert, an den Datenquellen anzumelden. Serverbenutzer können ihre gespeicherten Datenverbindungskennwörter auf der Seite [Benutzereinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm) auf individueller Basis löschen.

### So löschen Sie gespeicherte Kennwörter für Datenverbindungen für alle Serverbenutzer:

1. Klicken Sie auf einem Einzel-Site-Server auf Einstellungen > Allgemein. Wählen Sie auf einem nicht standardmäßigen SiteßServer Alle Sites verwalten und klicken Sie dann Einstellungen > Allgemein.
    
    ![Registerkarte „Allgemein“ der Einstellungsseite der Tableau-Site.](/tableau/current/de-de/server-linux/de-de/Img/maintenance1a.png)
2. Klicken Sie unter "Gespeicherte Anmeldeinformationen" auf Alle gespeicherten Anmeldeinformationen löschen.
    
    ![Einstellungen für gespeicherte Anmeldeinformationen mit hervorgehobener Schaltfläche zum Löschen aller gespeicherten Anmeldeinformationen.](/tableau/current/de-de/server-linux/de-de/Img/maintenance5.png)