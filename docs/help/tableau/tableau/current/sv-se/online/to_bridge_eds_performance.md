---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11642bdbf27e533efb8e6f2df183c5786366e9967baca87cbf21dbf5c3b3bcd8
title: Optimera uppdateringar i Bridge
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aeb2cc9c6e3322be970b16f232b0b23f0fc3c7e7749b8436fa81f68c77dd3664
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Optimera uppdateringar i Bridge

Tableau Bridge har stöd för extraktuppdatering av publicerade datakällor och inbäddade datakällor. Använd publicerade datakällor om du vill att fler personer i organisationen ska ta del av dina dataanalyser. Inbäddade datakällor sparas i en arbetsbok och du kan enkelt dela dem utan att dela datakällan separat.

Det finns fördelar med publicerade datakällor såväl som inbäddade. I allmänhet är det bäst att uppdatera publicerade datakällor via Bridge vid tidskrävande uppdateringsuppgifter. När det gäller inbäddade datakällor är det bäst att uppdatera via Bridge vid kortvariga uppdateringsuppgifter samt för integrerade datakällor.

Tabellen nedan visar några tips om hur du väljer mellan publicerade datakällor och inbäddade datakällor baserat på prestanda när du använder Bridge.

**Obs!** Prestanda kan variera beroende på den maskinvara och infrastruktur som används.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>Använd en publicerad datakälla i dessa fall </b></td><td><b>Använd en inbäddad datakälla i dessa fall</b></td></tr><tr><td>Publicering av datakällor är ett steg mot en centraliserad datahantering. Du kan dela datakällan med flera arbetsböcker och skapa policyer för att minimera spridningen av datakällor och hjälpa användarna att hitta rätt data för det arbete de håller på med. Mer information om publicerade datakällor finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources_about.htm">Bästa praxis för att publicera datakällor</a>.</td><td>Du vill inte dela datakällorna. Data är endast tillgängliga inuti arbetsboken; andra användare kan inte ansluta till dem.</td></tr><tr><td>Vid anslutning till en integrerad datakälla som bara inkluderar privata nätverksanslutningar eller i de fall då det bara finns begränsade offentliga anslutningar tillsammans med privata nätverksanslutningar.</td><td>Den inbäddade datakällan inkluderar stora datauppsättningar från en offentlig nätverksdatakälla och kortvariga uppgifter från privata nätverksanslutningar.</td></tr><tr><td>Beroende på hur Bridge-driftsättningen ser ut kan en publicerad datakälla ge bättre prestanda för tidskrävande uppdateringsuppgifter.</td><td><p>För kortvariga uppdateringsuppgifter. Inbäddade datakällor ger kanske inte optimala prestanda om uppdateringstiden för datakällan förväntas vara längre än 10&nbsp;minuter för en befintlig publicerad datakälla eller arbetsbok med direkta anslutningar till data.</p><p>För att tidskrävande uppdateringsuppgifter inte ska lägga beslag på alla systemresurser eller hindra andra extrakt på platsen från att uppdateras finns det i Tableau Cloud en tidsgräns på 120&nbsp;minuter för extraktuppdateringar. Läs mer i <a href="https://help.tableau.com/current/online/sv-se/schedule_add.htm">Tidsgräns för extraktuppdateringar</a>.</p></td></tr></tbody></table>

## Felsöka extraktuppdatering av en inbäddad datakälla

Om en uppdateringsuppgift når tidsgränsen kan du försöka lösa problemet med följande alternativ.

- Minska storleken på extrakt. Mer information finns i [Optimera för extrakt](https://help.tableau.com/current/server/sv-se/perf_optimize_extracts.htm).
- Om du kör en fullständig uppdatering kan det i vissa fall hjälpa att använda en inkrementell uppdatering. Mer information finns i [Håll dig inom tidsgränsen](https://help.tableau.com/current/online/sv-se/schedule_add.htm).
- Konvertera den inbäddade datakällan till en publicerad datakälla.