---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f9f435f1941c3b125f2460f6f10921535e21628498c11df5fbb828f685006cf
title: Hantera routningsregler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/sv-se/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b74b939d58db28c09e2a092c0ecb0c1ae1b46cf6963a61e9dc99f1131b02d021
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera routningsregler

Routningsregler avgör vilken Tableau Bridge-pool som hanterar trafik för specifika domäner och på valfri basis vilket Tableau-projekt den tillhör.

**Obs!** Routningsregler ersätter godkännandelistan för privata nätverk och tillhandahåller domän- och projektbaserad routning.Befintliga poster i godkännandelistan blir **Tillåt**\-routningsregler som tilldelas samma pooler, så du behöver inte skapa dem igen.

## Förutsättningar

- Skapa minst en icke-standardpool innan du skapar en Tillåt-regel.
- Identifiera måldomänerna (till exempel myco.com, \*.myco.com, 172.16.0.0).

**Obs!** Tableau-ägda domäner som \*.tableau.com stöds inte.

## Regelvillkor

Varje routningsregel består av tre konfigurerbara parametrar:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Villkor</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beskrivning</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Obligatoriskt</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Regeltyp</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tillåt</b> dirigerar matchande trafik till en viss pool.<b>Blockera</b> förhindrar att Bridge dirigerar trafik som matchar regeln.Blockeringsregler tilldelas ingen pool.Reglerna måste vara unika.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ja</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domän</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domännamnet eller IP-adressen som regeln gäller för.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ja</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Projekt</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ett eller flera Tableau-projekt (inklusive kapslade underprojekt) som regeln ska omfatta.Om du lämnar fältet tomt tillämpas regeln på alla projekt inom domänen.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Valfritt</p></td></tr></tbody></table>

**Obs!** Varje regelkombination måste vara unik.Villkor på projektnivå gäller endast för resurser som publiceras från Tableau Desktop eller Tableau Prep.Webbredigerat innehåll utvärderas endast efter domän.

## Pooler och routningsregler

Bridge-pooler distribuerar livefrågor och extraktuppdateringar till de Bridge-klienter som tilldelats dem.Routningsregler avgör vilken pool en viss fråga ska gå till: när en fråga matchar en regels domän (och projekt, om det angetts), dirigerar Bridge om den till den regelns pool i stället för att använda standardpoolen.

**Obs!** Skapa målpooler innan du konfigurerar routningsregler.En **Tillåt**\-regel kräver minst en icke-standardpool för att ta emot trafik.

## Skapa en routningsregel

1. Från sidan **Inställningar** för din plats går du till avsnittet **Routningsregler**.
2. Klicka på **\+ Lägg till routningsregel**.
3. Under **Regeltyp** väljer du **Tillåt** eller **Blockera**.
4. Under **Regelinformation** anger du den domän som regeln matchar i Domän.
5. (Valfritt) Under **Projekt** väljer du ett eller flera projekt som regeln ska gälla för.Använd sökrutan eller utöka ett projekt och välj specifika underprojekt eller mappar.
    
    Om du vill tillämpa regeln på domänen oavsett projekt lämnar du **Projekt** tomt.
6. Om du har valt **Tillåt** väljer du den **pool** som hanterar matchande trafik.
7. Klicka på **Spara**.

Om en ny regel är en dubblett av en befintlig regel sparas den inte.En varningsikon visas för regeln tills den görs unik.

![](/tableau/current/sv-se/online/sv-se/Img/routing_rule_441x449.png)

**Obs!** Projektbaserade villkor gäller för närvarande endast för Bridge-anslutna resurser som publiceras från Tableau Desktop eller Prep.Innehåll som publiceras via webbredigering kan endast filtreras efter domän, eftersom projektinformationen inte är tillgänglig för webbredigerade resurser när en regel utvärderas.

## Redigera en routningsregel

1.Leta upp regeln du vill ändra i tabellen **Routningsregler**.

2.Klicka på redigeringsikonen i kolumnen **Åtgärder**.

3.Uppdatera regeltypen, domänen, projektvalet eller poolen och klicka sedan på **Spara**.

Om den redigerade regeln är en dubblett av en befintlig regel kan du inte spara den.Varningsikonen fortsätter att visas tills du gör regeln unik.

## Ta bort en routningsregel

Klicka på borttagningsikonen som visas bredvid regeln i kolumnen **Åtgärder**.Du kan inte återställa borttagna regler.Trafiken följer automatiskt nästa matchningsregel eller dirigeras till standardpoolen.

**Obs!** Blockeringsregler gäller för hela platsen.Det går inte att blockera en domän för endast en delmängd av projekt.

## Visa och ordna routningsregler

Använd listrutan **Visa efter** ovanför tabellen med routningsregler för att gruppera reglerna på ett annat sätt.Gruppera regler efter:

- **Routningsregler:** Visar en rad per regel och är standardvyn.
- **Domäner:** Grupperar reglerna efter domän och visar antalet regler för varje domän samt en genväg för att lägga till ytterligare en regel i den domänen.
- **Pooler:** Grupperar regler efter den pool som de dirigerar till.
- **Regeltyp:** Grupperar regler efter **Tillåt** eller **Blockera**.

Om en regel innehåller flera projekt klickar du på ikonen ⓘ bredvid regeln för att visa hela listan över projekt (och underprojekt) som den gäller för.En varningsikon i kolumnen **Status** anger att regeln behöver åtgärdas.En varningsikon visas till exempel om ett projekt som regeln refererar till har tagits bort från din plats.Redigera regeln och uppdatera vyn eller ta bort det berörda projektet.

## Migrera från godkännandelistan för privata nätverk

Routningsregler ersätter godkännandelistan för privata nätverksdomäner. Om du använde godkännandelistan för att mappa domäner till pooler blir dina befintliga poster automatiskt **Tillåt**\-routningsregler som pekar till samma pooler.Du behöver inte återskapa posterna.

**Standardpoolen** förblir tillgänglig efter migreringen för bakåtkompatibilitetens skull, men den bör inte längre användas för att hantera routning.För bättre kontroll kan du skapa dedikerade pooler och använda routningsregler för att mappa dem till domäner och, om du vill, projekt.

## Så här fastställs projektbaserad routning

När en routningsregel omfattar ett projektvillkor utvärderar Bridge projektet som innehåller den efterfrågade datakällan eller virtuella anslutningen.Bridge utvärderar inte projektet som innehåller arbetsboken eller flödet som använder anslutningen.I de flesta fall är projekten desamma.De kan till exempel skilja sig åt när en datakälla tillhör ett projekt men arbetsböcker i andra projekt använder den.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Innehållstyp</td><td style="font-weight: bold;">Projekt som används för dirigering</td></tr><tr><td>Extraktuppdatering av publicerade datakällor (PDS) eller virtuella anslutningar (VConns)</td><td>Projekt med publicerad datakälla eller virtuell anslutning</td></tr><tr><td>Arbetsbok med en liveanslutning till en publicerad datakälla</td><td>Projekt med publicerad datakälla</td></tr><tr><td>Arbetsbok på virtuell anslutning (live)</td><td>Projekt med virtuell anslutning</td></tr><tr><td>Arbetsbok → direkt databas/fil (EDS)</td><td>Arbetsboksprojekt</td></tr><tr><td>Flöde på publicerad datakälla (live)</td><td>PDS-projekt</td></tr><tr><td>Flöde på virtuell anslutning (live)</td><td>VConn-projekt</td></tr><tr><td>Flöde → direkt databas/fil</td><td>Flödesprojekt</td></tr><tr><td>Publicerad datakälla med en liveanslutning till en virtuell anslutning</td><td>VConn-projekt</td></tr><tr><td>Komponerbar datakälla (ingår inte i den första versionen) – publicerad datakälla 2 på publicerad datakälla 1 (live)</td><td>Projekt med publicerad datakälla 1</td></tr><tr><td>Arbetsbok på komponerbar datakälla (publicerad datakälla 2 på publicerad datakälla 1 (live))</td><td>PDS1-projekt</td></tr><tr><td>Flöde på komponerbar datakälla</td><td>Stöds inte</td></tr></tbody></table>

## Påverkan på delade datakällor

Om en datakälla i ett delat eller centralt projekt (till exempel ”BITeam”) används av arbetsböcker i en annan avdelnings projekt (till exempel ”Ekonomi”) så dirigeras frågor mot den datakällan baserat på den delade datakällans projekt.Om du vill dirigera frågor från olika avdelningar till olika pooler kan du publicera en kopia av datakällan i varje avdelnings projekt istället för att dela en datakälla mellan projekt.

## Begränsningar

- Routningsregler har inte stöd för komponerbara datakällor.Routningsbeteendet för en arbetsbok som bygger på en komponerbar datakälla är odefinierat.
- För webbredigerat innehåll matchar routningsregler endast efter domän.Projektbaserade villkor är inte tillgängliga.(se [Obs!](#Note:)).
- Massredigering av flera routningsregler samtidigt stöds inte för närvarande.Till exempel går det inte att ändra domän eller pool för flera regler samtidigt.