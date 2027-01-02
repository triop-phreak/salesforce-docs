---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae0d1416efa8e5246477b58da8f00d8be0e8495d5824b185f5a2f38a54761d22
title: Kapacitetsplanering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/v0.0/blueprint/sv-se/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67c2217867e8d83180aa2dc4306af8baa3508d6795c4279bb0feea2003513184
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[Hoppa till huvudinnehåll](#main-content)

# Kapacitetsplanering

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Obs! Detta ämne gäller enbart Tableau Server.

För att säkerställa optimal Tableau Server-prestanda och tillräcklig kapacitet för att hantera ökade arbetsbelastningar måste du planera för tillväxt. Genom kapacitetsplanering kan du skala din infrastruktur och säkerställa att tillräcklig överkapacitet bibehålls i takt med ökad användning av analys och ett snabbt införande i organisationen. Det minskar även risken för resurstvister och konflikter gällande delade resurser. Prestandadata, scheman för användarintroduktion och resultat av belastningstester används för att fastställa framtida storlekskrav på server och kapacitetsplan.

Faktorer som kan påverka kapacitetsplaneringen:

- En nyligen släppt uppsättning datakällor tillsammans med en instrumentpanel som ådrar sig intresse från hela företaget.
- Ökat kunnande och användning av analys som blir en naturlig del i företagets dagliga drift.
- Nya funktioner släpps för plattformen vilket allmänt kan öka användarinteraktioner.
- Ändring av underliggande datastrategi som driver dessa dashboards, i form av bland annat volym, komplexitet, ändrad datateknologi, användarsäkerhet osv.

För att fylla i tabellen nedan behöver du aggregera antal användare från fliken [Tableau-användare](https://help.tableau.com/v0.0/blueprint/sv-se/bp_users.htm) i [Tableau Blueprint Planner (Tableau Blueprint-planeraren)](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx).

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>År 1*</p></th><th><p>År 2</p></th><th><p>År 3</p></th></tr></thead><tbody><tr><td><p>Totalt antal användare</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Noder</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Totalt antal kärnor</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

Obs! Beroende på antal användare och introduktionstakt kan du överväga sexmånaders, kvartalsvisa eller månatliga intervall.