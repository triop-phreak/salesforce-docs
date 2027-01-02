---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c82ddacdeab55e27b83e47bce1acef772ba636890499893758ba06e0239f44bb
title: Så fungerar impersonering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/impers_how.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54ebe801d0bd99e1e97c8755a4b9b0c6904002b6b703168c4642ca2389dd870d
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Så fungerar impersonering

Här följer en illustration av hur impersonering av databasanvändare fungerar:

![Ett diagram som visar hur Tableau Server och SQL Server interagerar för att imitera arbetsboksanvändare.](/tableau/next/sv-se/server/sv-se/Img/impersonate.png)

I illustrationen ovan är Lena Larsson (MyCo\\llarsson) en försäljningsrepresentant på västkusten och Henry Wilson (MyCo\\hwilson) täcker östkusten.Kontobehörigheterna för Lenas konto i SQL Server-databasen, MyCo\\llarsson, ger henne bara tillgång till data om västkusten.Henrys konto, MyCo\\hwilson, kan bara komma åt data för östkusten.

En vy har skapats som visar data för hela landet.Den har en liveanslutning till en SQL Server-databas.Båda användarna loggar in på Tableau Server och klickar på vyn.Tableau Server ansluter till SQL Server med ett databaskonto med behörigheten IMPERSONERA för varje användares databaskonto.Det här kontot agerar på uppdrag av varje användares databaskonto.

När vyn visas begränsas den av varje användares individuella databasbehörigheter: Lena ser endast försäljningsdata för västkusten med Henry endast ser data för östkusten.

**Obs!**Tableau Bridge har inte stöd för SQL-impersonering med inledande SQL.