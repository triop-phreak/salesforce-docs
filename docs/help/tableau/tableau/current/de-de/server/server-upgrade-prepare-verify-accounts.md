---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7569a4252702a6cd6bc7ef94a1434a405d9c4536a3a35c034c657983ccb7012
title: Server-Upgrade – Überprüfen der Konten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/de-de/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a65d9c69bd56e52b78a1bba0fd34d19958f49a90d8d66e20c030bc0702d02905
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade – Überprüfen der Konten

Stellen Sie vor dem Upgrade von Tableau Server sicher, dass Sie über Kennwörter für zwei Konten verfügen:

- Ein Konto, das Mitglied der lokalen Administratorengruppe ist: Das Konto, das Sie zur Installation von Tableau Server verwenden, muss Mitglied der Gruppe der lokalen Administratoren sein.
- Dienstkonto "Ausführen als": Wenn Ihre Organisation Active Directory als Identitätsspeicher verwendet und/oder Tableau Server für die Verbindung mit Datenquellen in Active Directory konfiguriert hat, ist es eine bewährte Methode, die Anmeldeinformationen für das Dienstkonto "Ausführen als" bereitzuhalten.

Tableau Server Setup ändert die vorhandenen Verzeichnisberechtigungen während des Upgrade-Vorgangs nicht. Es ist jedoch Best Practice, alle nicht standardmäßigen Berechtigungskonfigurationen zu überprüfen, bevor Sie Setup ausführen:

- Wenn Sie Tableau Server auf einem nicht standardmäßigen Laufwerk installiert haben (Standard ist in der Regel `C:\Program Files`), stellen Sie sicher, dass die Berechtigungen für das Dienstkonto "Ausführen als" mit den erforderlichen Berechtigungen kompatibel sind, die unter [Installation an einem nicht standardmäßigen Speicherort](https://help.tableau.com/current/server/de-de/runas_confirm_read_ex.htm#Installi) angegeben sind.
- Wenn Sie über Bereichsberechtigungen für den Computer verfügen, auf dem Tableau Server ausgeführt wird, stellen Sie außerdem sicher, dass diese Berechtigungen mit den erforderlichen Verzeichnisberechtigungen in [Windows- Accounts und -Berechtigungen](https://help.tableau.com/current/server/de-de/security_windows_accounts_perms.htm) kompatibel sind.

Fahren Sie mit [Server-Upgrade –- Sichern von Tableau Server](https://help.tableau.com/current/server/de-de/server-upgrade-prepare-backup.htm) fort.