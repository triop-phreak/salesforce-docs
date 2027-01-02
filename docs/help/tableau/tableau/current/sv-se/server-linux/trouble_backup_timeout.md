---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d51adf890c55e7be8aefba53c1ed5ce915d6e0f46aedc3a269d27d76ed247050
title: Felsöka säkerhetskopiering av Tableau Services Manager (TSM)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbdc72d364b74fd3d87330547545dcf949e11091a9815f3c3e3bd15227f2dd65
description: Troubleshoot TSM backup failures on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka säkerhetskopiering av Tableau Services Manager (TSM)

## Säkerhetskopieringen startar inte eftersom tjänster inte startar

När du säkerhetskopierar Tableau Server är ett av de första stegen att bekräfta att de grundläggande tjänsterna är igång och att starta dem om de inte är igång. Om det inte går att starta tjänsterna:

- Aktiv lagringsplats
- Fillagring
- Klusterstyrenhet

Försök att säkerhetskopiera Tableau Server misslyckas och får följande felmeddelande:

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

För att säkerhetskopiera Tableau Server ska du kontrollera att det går att starta dessa processer.