---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff8b64b637386e2490f5882d80d390063c2580de124cb1f30fdb38badcf3392f
title: Så fungerar impersonering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/impers_how.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3004f6db91a4c5b29b23ebefe016cf5d132a7ce1e46dd011fb1ed4d90ea31b2c
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Så fungerar impersonering

Här följer en illustration av hur impersonering av databasanvändare fungerar:

![Ett diagram som visar hur Tableau Server och SQL Server interagerar för att imitera arbetsboksanvändare.](/tableau/current/sv-se/server-linux/sv-se/Img/impersonate.png)

I illustrationen ovan är Lena Larsson (MyCo\\llarsson) en försäljningsrepresentant på västkusten och Henry Wilson (MyCo\\hwilson) täcker östkusten.Kontobehörigheterna för Lenas konto i SQL Server-databasen, MyCo\\llarsson, ger henne bara tillgång till data om västkusten.Henrys konto, MyCo\\hwilson, kan bara komma åt data för östkusten.

En vy har skapats som visar data för hela landet.Den har en liveanslutning till en SQL Server-databas.Båda användarna loggar in på Tableau Server och klickar på vyn.Tableau Server ansluter till SQL Server med ett databaskonto med behörigheten IMPERSONERA för varje användares databaskonto.Det här kontot agerar på uppdrag av varje användares databaskonto.

När vyn visas begränsas den av varje användares individuella databasbehörigheter: Lena ser endast försäljningsdata för västkusten med Henry endast ser data för östkusten.

**Obs!**Tableau Bridge har inte stöd för SQL-impersonering med inledande SQL.