---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d171397e75ea90a0cf0ff63bacec461af651688644b72e537efe714af53180f
title: Server-Upgrade – Überprüfen der Konten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39ef65d9074faf990cda57bcde4b227c773c248bd7e691d84870f43b0de70784
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade – Überprüfen der Konten

Stellen Sie vor dem Upgrade von Tableau Server sicher, dass Sie über Kennwörter für zwei Konten verfügen:

- Ein Konto, das Mitglied der lokalen Administratorengruppe ist: Das Konto, das Sie zur Installation von Tableau Server verwenden, muss Mitglied der Gruppe der lokalen Administratoren sein.
- Dienstkonto "Ausführen als": Wenn Ihre Organisation Active Directory als Identitätsspeicher verwendet und/oder Tableau Server für die Verbindung mit Datenquellen in Active Directory konfiguriert hat, ist es eine bewährte Methode, die Anmeldeinformationen für das Dienstkonto "Ausführen als" bereitzuhalten.

Tableau Server Setup ändert die vorhandenen Verzeichnisberechtigungen während des Upgrade-Vorgangs nicht. Es ist jedoch Best Practice, alle nicht standardmäßigen Berechtigungskonfigurationen zu überprüfen, bevor Sie Setup ausführen:

- Wenn Sie Tableau Server auf einem nicht standardmäßigen Laufwerk installiert haben (Standard ist in der Regel `C:\Program Files`), stellen Sie sicher, dass die Berechtigungen für das Dienstkonto "Ausführen als" mit den erforderlichen Berechtigungen kompatibel sind, die unter [Installation an einem nicht standardmäßigen Speicherort](https://help.tableau.com/v0.0/server/de-de/runas_confirm_read_ex.htm#Installi) angegeben sind.
- Wenn Sie über Bereichsberechtigungen für den Computer verfügen, auf dem Tableau Server ausgeführt wird, stellen Sie außerdem sicher, dass diese Berechtigungen mit den erforderlichen Verzeichnisberechtigungen in [Windows- Accounts und -Berechtigungen](https://help.tableau.com/v0.0/server/de-de/security_windows_accounts_perms.htm) kompatibel sind.

Fahren Sie mit [Server-Upgrade –- Sichern von Tableau Server](https://help.tableau.com/v0.0/server/de-de/server-upgrade-prepare-backup.htm) fort.