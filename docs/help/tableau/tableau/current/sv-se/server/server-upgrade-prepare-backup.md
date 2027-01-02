---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e8e31456e5d960e3afb8c5cd358c0c9014eced3b637b486243c67db9812ce59
title: Serveruppgradering – säkerhetskopiera Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74dae7236e2253ded9a6f68055a1e68d9dc9dd5316518716dce612388348b620
description: Back up Tableau Server before beginning an upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – säkerhetskopiera Tableau Server

Det rekommenderas _starkt_ att installationen av Tableau Server säkerhetskopieras innan uppgraderingen påbörjas. En säkerhetskopia som görs innan uppgraderingen påbörjas skapar data som behövs för att konfigurera en testversion av den uppgraderade miljön samt erbjuder även möjligheten att återställa om uppgraderingsprocessen misslyckas. Säkerhetskopiering är inte ett inkluderat steg under uppgraderingar, förutom när uppgraderingen inkluderar en mindre versionsuppgradering till PostGRES och då skapas en uppgradering endast för pg för intern användning under uppgraderingen.

**Obs!** 

- Vi rekommenderar att du inaktiverar prenumerationer och schemaläggning i din produktionsmiljö omedelbart innan du säkerhetskopierar och aktiverar om dem när säkerhetskopieringen är klar. Om du gör det kan du undvika att dina användare får dubbletter av prenumerationer och e-postmeddelanden när du återställer säkerhetskopian i testmiljön.
- Den fullständiga säkerhetskopieringen kan ta ett tag om du har en stor installation eller många extrakt.
- Alla ändringar som sker mellan det att du skapade säkerhetskopian och utförde uppgraderingen går förlorade eftersom de inte ingår i säkerhetskopian.
- [Ta bort filer som inte behövs](https://help.tableau.com/current/server/sv-se/maintenance_cleanup.htm).

Använd kommandot `tsm settings` för att säkerhetskopiera serverkonfigurationsdata.

När du använder kommandot `tsm maintenance backup` märks säkerhetskopian med det aktuella datumet:

tsm maintenance backup -f <backup\_file> -d

Mer information finns i avsnittet om [tsm maintenance backup](https://help.tableau.com/current/server/sv-se/cli_maintenance_tsm.htm#tsm).

Fortsätt till [Serveruppgradering – ladda ner installationsprogrammet](https://help.tableau.com/current/server/sv-se/server-upgrade-prepare-download-setup.htm).