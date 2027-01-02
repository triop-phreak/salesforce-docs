---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c78774cc14b7fa52136c0d115e8fe83953efac26a5e0e2987f61b63c2bba4c25
title: Aktivera Tableau Server med tjänsten Auktorisera för körning (ATR)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/atr_service.md
canonical_url: https://help.tableau.com/current/server/sv-se/atr_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d008f9eff453279813fb84ad283a98eefe473baa92b9e859b990e99853e631b7
description: Activate Tableau Server in any environment using the Authorization-To-Run (ATR) service leases.
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera Tableau Server med tjänsten Auktorisera för körning (ATR)

Du kan använda tjänsten Serverauktorisering för körning (ATR) för att aktivera Tableau Server som distribueras i lokala, moln-, behållar- eller virtuella miljöer utan att få slut på licensaktiveringar. ATR-tjänsten uppnår detta genom att tillhandahålla kortfristiga leasingavtal med konfigurerbar löptid (ATR-varaktighet) som knyter licensen till enheten tills produktnyckelns utgångsdatum har nåtts. ATR hanterar spårning av aktiveringskapacitet så att maximala aktiveringsfel inte uppstår vid underliggande hårdvarubyten. Det här alternativet rekommenderas för alla Tableau Server-installationer.

Om du aktiverar Tableau Server online (detta är standard), ansluter Tableau Server till olika internetplatser för licensändamål. Du hittar mer information i [Kommunicera med Internet](https://help.tableau.com/current/server/sv-se/plan_network.htm).

Om du aktiverar Tableau Server offline kan du fortfarande använda ATR-tjänsten för att aktivera, men det finns små skillnader i hur ATR-varaktigheten fungerar med offlineaktiveringar. Mer information finns i [ATR-varaktighet för offlineaktiveringar](#ATR2).

Vi rekommenderar att du använder tjänsten Server Authorization-to-run (ATR) för att förenkla serverlicensiering. Om du väljer att inte använda Server ATR används den äldre licensieringstekniken, som inte tillhandahåller samma dynamiska hanteringsmöjligheter som Server ATR.

Ditt val av aktiveringstyp är permanent för denna installation av Tableau Server. För att ändra detta senare måste du säkerhetskopiera, ta bort och sedan installera om Tableau Server.

## Så här fungerar Tableau Server ATR

När ATR-tjänsten är aktiverad kontaktar Tableau Server med jämna mellanrum en Tableau-baserad ATR-tjänst (authorization-to-run) för att verifiera att Tableau har beviljats tillstånd att köra, baserat på dess licens och längden på auktoriseringsfönstret (ATR-varaktighet eller leasingavtal). Förutsatt att den här kommunikationen lyckas körs Tableau utan någon påverkan på användaren.

När Tableau Server aktiveras offline och ATR är aktiverat, kan Tableau Server inte regelbundet kontakta ATR-tjänsten för att verifiera att Tableau har beviljats tillstånd att köra. I stället spårar Tableau Server internt ATR-varaktigheten från då produktnyckeln först aktiverades offline.

### ATR-varaktighet

Som standard ges en instans av Tableau Server ett femdagars ATR-leasingavtal (varaktighet) för att kontakta ATR-tjänsten för verifiering. Detta innebär att efter den första auktoriseringen kan Tableau Server användas i fem dagar utan nätverksanslutning innan aktiveringen löper ut. Auktoriseringskontrollerna mellan Tableau Server och ART-tjänsten utförs regelbundet, och varje gång en kontroll genomförs återställs ATR-varaktigheten till dess fullständiga längd.

Auktoriseringskontrollfrekvensen varierar och beror på ATR-varaktigheten:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>ATR-varaktighet</b></td><td><b>Frekvens för auktoriseringskontroll</b></td></tr><tr><td>&lt; 4&nbsp;timmar</td><td>var 15:e minut</td></tr><tr><td>&lt; 24&nbsp;timmar</td><td>varje&nbsp;timme</td></tr><tr><td>&lt; 7 dagar</td><td>var 12:e&nbsp;timme</td></tr><tr><td>&gt;7 dagar</td><td>var 24:e&nbsp;timme</td></tr></tbody></table>

Exempel: Om ATR-varaktigheten är 48 timmar kontaktar Tableau Server ATR-tjänsten var 12:e timme för att genomföra en auktoriseringskontroll, och ATR-varaktigheten återställs till 48 timmar efter varje genomförd auktoriseringskontroll. ATR-varaktigheten börjar då räknas ner till 0 fram till nästa auktoriseringskontroll. Om Tableau Server-datorn stängs av eller om det inte finns någon tillgång till internet kan Tableau Server inte längre kontakta ATR-tjänsten. Om detta inträffar återställs inte ATR-varaktigheten till 48 timmar, utan fortsätter att räkna ner till 0. Om Tableau Server inte startas eller inte kan kommunicera med ATR-tjänsten innan ATR-varaktigheten når 0, löper licensen ut och du måste aktivera licensen på nytt.

**Obs!** Du borde hålla igång Tableau Server så mycket som möjligt. Om Tableau Server inte kan genomföra en auktoriseringskontroll inom ATR-perioden kommer ATR-tjänsten att återkräva licensavtalet och sedan måste du återaktivera licensen.

För att se ATR-längden, se [tsm-licenser atr-konfiguration hämta](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMAtr-configuration-get).

## Ställ in eller ändra varaktighet för Server ATR

När du använder Serverauktorisering för körning (ATR) för att aktivera Tableau Server kan du ändra ATR-varaktigheten och använda en annan inställning än standardinställningen på 432 000 sekunder (5 dagar). Om du skapar en testserver eller virtuell dator (VM) som kommer att ha en kort livslängd, kanske du vill förkorta ATR-varaktigheten. Om du har en server som du planerar att behålla under en lång tid kanske du på samma sätt vill förlänga ATR-varaktigheten.

Om du startar nya virtuella datorer ofta kan en minskning av ATR-tiden göra att äldre virtuella datorer frigör sin kapacitet, vilket gör att kapaciteten kan användas av nya virtuella datorer. Om du däremot ökar ATR-tiden kommer förnyelsecyklerna att bli längre men kapaciteten inte att frigöras lika ofta.

För att ändra ATR-varaktigheten använder du kommandot `tsm licenses atr-configuration set –duration <value_in_seconds>`. Läs mer i [tsm-licenser atr-konfiguration](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMAtr-configuration-set).

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th><b>ATR-varaktighet i sekunder</b></th><th><b>Minst</b></th><th><b>Maximalt</b></th><th><b>Standard</b></th></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (icke-container)</td><td>3 600 (1&nbsp;timme)</td><td>7776000 (90&nbsp;dagar)</td><td>432000 (5&nbsp;dagar)</td></tr></tbody></table>

Ange ATR-varaktighet och starta aktiveringstjänsten manuellt med följande kommandon:

**Obs!** Du måste köra dessa kommandon som administratör från en kommandotolk. Beroende på hur din dator har konfigurerats kan du behöva köra dem i mappen C:\\Windows\\System32.

1. Öppna en kommandotolk som administratör och använd sedan följande kommandon:
2. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
3. `tsm pending-changes apply`
4. `net stop activationservice_0`
5. `net start activationservice_0`

## ATR-varaktighet för offlineaktiveringar

När Tableau Server aktiveras offline ställs ATR-varaktigheten in på antingen ett år från den dag då produktnyckeln aktiverades offline, eller till förnyelsedatumet för produktnyckeln, beroende på vilket som inträffar först. När ATR-varaktigheten når det inställda datumet inaktiveras produktnyckeln. Eftersom Tableau inte kan kommunicera med ATR-tjänsten i offlinemiljöer finns det inga auktoriseringskontroller.

Om du använder kommandot `tsm licenses atr-configuration get` för att visa ATR-varaktigheten för offlineaktiveringar blir resultatet `0`, vilket är vad som väntas. Om du vill visa ATR-varaktigheten för offlineaktiveringar använder du i stället kommandot `ATRDiag -product "Tableau Server"`. Mer information finns i [kommandoradsreferensen ATRDiag.exe](https://help.tableau.com/current/server/sv-se/atrdiag.htm). I de utdata som genereras syftar `TTL End` på det datum då ATR-varaktigheten slutar.

### Uppdatering av ATR-varaktighet i offlinemiljöer

Eftersom auktoriseringskontroller inte är möjliga i en offlinemiljö ställs ATR-varaktigheten in till ett fast värde på det sätt som beskrivs ovan. Undvik oplanerade serveravbrott genom att vara medveten om ATR-varaktigheten i installationen och planera för att uppdatera ATR-varaktigheten innan den upphör. Hur du gör detta beror på om du har en USL-nyckel eller en icke-USL-nyckel:

- **USL-nycklar:** Om du har en USL-nyckel följer du anvisningarna här: [Offlineuppdateringar av USL-licensberättigande](https://help.tableau.com/current/server/sv-se/license_usl.htm#USL).
- **Icke-USL-nycklar:** Om du har en icke-USL-nyckel så stöds inte offlineaktivering med ATR. Du måste utföra manuella steg. Mer information finns i kunskapsartikeln [Tableau Server 2023.1+: Offlinelicensinaktivering med ATR ej tillgänglig](https://help.salesforce.com/s/articleView?id=001534333&type=1) (på engelska).

## Flytta en Server ATR-produktnyckel till en annan Tableau Server

Om du vill sluta använda din produktnyckel på en befintlig Tableau Server och använda den på en ny installation av Tableau Server, kan du flytta din Server ATR-produktnyckel. Du kanske vill flytta produktnycklar när du:

- Växlar mellan utvecklings- eller förproduktionsmiljöer.
- Flyttar Tableau Server till uppgraderad hårdvara.
- Flyttar Tableau Server till molninfrastruktur.
- Använder en kortsiktig Tableau Server, till exempel en virtuell dator (VM) eller container.

## Inaktivera en produktnyckel för återanvändning på en annan Tableau Server

### Inaktivera en produktnyckel i version 2021.4 och senare

Du kan ta bort produktnycklar som har aktiverats med hjälp av Server ATR när du vill återkräva licenskapacitet från en Tableau Server-installation och använda den på en annan. För mer information om hur du återvinner en produktnyckel, se [Inaktivera produktnycklar](https://help.tableau.com/current/server/sv-se/license_deactivate.htm).

### Inaktivera en produktnyckel i version 2021.3 och tidigare

När ATR-tjänsten används för att aktivera en Tableau Server-licens kan du inte manuellt inaktivera licensen. Du kan ha en produktions- och två icke-produktionsinstallationer per licens. Om du har oanvända aktiveringar på en licens kan du aktivera samma licens på en annan Tableau Server. Om du har slut på aktiveringar kan du fortfarande aktivera licensen när ATR-leasingavtalet löper ut genom att genomföra följande steg:

1. Stoppa befintlig Tableau Server från att uppdatera sin leasingaktivering. Du kan göra detta med någon av följande metoder:
    
    - Stäng av befintligt Tableau Server.
    - Avinstallera befintligt Tableau Server.
    - Koppla bort befintligt Tableau Server från Internet genom att koppla ur Ethernet-kabeln eller koppla bort W-Fi.
2. När ATR-leasingavtalet löper ut kan du återanvända licensen på en annan Tableau Server.
3. Installera Tableau Server på den nya datorn.
    
    Aktivera Tableau Server med samma licens när du blir ombedd.