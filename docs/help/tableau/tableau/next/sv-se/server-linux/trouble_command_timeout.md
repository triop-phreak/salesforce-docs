---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e577936ea68e40234b4070cceaea644cf51cd380f3a1dcd7f28eb88605346023
title: Tableau Services Manager (TSM) timeout-kommando
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3dd48cd696058fb3e31fee4d4eb151ee795136f82744a09af2b9d35b7e768349
description: Understand TSM command timeouts caused by repository failover.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Services Manager (TSM) timeout-kommando

När Tableau Server är konfigurerad med lagring i två instanser och omkoppling till säkerhetskopiering av lagringsplatsen sker, försöker TSM starta om den ursprungliga lagringsplatsen så den blir tillgänglig som en säkerhetskopia. Om detta inte kan göras av någon anledning, kan efterföljande TSM-kommandon misslyckas på grund av timeout medan du väntar på att den ursprungliga lagringsplatsen ska återställas.

Kommandon som kan påverkas omfattar:

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

Om något av dessa kommandon misslyckas och du har en lagringsplats som inte återställs, ta bort den från server-topologin, tillämpa väntande ändringar och lägg sedan till den igen.