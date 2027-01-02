---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e53236b4154bc83c87661d882ed3a30e8f362daeb68b48a82d6e1d1895a1acc
title: Server-Upgrade – Überprüfen der Konten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37a671fc1368649e335cce4de456f90f29b80c78555825d3e44a09e2084b5b95
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade – Überprüfen der Konten

Stellen Sie vor dem Upgrade von Tableau Server sicher, dass das Konto, das Sie zum Ausführen von Tableau Server Setup verwenden, über `sudo`\-Zugriff verfügt.

Wenn Ihre Organisation einen externen Identitätsspeicher (LDAP oder Active Directory) verwendet, ist es Best Practice, die Anmeldeinformationen oder die Keytab-Datei für das Konto zur Hand zu haben, das zum Binden mit LDAP verwendet wird.

Fahren Sie mit [Server-Upgrade –- Sichern von Tableau Server](https://help.tableau.com/current/server-linux/de-de/server-upgrade-prepare-backup.htm) fort.