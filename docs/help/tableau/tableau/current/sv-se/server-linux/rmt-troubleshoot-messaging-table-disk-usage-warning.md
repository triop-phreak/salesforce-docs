---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f22fed9b76d226259f5dccf50e2357bdfaf79fb7de5a55835acfd0202cf523f
title: Diskanvändningsvarningar för tabeller med felsökningsmeddelanden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15c17dfb2f21c88464ac813db34f00ecca842fae6a45c3e386c62fe248370ba6
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Diskanvändningsvarningar för tabeller med felsökningsmeddelanden

I sällsynta situationer kan en varning för diskutrymmesanvändning visas på kommandoraden efter att kommandot `rmtadmin status` har körts:

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

Ett meddelande visas när diskutrymmet når eller överskrider varningströskeln på 4 GB.

Databasen rensar vanligtvis bort onödiga tabeller automatiskt, men om den här varningen visas kan du göra följande för att ta bort tabeller manuellt:

1. Stoppa RMT Server:
    
    rmtadmin stop
2. Starta databastjänsten:
    
    rmtadmin start --db
3. Ta bort de onödiga tabellerna:
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Starta RMT Server:
    
    rmtadmin start

## Vem kan göra detta?

Du måste vara Resource Monitoring Tool\-administratör för att köra de nödvändiga kommandona.