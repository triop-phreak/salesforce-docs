---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54a66346ef24d4eb7c4fcf9b0eb91c33fd988d9ea013b75ee19ea9e684d4144b
title: Kapacitet som hanteras i Tableau Cloud Manager
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/sv-se/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3752e2f0bd7156259f66183fb7569719e17f32f015aee855ff5096df84adb5e4
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[Hoppa till huvudinnehåll](#main-content)

# Kapacitet som hanteras i Tableau Cloud Manager

Kapacitetshantering är en samling funktioner som finns på sidan Kapaciteter i Tableau Cloud Manager (TCM).Tack vare kapacitetshanteringen i TCM får molnadministratörer större insyn i och kontroll över hur resurser distribueras över olika platser på en klient.

![Bild på sidan Kapaciteter i TCM.](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_homepage.png)

Från och med maj 2026 (Tableau 2026.1) avser kapacitet en kombination av fasta platsgränser och platsgränser som kan konfigureras på klientnivå.Vissa funktioner samlas som gränser på klientnivå (kallas molngränser) och bildar en delad kapacitetspool.Som molnadministratör kan du utnyttja den här poolen för att tilldela kapacitet till de platser som mest behöver det.

Följande kapacitetstyper kan hanteras i TCM:

- [Samtidighet för extrakt](#extracts)
- [Extrakt-API:er](#extract_apis)
- [Samtidighet för prenumerationer](#subscriptions)
- [Publicerings-API:er](#publish_apis)
- [Samtidighet för flöden](#flows)
- [VizQL Data Service-API:er](#vds_apis)
- [Visualiseringar](#visualizations) (om licensierade med kapacitetsbaserad modell)
- [Pulse-sammanfattningar](#pulse_digests) (om licensierade med kapacitetsbaserad modell)

**Obs!**

- Den typ av kapacitet som du kan hantera i TCM kan komma att ändras efterhand som vi utvecklar infrastrukturen.
- Kapaciteten kan ökas med Tableau Cloud-utgåvan, antalet Creator-licenser eller genom att aktivera den kapacitetsbaserade licensmodellen för Viewer-användare.

Det här ämnet omfattar kapaciteter på klientnivå som kan konfigureras och tilldelas till olika platser på klienten via TCM.Du kan läsa mer om kapaciteter med fasta gränser, hur du optimerar för de här gränserna och få felsökningsförslag i [Kapacitet som anges på platsen](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity_site.htm).

### Fördelar med att hantera kapacitet i TCM

Kapacitetshantering i TCM har följande fördelar:

- **Tidig insikt.**Visa kapacitetsgränser på klient- och platsnivå.Använd förbrukningsdata och framhävningar för att vidta åtgärder i tid när platser närmar sig eller når gränserna för att minska påverkan på användarna.
- **Flexibilitet vid omfördelning av resurser.**Flytta kapacitet på klientnivå mellan platser baserat på användning och affärsbehov.
- **Centraliserad administration.**Hantera tilldening på klientnivå i TCM.Du behöver inte vara platsadministratör på en specifik plats för att visa eller justera kapaciteten.
- **Stöd för tillväxt.**Reservera kapacitet för nya platser, säsongstoppar eller andra perioder med hög belastning.

## Kapacitet i TCM

På sidan Kapaciteter visas tre sorters information:

- **Molngränser**: Molngränser är kapacitetspoolen för platserna på en klient.Kapacitetsvärdena representerar den högsta tillgängliga kapaciteten.
- **Standardgränser för plats**: Standardgränser för plats är den kapacitet som tilldelas alla nya platser och platser vars gränser inte har anpassats.
- **Resursfördelning och -användning**: Instrumentpanel för att övervaka resursfördelning och -förbrukning på olika platser på klienten.Förbrukningen representeras av den samtidiga användningen eller omfångsbegränsade användningen beroende på kapacitetstyp och framhävs med visuella indikatorer när gränserna når vissa tröskelvärden.Mer information finns i [Kapacitetsmätvärden i Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity_metrics.htm).

**Obs!** Frekvensbegränsad användningskapacitet i TCM mäts på timbasis, med undantag för Pulse-sammanfattningar (om tillämpligt), som mäts på daglig basis.

### Samtidighet för extrakt

En klient har en viss kapacitet för extraktuppdateringsjobb.Extraktkapaciteten är det antal samtidiga extraktuppdateringsjobb som en plats på klienten kan köra åt gången.

Beroende på tillgängliga systemresurser justeras väntetiden (d.v.s. tiden innan ett jobb startar) så att ett jobb startas inom högst 15 minuter från den schemalagda starttiden.

Jobb som räknas in i extraktkapaciteten är bland annat:

- Schemalagda uppdateringar
- Manuella uppdateringar
- Extraktgenerering
- Vissa kommandorads- eller API-anrop som utlöser uppdateringar, bland annat inkrementella tillägg av data

Information om gränser för körtid och minnesstorlek för extraktuppdateringsjobb finns i [Extrakt – daglig användning, körtid och minnesanvändning](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity_site.htm#extracts).

**Obs!** Tableau Bridge-uppdateringar av inbäddade extrakt och virtuella anslutningar påverkar en plats samtidighetskapacitet för extrakt.Mer information om vilka kapacitetstyper som påverkas av Tableau Bridge finns i [Kapacitet för Bridge-plats](https://help.tableau.com/current/online/sv-se/to_bridge_site_capacity.htm).

### Extrakt-API:er

En klient har en viss kapacitet för API-anrop för extraktuppdatering.Kapaciteten för extrakt-API:er är det antal anrop som kan göras på en plats under en timme.

Anrop som räknas in i kapaciteten för extrakt-API:er är bland annat:

- **Tableau REST API:**[Kör extraktuppdateringsuppgift](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#run_extract_refresh_task), [Uppdatera datakällan nu](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#update_data_source_now) och [Uppdatera arbetsboken nu](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd:**[refreshextracts](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Bibliotek för Tableau-klienten (Python)](https://tableau.github.io/server-client-python/docs/)**:** anrop för att initiera extraktuppdateringsjobb

**Obs!** Om antalet anrop överskrider den kapacitet för API- och kommandoradsanrop som beskrivs ovan visas ett av följande felmeddelanden: _Unknown 429_ eller _ApiCallError: 429000: Too Many Requests – Too many requests for <job type> ‘api.rest.refresh\_extracts’_._Please retry after 146 second(s)_.

### Samtidighet för prenumerationer

En klient har en viss kapacitet för prenumerationsjobb.Prenumerationskapaciteten är det antal samtidiga prenumerationsjobb som en plats kan köra åt gången.

Beroende på tillgängliga systemresurser justeras väntetiden (d.v.s. tiden innan ett jobb startar) så att ett jobb startas inom högst 15 minuter från den schemalagda starttiden.

Jobb som räknas in i prenumerationskapaciteten är bland annat generering av e-post från prenumerationer som skapats med Tableau Cloud direkt eller API-anrop som genererar e-postprenumerationer.

Information om gränser för körtid för prenumerationsjobb och e-poststorlek finns i [Prenumerationer – körtid och e-poststorlek](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity_site.htm#subscriptions).

### Publicerings-API:er

En klient har en viss kapacitet för anrop i publicerings-API:et för att initiera publicerings- och uppdateringsjobb.

Anrop som räknas in i kapaciteten för publicerings-API:er är bland annat:

- **Tableau REST API:**[Publicera arbetsbok](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#publish_workbook), [Publicera datakälla](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#publish_data_source), [Uppdatera arbetsbok](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#update_workbook), [Uppdatera datakälla](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#update_data_source), [Tableau Prep-flödeskörningar](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_flow.htm)
- **tabcmd:**[publish](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Bibliotek för Tableau-klienten (Python)](https://tableau.github.io/server-client-python/docs/): Anrop som initierar publicerings- eller uppdateringsjobb för arbetsböcker och datakällor

### Samtidighet för flöden

Flödeskapaciteten mäts i resursblock.Varje resursblock representerar antalet samtidiga flödesjobb som kan köras.

En plats har en standardkapacitet på 1 samtidigt flödesjobb, vilket motsvarar ett resursblock.

Beroende på tillgängliga systemresurser justeras väntetiden (d.v.s. tiden innan ett jobb startar) så att ett jobb startas inom högst 15 minuter från den schemalagda starttiden.

**Obs!**

- Kapacitetshanteringen i TCM visar både samtidig användning och konfigurerbara gränser.Kapaciteten för samtidig flödesanvändning omfattar _alla_ flödesjobb på en plats (både standardresursblock för platser och köpta resursblock för klienten).Gräns för ytterligare flödessamtidighet omfattar emellertid bara köpta resursblock och kapacitet som kan flyttas mellan platser.
- Standardresursblocket för en plats är inte synligt eller flyttbart mellan platser i TCM.

Information om frekvens för användarförfrågningar, körtid för flödesjobb och minnesanvändning finns i [Flöden – användarförfrågningar, dagligen, körtid och minnesanvändning](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity_site.htm#flows).

### VizQL Data Service-API:er

En klient har en viss kapacitet för anrop till [VizQL Data Service-API:et (VDS)](https://help.tableau.com/current/api/vizql-data-service/sv-se/index.html).Kapaciteten för VizQL Data Service-API:er är antalet API-anrop som kan göras på platsen under en timme.

**Obs!**

- Om organisationen använder användningsbaserad licensiering visas inte den här kapaciteten i TCM.Det beror på att ditt konto hanteras baserat på användning, inte baserat på en konfigurerbar kapacitetsgräns.
- Om organisationen använder kapacitetsbaserad licensiering bestäms VDS-API-kapaciteten av visualiseringskapaciteten.

### Visualiseringar

Visualiseringskapacitet i TCM, tillgänglig via den kapacitetsbaserade licensmodellen, är det klientomfattande antal förfrågningar som kan köras på en plats under en timperiod för att läsa in instrumentpaneler och vyer, uppdatera vydata samt göra anrop till [VizQL Data Service-API:er (VDS)](https://help.tableau.com/current/api/vizql-data-service/sv-se/index.html), utforska Pulse-mätvärden och göra anrop till [Pulse-API:er](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_pulse.htm).

**Obs!**

- Även om en kapacitetsbaserad licensmodell ger en flexibel, klientomfattande förfrågningspool på alla platser, är varje användare fortfarande begränsad till 600 förfrågningar per timme.Frekvensen för användarförfrågningar är fast på platsnivå och kan inte konfigureras i TCM.
- Om en kapacitetsbaserad licensmodell inte har aktiverats är visualiseringskapaciteten fast på platsnivå och kan inte konfigureras i TCM.Mer information finns i [Visualiseringar – tidsgräns, förfrågningsfrekvens, minnesanvändning](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity_site.htm#visualizations).
- Om en kapacitetsbaserad licensmodell inte har aktiverats spåras VDS-API-kapaciteten som en fristående kapacitetstyp.Mer information finns i [VizQL Data Service-API:er](#vds_apis).

### Pulse-sammanfattningar

Pulse-sammanfattningskapacitet i TCM, tillgänglig via en kapacitetsbaserad licensmodell, är antalet schemalagda sammanfattningar som kan genereras och skickas på en plats under en 24-timmarsperiod.

**Obs!** Pulse-sammanfattningar har inga kapacitetsbegränsningar i rollbaserade användningsmodeller.

## Hantera kapacitet

Klicka på listrutepilen nedan för att utöka avsnitten.

### Ändringar på grund av kapacitetshantering

Klicka på listrutepilen för att utöka avsnittet och visa ändringar som införts med kapacitetshanteringen i TCM.

#### Ändringar av platstilldelning

Innan kapacitetshanteringen hade platser fasta kapacitetsgränser.

Från och med maj 2026 (Tableau 2026.1) samlas vissa kapacitetsgränser i gränser på klientnivå (även kallade molngränser), vilket innebär att molnadministratörer kan fördela kapacitet mellan platser på klienten eller spara kapacitet tills den behövs för befintliga eller nya platser.

#### Ändringar av samtidighet för extrakt

Innan kapacitetshanteringen skapades platser med tillägget Advanced Management, eller platser med licens för Tableau+ eller Enterprise, med 25 samtidiga extraktuppdateringar.

Från och med maj 2026 (Tableau 2026.1) provisioneras alla nya platser med en standardgräns på 10 samtidiga extraktuppdateringar.Molnadministratörer kan ändra det här standardvärdet.

#### Ändringar av samtidighet för flöden

Innan kapacitetshanteringen provisionerades flödesresursblock automatiskt till platser.

Från och med maj 2026 (Tableau 2026.1) tilldelas flödesresursblock på klientnivå.Molnadministratörer kan tilldela köpta resursblock till den plats där de behövs bäst.

**Obs!**

- På sidan Kapaciteter kan du bara konfigurera gränser för köpta resursblock.
- Varje plats får ett resursblock som inte kan flyttas till andra platser på klienten.

#### Tillägg av licensieringsmodell

Du kan aktivera den kapacitetsbaserade licensmodellen som introducerades i juli 2026 (Tableau 2026.2) för att öka kapaciteten för Tableau Cloud.Den kapacitetsbaserade licensmodellen, Kapacitetsbaserade Viewer-block, ersätter utgåvans standardkapacitet för följande kapacitetstyper: extrakt, extrakt-API:er, publicerings-API:er och prenumerationer.Med den nya modellen får du även kapacitet för schemalagda Pulse-sammanfattningar och ytterligare visualiseringskapacitet.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kapacitetstyp</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Användningsbaserad</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kapacitetsbaserad</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extrakt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> upp till 15 samtidiga jobb per klient</p><p><b>Enterprise:</b> upp till 25 samtidiga jobb, med ytterligare 1 jobb för var 10:e Creator-licens, per klient</p><p><b>Cloud+, Tableau+:</b> upp till 50 jobb, med ytterligare 1 jobb för var 5:e Creator-licens, per klient</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15 samtidiga jobb per klient</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extrakt-API:er</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 120 anrop per timme</p><p><b>Enterprise:</b> 240 anrop, med ytterligare 1 anrop för varje Creator-licens, per timme per klient</p><p><b>Cloud+, Tableau+:</b> 480 anrop, med ytterligare 2 anrop för varje Creator-licens, per timme per klient</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000 anrop per timme per klient</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flöden</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 1 resursblock per plats</p><p><b>Enterprise, Cloud+, Tableau+:</b> beroende på köpta resursblock per klient</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ej tillämpligt</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Publicerings-API:er</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;800 anrop per timme per klient</p><p><b>Enterprise:</b> 1&nbsp;200 anrop, med ytterligare 1 anrop för varannan Creator-licens, per timme per klient</p><p><b>Cloud+, Tableau+:</b> 2&nbsp;400 anrop, med ytterligare 1 anrop för varje Creator-licens, per timme per klient</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000 anrop per timme per klient</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pulse-sammanfattningar</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ej tillämpligt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000 anrop per dag per klient</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Prenumerationer</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> upp till 20 samtidiga jobb per klient</p><p><b>Enterprise:</b> upp till 25 samtidiga jobb, med ytterligare 1 jobb för var 10:e Creator-licens, per klient</p><p><b>Cloud+, Tableau+:</b> upp till 50 samtidiga jobb, med ytterligare 1 jobb för var 5:e Creator-licens, per klient</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">25 samtidiga jobb per klient</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualiseringar</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Upp till 600 anrop per timme per användare per plats</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Upp till 600 anrop per användare per plats</p><p>300 anrop per timme per klient</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">VizQL Data Service-API:er</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">100 anrop för varje Creator-licens per timme per klient</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ej tillämpligt</td></tr></tbody></table>

### Vanliga frågor

Klicka på listrutepilen för att utöka avsnittet och visa vanliga frågor och svar om kapacitetshantering.

#### Finns det fortfarande platsgränser?

Ja, de kapaciteter som visas på sidan Kapaciteter hanteras på klientnivå.Det innebär att platsgränserna aldrig kan överskrida den kapacitet som är tillgänglig för klienten.De kapaciteter som inte visas på sidan Kapaciteter fortsätter att vara platsspecifika och kan inte omfördelas till andra platser på klienten.

#### Vilka kapaciteter kan jag hantera?

Du kan hantera följande kapaciteter i TCM:

- Samtidighet för extrakt
- Samtidighet för prenumerationer
- Anrop till extrakt-API:er
- Samtidighet för flöden
- Anrop till publicerings-API:er
- Anrop till VizQL Data Service-API
- Visualiseringar (om licensierade med kapacitetsbaserad modell)
- Pulse-sammanfattningar (om licensierade med kapacitetsbaserad modell)

#### Vad kan jag göra på sidan Kapaciteter?

- Visa kapacitetsgränsen på klienten
- Visa den kapacitet som tilldelats till platserna på klienten
- Hantera och omfördela gränser mellan platser på klienten
- Få tillgång till insikter och rekommendationer om kapacitetsanvändning på alla platser på klienten

#### Kan jag tilldela kapacitet till platser där jag inte är platsadministratör?

Ja, kapacitetstilldelning hanteras på klientnivå i Tableau Cloud Manager (TCM).Du måste vara molnadministratör för att visa och tilldela kapacitet på platser på klienten, oavsett om du är platsadministratör på den specifika platsen eller inte.

#### Hur fastställs gränserna?

Kapacitetsgränserna beror på vilken Tableau-utgåva du har och antalet Creator-licenser.Från och med juli 2026 kan kapaciteter även beräknas utifrån den kapacitetsbaserade licensmodellen.

#### Vad händer om jag inte har tillräcklig kapacitet för att skapa en ny plats?

Om det inte finns tillräckligt med kapacitet för att skapa en ny plats med de definierade standardplatsgränserna, så skapas platsen med minimigränsen för kapacitet, som definieras av Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kapacitetstyp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Minimigräns för kapacitet</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för extrakt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till extrakt-API:er</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för prenumerationer</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till publicerings-API:er&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för flöden</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till VizQL Data Service-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualiseringar (om licensierade med kapacitetsbaserad modell)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-sammanfattningar (om licensierade med kapacitetsbaserad modell)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Om en klient inte har den minimikapacitet som krävs visas ett fel om att det inte går att skapa platsen.Mer information finns i avsnittet [Felsöka kapacitetshantering](#troubleshoot) nedan.

#### Vad händer när visualiseringskapaciteten överskrids?

När en plats överskrider sin visualiseringskapacitet visas indikatorer i TCM som meddelar dig när användningen passerar varningar och kritiska tröskelvärden.

Dessutom kommer alla molnadministratörer att få e-postmeddelanden med information om sina gränser vid specifika tröskelvärden.Du kan förvänta dig högst ett mejl per timme och uppnått tröskelvärde för varje plats.

Både indikatorer och e-postmeddelanden är utformade för att ge proaktiv insyn i hur mycket kapacitet som har överskridits.De här meddelandena har utformats för att hjälpa molnadministratörer att övervaka trender med omfattande användning, samtidigt som platserna kan upprätthålla kontinuitet och användaråtkomst.

### Anpassa platsbegränsningar

Alla platser på klienten tilldelas kapacitetsgränser.Du kan omfördela eller ändra kapacitetsgränserna utifrån varje plats kapacitetsbehov.

1. Logga in på [Tableau Cloud Manager](https://cloudmanager.tableau.com/) som molnadministratör.
2. Gå till sidan Kapaciteter i den vänstra navigeringsrutan.
3. Klicka på knappen Anpassa platsgränser på sidan Kapaciteter.
4. Under kapacitetstypen för en specifik plats anger du en ny kapacitetsgräns eller klickar på uppåt- eller nedåtpilen för att justera kapacitetsgränsen.
    
    **Obs!** Det värde som du anger får inte överskrida de tillgängliga gränserna för den specifika kapacitetstypen.

![Bild av konfigurationssidan ”Anpassa platsgränser” på sidan Kapaciteter i TCM.](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_customize_limits.png)

### Ändra standardgränser för kapacitet

Alla nya platser som skapas på klienten tilldelas standardgränser för kapacitet.Du kan ändra de här gränserna.

**Obs!** Nya platser skapas med en minimikapacitet om det inte finns tillräckligt med standardkapacitet tillgängligt för platsen.Utan minimikapacitet går det inte att skapa platsen och det visas ett felmeddelande tills molnadministratören tilldelar kapacitet genom att flytta den från befintliga platser.Mer information finns i [Lägga till, byta namn på, ta bort eller aktivera platser](https://help.tableau.com/current/online/sv-se/cloud_manager_sites.htm).

1. Logga in på [Tableau Cloud Manager](https://cloudmanager.tableau.com/) som molnadministratör.
2. Gå till sidan Kapaciteter i den vänstra navigeringsrutan.
3. Klicka på knappen Redigera standardgränser för plats på sidan Kapaciteter.
4. Under kapacitetstyp anger du den nya kapacitetsgränsen.

![Bild av konfigurationssidan ”Redigera standardgränser för plats” på sidan Kapaciteter i TCM.](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_default_limits.png)

## Övervaka kapacitetshantering

Du kan använda [Aktivitetslogg](https://help.tableau.com/current/online/sv-se/activity_log_overview.htm) händelseloggar för att övervaka ändringar i kapacitetstilldelningen.Du kan till exempel skicka frågor om följande händelsetyper:

- `[site_capacity_change](https://help.tableau.com/current/online/sv-se/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/sv-se/activity_log_tenant_schema.htm#site-capacity-default-change)`

## Felsöka kapacitetshantering

Använd det här avsnittet för att felsöka problem med kapacitetshanteringen i TCM.

### Det går inte att lägga till en ny plats

Följande fel visas när du lägger till en plats i din klient:

_”Det gick inte att skapa platsen eftersom det inte finns någon tillgänglig kapacitet. Redigera standardgränserna för platser eller anpassa molngränserna och försök igen.”_

Det här problemet kan uppstå när det inte finns tillräckligt med kapacitet för att skapa den nya platsen. Varje plats i klienten kräver en kapacitetsallokering för att kunna köras. Du kan lösa det här problemet genom att referera till tabellen med minimikapacitetsgränser (som definieras av Tableau) och göra mer kapacitet tillgänglig för den nya platsen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kapacitetstyp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Minimigräns för kapacitet</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för extrakt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till extrakt-API:er</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för prenumerationer</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till publicerings-API:er&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Samtidighet för flöden</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anrop till VizQL Data Service-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualiseringar (om licensierade med kapacitetsbaserad modell)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-sammanfattningar (om licensierade med kapacitetsbaserad modell)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Om du vill tillgängliggöra mer kapacitet kan du flytta kapacitet från andra platser för att göra mer kapacitet tillgänglig.

1. Logga in på [Tableau Cloud Manager](https://cloudmanager.tableau.com/) som molnadministratör.
2. Gå till sidan Kapaciteter i den vänstra navigeringsrutan.
3. Klicka på knappen Anpassa platsgränser på sidan Kapaciteter.
4. Identifiera de plats- och kapacitetstyper som har kapacitet som du kan tillgängliggöra.
5. Ange ett värde eller välj nedåtpilen bredvid kapacitetstypen för att minska kapacitetsgränsen.
6. Klicka på Spara när du är klar.

När du har tillgängliggjort kapacitet genom att anpassa kapacitetsgränserna kan du testa att lägga till den nya platsen igen. Mer information om hur du lägger till platser finns i [Lägga till, byta namn på, ta bort eller aktivera platser](https://help.tableau.com/current/online/sv-se/cloud_manager_sites.htm).

### Meddelandet Sänk platsgränserna

När instrumentpanelen för kapacitetshantering på sidan Kapaciteter visar en röd indikator (fel) och kolumnen Rekommendation visar meddelandet ”Sänk platsgränserna” så överskrider de sammanlagda platsgränserna klientens gränser, som även kallas molngränser.

![](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

Den vanligaste orsaken till det här problemet är att antalet Creator-licenser ändrats och ni bör lösa det omedelbart för att undvika problem med regelefterlevnad.Du kan lösa det här problemet genom att flytta kapacitet för platser som ligger över gränsen genom att omallokera kapacitet genom att följa stegen som beskrivs i [Kapacitet som hanteras i Tableau Cloud Manager](#customize).

![En bild på sidan Anpassa platsbegränsningar som visar flera platser vars kapacitet inte uppfyller kraven.](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**Obs!** Om de totala platsallokeringarna fortsätter att överskrida klientens gränser även efter att du har anpassat begränsningarna uppmanar vi dig att minska kapaciteterna till minimigränserna.När du har accepterat minimigränserna kan du justera kapaciteten för dina platser inom de tillgängliga gränserna på klientnivå genom att gå tillbaka till sidan Anpassa platsbegränsningar.

![En bild på dialogrutan Återställ till minimigränserna för platser.](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_troubleshoot_reset_limits.png)

### API-fel för uppdateringskapacitet

När du använder REST API-metoden [Uppdatera kapaciteter](https://help.tableau.com/current/api/cloud-manager/sv-se/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) för att omallokera gränser programmatiskt kan du stöta på uppdateringsfel om begäran försöker allokera mer än tillgänglig kapacitet eller mindre än den Tableau-definierade minimigränsen.

API:et kan returnera följande felkoder och meddelanden:

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**Så här löser du uppdateringsfelen 207:**

1. Granska felsvaret för att identifiera vilka kapacitetstyper som överskred gränserna.
2. Kontrollera tillgängliga gränser på klientnivå på TCM-sidan Kapaciteter innan du gör API-anrop.
3. Kontrollera att platsallokeringarna inte överskrider klientens gränser.

**Så här löser du uppdateringsfelen 400:**

- Kontrollera att du uppdaterar kapaciteterna för en aktiv plats.Kapacitetsuppdateringar till en plats med inaktiverad status stöds inte.

### För många e-postmeddelanden

Du får många e-postmeddelanden om att ”Åtgärd krävs: Visualiseringskapacitet på 150 % överstiger gränsen för ’<platsnamn>’”.

Om en plats överskrider sin visualiseringskapacitet skickas e-postmeddelanden när användningen överskrider specifika tröskelvärden.De här meddelandena är begränsade till ett per timme, per uppnått tröskelvärde och per plats.Om du får de här meddelandena ofta kan du överväga att omfördela kapacitet mellan platser eller köpa ytterligare kapacitetsbaserade Viewer-block för att stödja visualiseringsanvändningen bättre.

Mer information om att omallokera kapacitet finns i [Anpassa platsbegränsningar](#custom).Kontakta din kontoansvariga hos Tableau (om tillämpligt) om du vill köpa Kapacitetsbaserade Viewer-block.