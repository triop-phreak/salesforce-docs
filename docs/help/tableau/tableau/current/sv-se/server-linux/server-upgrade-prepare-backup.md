---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7de92a5ae0069b12f6febbbeb8198c93e945f62007d7f5e6e90b6ecc555111d
title: Serveruppgradering – säkerhetskopiera Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03ffb7497d05c69e2b9f60b3cc35396f46b030eba74ff2381a74297b6f2a23a6
description: Back up Tableau Server before beginning an upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – säkerhetskopiera Tableau Server

Det rekommenderas _starkt_ att installationen av Tableau Server säkerhetskopieras innan uppgraderingen påbörjas. En säkerhetskopia som görs innan uppgraderingen påbörjas skapar data som behövs för att konfigurera en testversion av den uppgraderade miljön samt erbjuder även möjligheten att återställa om uppgraderingsprocessen misslyckas. Säkerhetskopiering är inte ett inkluderat steg under uppgraderingar, förutom när uppgraderingen inkluderar en mindre versionsuppgradering till PostGRES och då skapas en uppgradering endast för pg för intern användning under uppgraderingen.

**Obs!** 

- Vi rekommenderar att du inaktiverar prenumerationer och schemaläggning i din produktionsmiljö omedelbart innan du säkerhetskopierar och aktiverar om dem när säkerhetskopieringen är klar. Om du gör det kan du undvika att dina användare får dubbletter av prenumerationer och e-postmeddelanden när du återställer säkerhetskopian i testmiljön.
- Den fullständiga säkerhetskopieringen kan ta ett tag om du har en stor installation eller många extrakt.
- Alla ändringar som sker mellan det att du skapade säkerhetskopian och utförde uppgraderingen går förlorade eftersom de inte ingår i säkerhetskopian.
- [Ta bort filer som inte behövs](https://help.tableau.com/current/server-linux/sv-se/maintenance_cleanup.htm).

Använd kommandot `tsm settings` för att säkerhetskopiera serverkonfigurationsdata.

När du använder kommandot `tsm maintenance backup` märks säkerhetskopian med det aktuella datumet:

tsm maintenance backup -f <backup\_file> -d

Mer information finns i avsnittet om [tsm maintenance backup](https://help.tableau.com/current/server-linux/sv-se/cli_maintenance_tsm.htm#tsm).

Fortsätt till [Serveruppgradering – ladda ner installationsprogrammet](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-prepare-download-setup.htm).