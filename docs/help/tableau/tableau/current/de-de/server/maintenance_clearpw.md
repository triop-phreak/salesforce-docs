---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13834c4c643175d2a4c46570b2ae7d9fa06a916866fb39eacbe9458f27fb0898
title: Löschen der gespeicherten Kennwörter für Datenverbindungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/de-de/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f53cba9f72f5676dff1be7277164f5c95af242df3e41b096c91e9ab0a545a94
description: Clear saved data connection passwords for all Tableau Server users.
---
[Zum Hauptinhalt springen](#main-content)

# Löschen der gespeicherten Kennwörter für Datenverbindungen

Wenn Sie als Serveradministrator Benutzern erlauben, Datenquellenkennwörter zu speichern, können Serverbenutzer ihre Datenquellenkennwörter über mehrere Besuche und Browser hinweg speichern, sodass sie nicht mehr bei jeder Verbindung zu einer Datenquelle aufgefordert werden, ihre Anmeldeinformationen einzugeben.

Sie können die Datenquellenkennwörter für alle Tableau Server-Benutzer zurücksetzen. Dadurch werden sie gezwungen, sich beim nächsten Besuch einer Ansicht, die eine Datenbankauthentifizierung erfordert, an den Datenquellen anzumelden. Serverbenutzer können ihre gespeicherten Datenverbindungskennwörter auf der Seite [Benutzereinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm) auf individueller Basis löschen.

### So löschen Sie gespeicherte Kennwörter für Datenverbindungen für alle Serverbenutzer:

1. Klicken Sie auf einem Einzel-Site-Server auf Einstellungen > Allgemein. Wählen Sie auf einem nicht standardmäßigen SiteßServer Alle Sites verwalten und klicken Sie dann Einstellungen > Allgemein.
    
    ![Registerkarte „Allgemein“ der Einstellungsseite der Tableau-Site.](/tableau/current/de-de/server/de-de/Img/maintenance1a.png)
2. Klicken Sie unter "Gespeicherte Anmeldeinformationen" auf Alle gespeicherten Anmeldeinformationen löschen.
    
    ![Einstellungen für gespeicherte Anmeldeinformationen mit hervorgehobener Schaltfläche zum Löschen aller gespeicherten Anmeldeinformationen.](/tableau/current/de-de/server/de-de/Img/maintenance5.png)