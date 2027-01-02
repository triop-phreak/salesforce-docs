---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b21b63c7d99d4f839e6d3b8424fbd89d471ae410ccc409266da4de991984ef86
title: Trafik till datakällor
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/adminview_datasources.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24d6a1a84d6ab714d5c7380193e8b6298108c8929640ecc92144b2da3d1e35a4
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[Hoppa till huvudinnehåll](#main-content)

# Trafik till datakällor

Med vyn Trafik till datakällor kan du se användning av datakällor på din Tableau Server\-installation. Det här kan hjälpa dig bestämma vilka datakällor som används mest och vilka som inte används lika ofta. Du kan filtrera den information du ser genom att välja datakälla, den åtgärd som vidtas på den datakällan och tidsintervall. Serveradministratörer kan ange platsen.

![Ett linjediagram som visar den dagliga totala användningen av datakällan under de senaste sju dagarna, med en topp på 35 användningar den 30 januari.](/tableau/next/sv-se/server/sv-se/Img/adminview_datasource.png)

En tidslinje överst i vyn visar dig hur datakällor används över ett tidsintervall du anger (standard är de senaste 7 dagarna):

- Vilken är den totala datakällsanvändningen per dag – det här visar total datakällsanvändning per dag, baserat på de filter du anger. För muspekaren över en punkt på raden för att se antalet. Välj punkten om du vill uppdatera andra delar av vyn utifrån urvalet.

Två stapeldiagram längst ned i vyn visar resultat som filtreras med filtret Minst interaktioner överst i vyn. Detta visar vilka datakällor som används mest, och vem som använder datakällorna oftast. Det är bara datakällor och användare med ett antal interaktioner som är större än eller lika med värdet för lägsta antal interaktioner som visas:

- Vilka datakällor används mest–Det här är en lista över de mest använda datakällorna. Precis som med andra delar av vyn begränsas informationen av de filter och urval du gör.
- Vem använder datakällor oftast–Det här visar de användare som använder datakällorna oftast. Detta påverkas av de filter och urval du gör.