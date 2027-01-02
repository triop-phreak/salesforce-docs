---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89c9f3260170e9b573be33037d50d0c2b0dbbeb9d02dbf3ed83cdb5cf6dadf59
title: Staplade markeringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0abe3d63f6d483a43be4161298cfb85d999d56a1857c3b419b0a75503eb93cd
description: Understand how marks are stacked along a numeric axis.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Staplade markeringar

Att stapla markeringar är relevant när datavyn innehåller numeriska axlar. Det vill säga att minst ett mätvärde har placerats på hyllorna Rader eller Kolumner. När markeringar staplas ritas de kumulativt längs en axel. När markeringar inte staplas ritas de oberoende längs en axel. Det vill säga att de överlappar varandra.

Att stapla markeringar är särskilt användbart för stapeldiagram. Det är därför som Tableau automatiskt placerar staplar ovanpå varandra. Du kanske upptäcker att staplade markeringar också är användbara för andra markeringar såsom linjer.

Du kan kontrollera om markeringar staplas eller överlappas i en given vy genom att välja menyalternativet Analys > Staplade markeringar.

Du kan antingen låta Tableau automatiskt välja om markeringar ska staplas eller ange Aktivera eller Inaktivera. Standardinställningen är Automatiskt. I automatiskt läge visar menyn Staplade markeringar om staplade markeringar är aktiverade eller inaktiverade.

Att välja Aktivera eller Inaktivera på menyn Staplade markeringar växlar till manuellt läge. Ditt val kvarstår under alla ändringar som görs i vyn.

Följande exempel illustrerar att stapla markeringar.

## Exempel: Stapla staplar

Betrakta vyn med staplade staplar som visas nedan. Den skapades genom att placera en dimension på hyllan Kolumner, ett mätvärde på hyllan Rader och att färgkoda data med en dimension (det vill säga att ta bort en dimension i Färg på kortet Markeringar).

![Ett staplat stapeldiagram över vinst efter kundsegment och sändningstyp.](/tableau/current/sv-se/public/desktop/sv-se/Img/stackmarks_4.png)

## Exempel: Stapla linjer

Ha datavyn som visas nedan i åtanke. Den skapades genom att placera en datumdimension på hyllan Kolumner, ett mätvärde på hyllan Rader och att färgkoda data med en dimension (det vill säga att ta bort en dimension i Färg på kortet Markeringar). Då markeringstypen är en linje staplas markeringarna inte automatiskt. De ritas istället oberoende av den horisontella axeln.

![Ett linjediagram över vinst per kundsegment.](/tableau/current/sv-se/public/desktop/sv-se/Img/stackmarks_2.png)