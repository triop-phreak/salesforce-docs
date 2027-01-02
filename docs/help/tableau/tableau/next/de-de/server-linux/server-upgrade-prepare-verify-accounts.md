---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c41502abbe642a2e26886ea834174e51fc28412c7472b0e041b9474c33aa2221
title: Server-Upgrade – Überprüfen der Konten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 016054a232ce107b5e66a1e82fa654e257fbf6b5eee1b3d31923caed019f7272
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade – Überprüfen der Konten

Stellen Sie vor dem Upgrade von Tableau Server sicher, dass das Konto, das Sie zum Ausführen von Tableau Server Setup verwenden, über `sudo`\-Zugriff verfügt.

Wenn Ihre Organisation einen externen Identitätsspeicher (LDAP oder Active Directory) verwendet, ist es Best Practice, die Anmeldeinformationen oder die Keytab-Datei für das Konto zur Hand zu haben, das zum Binden mit LDAP verwendet wird.

Fahren Sie mit [Server-Upgrade –- Sichern von Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/server-upgrade-prepare-backup.htm) fort.