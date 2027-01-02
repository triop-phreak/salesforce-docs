---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ad84e47d6a3ea7be9648b46e4b2ba941db06fc882de44245fab399c20bc96f1
title: Trafik till datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78783c122b462d8b920e13f12e75723fa30d882d67bbac9017fe666e492c179c
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[Hoppa till huvudinnehåll](#main-content)

# Trafik till datakällor

Med vyn Trafik till datakällor kan du se användning av datakällor på din Tableau Server\-installation. Det här kan hjälpa dig bestämma vilka datakällor som används mest och vilka som inte används lika ofta. Du kan filtrera den information du ser genom att välja datakälla, den åtgärd som vidtas på den datakällan och tidsintervall. Serveradministratörer kan ange platsen.

![Ett linjediagram som visar den dagliga totala användningen av datakällan under de senaste sju dagarna, med en topp på 35 användningar den 30 januari.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_datasource.png)

En tidslinje överst i vyn visar dig hur datakällor används över ett tidsintervall du anger (standard är de senaste 7 dagarna):

- Vilken är den totala datakällsanvändningen per dag – det här visar total datakällsanvändning per dag, baserat på de filter du anger. För muspekaren över en punkt på raden för att se antalet. Välj punkten om du vill uppdatera andra delar av vyn utifrån urvalet.

Två stapeldiagram längst ned i vyn visar resultat som filtreras med filtret Minst interaktioner överst i vyn. Detta visar vilka datakällor som används mest, och vem som använder datakällorna oftast. Det är bara datakällor och användare med ett antal interaktioner som är större än eller lika med värdet för lägsta antal interaktioner som visas:

- Vilka datakällor används mest–Det här är en lista över de mest använda datakällorna. Precis som med andra delar av vyn begränsas informationen av de filter och urval du gör.
- Vem använder datakällor oftast–Det här visar de användare som använder datakällorna oftast. Detta påverkas av de filter och urval du gör.