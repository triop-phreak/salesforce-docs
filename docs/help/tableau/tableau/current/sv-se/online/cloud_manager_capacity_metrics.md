---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 623617ac856ed8966b9af131e6d3021b0c43897d85110cb9d88e1ade4035ed82
title: Kapacitetsmätvärden i Tableau Cloud Manager
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/sv-se/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbc6cbd13465ab54a1ab1fe54c4d30d43d2158774c2f5ee506531f13fed08ccf
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Hoppa till huvudinnehåll](#main-content)

# Kapacitetsmätvärden i Tableau Cloud Manager

Tack vare kapacitetsmätvärdena i Tableau Cloud Manager (TCM) får molnadministratörerna insyn i hur platsens kapacitet förbrukas över tid. Med dem kan du identifiera när en plats närmar sig gränsen, förstå om hög användning är ett regelbundet mönster eller en isolerad händelse och avgöra om kapaciteten behöver omfördelas.

Du kan granska och övervaka kapacitetsmätvärden på två ställen i TCM:

- **Sidan Kapaciteter**: Visar förbrukningsdata från de senaste 24 timmarna för alla platser på klienten.
- **Sidan Kapacitetsmätvärden**: Visar mer detaljerade trenddata för de senaste 24 och 48 timmarna för en specifik plats, inklusive ytterligare mätvärden för samtidighet.

## Kapacitetsmätvärden på sidan Kapaciteter

På sidan Kapaciteter visas en översikt över resursfördelningen och förbrukningen för alla platser på klienten. De data som visas avser de senaste 24 timmarna.

Instrumentpanelen för kapacitetshantering på sidan Kapaciteter visar hur mycket av den tillgängliga kapaciteten som tilldelats varje plats och hur mycket som för närvarande förbrukas. På varje platsrad visas användningsvärden tillsammans med den konfigurerade gränsen per kapacitetstyp. Förbrukningen framhävs med gula eller orange indikatorer när förbrukningen når de tröskelvärden som definierats i Tableau.

Mer information om de här indikatorerna finns i avsnittet [Indikatorer för varning, kritiskt och fel](#indicators) nedan.

## Kapacitetsmätvärden på sidan Kapacitetsmätvärden

På sidan Kapacitetsmätvärden visas mer detaljerade förbrukningsdata för en specifik plats och för de senaste 24 och 48 timmarna. Med hjälp av den här extra tidsperioden kan du enklare se skillnad på isolerade toppar och en möjlig trend.

Så här öppnar du sidan Kapacitetsmätvärden:

1. Logga in på [Tableau Cloud Manager](https://cloudmanager.tableau.com/) som molnadministratör.
2. Gå till sidan Kapaciteter i den vänstra navigeringsrutan.
3. På instrumentpanelen för kapacitetshantering klickar du på den plats som du vill granska mätvärden för.
    
    ![Bild av sidan Kapacitetsmätvärden i TCM.](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_homepage_metrics.png)

**Obs!** Du kan använda olika administratörsverktyg och aktivitetsloggar tillsammans med kapacitetsmätvärden för att matcha specifika aktiviteter på platsen med den totala förbrukningen av platsens kapacitet. Den här typen av information finns för samtidighet för extrakt, prenumerationer och flöden.

Följande mätvärden är tillgängliga beroende på kapacitetstyp.

### Kapacitetsmätvärden för samtidighet

Kapacitetsmätvärden för samtidighet gäller för bakgrundsjobb: samtidighet för extraktuppdateringar, samtidighet för prenumerationer och samtidighet för flöden. De mäter hur länge en plats kapacitet för samtidiga jobb utnyttjas fullt ut.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Kapacitetsmätvärden</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beskrivningar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Vad det talar om</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Maximal varaktig samtidighet</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Den längsta tid inom en entimmesperiod (mätt i procent) som samtidighetskapaciteten användes fullt ut.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Framhäver förbrukningstoppar eller otillräcklig kapacitet.<p><b>Viktigt:</b> Om värdet för maximal varaktig samtidighet är större än 0&nbsp;% anger det att den maximala samtidighetskapaciteten har uppnåtts vid någon tidpunkt. Ju högre det här värdet är, desto längre har kapacitetsförbrukningen legat på max, vilket kan påverka möjligheten att slutföra aktiviteter och tillhandahålla uppdaterade data till användare.</p><p><b>Exempel</b><br>Anta att platsen har 500 prenumerationsjobb som är inställda på att köras kl. 09.00 på måndag. Eftersom alla 500&nbsp;prenumerationer skickas för att köras samtidigt uppnås maximal samtidighet. Efterhand som en prenumeration skickas ersätts den av en ny, vilket gör att samtidighetsgränsen används fullt ut i 30&nbsp;minuter i följd. Efter 30&nbsp;minuter används inte längre maximal samtidighet och resten av prenumerationerna slutförs. När du kontrollerar kapacitetsmätvärdena för prenumerationer ser du 50&nbsp;% för kapacitetsmätvärdet eftersom prenumerationssamtidigheten användes fullt ut under 30 av 60&nbsp;minuter inom ett visst tidsfönster.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Medianvärde för varaktig samtidighet</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Medianvärdet för den procentandel tid inom en entimmesperiod som samtidighetskapaciteten användes fullt ut.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Utelämnar utstickare och speglar den normala belastningen på systemet. Använd det här mätvärdet för att förstå om hög samtidighet är normalt eller ett undantag.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Genomsnittlig varaktig samtidighet</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Den genomsnittliga procentandel tid inom en entimmesperiod som samtidighetskapaciteten användes fullt ut.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Känsligt för utstickare; speglar den allmänna belastningstrenden för systemet. Jämför med medianen för att identifiera om topparna snedvrider genomsnittet.</td></tr></tbody></table>

### Användningsmätvärden

Mätvärden för användningskapacitet gäller för omfångsbegränsade kapacitetstyper: extrakt-API:er, publicerings-API:er och VizQL Data Service-API:er (VDS). De mäter hur stor del av API-anropskvoten per timme som har använts.

I den kapacitetsbaserade licensmodellen inkluderar mätvärden för användningskapacitet visualiseringar (inklusive VDS-API-anrop) och Pulse-sammanfattningar. Mätvärden för visualiseringskapacitet mäter hur stor del av anropskvoten per timme som har använts. Kapacitetsmätvärden i Pulse-sammanfattningar mäter hur stor del av anropskvoten per dag som har använts.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Kapacitetsmätvärden</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beskrivningar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Vad det talar om</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Maximal kapacitetsanvändning</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Den högsta kapacitet, mätt i procent, som används inom en entimmesperiod.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Lyfter fram stora anropsantal eller otillräcklig kapacitet. Höga värden kan tyda på att anropen riskerar att misslyckas.</td></tr></tbody></table>

## Indikatorer för varning, kritiskt och fel

Sidorna Kapaciteter och Kapacitetsmätvärden använder framhävningar för att du snabbt ska kunna identifiera vilka platser och kapaciteter som behöver ses över. De tröskelvärden som utlöser en indikator skiljer sig åt mellan samtidighet och användningskapacitet.

**Obs!** Indikatorerna för varning, kritiskt och fel på sidan Kapaciteter gäller för de senaste 24 timmarna. Indikatorerna på sidan Kapacitetsmätvärden visas bara på kortet med kapacitetsmätvärden för De senaste 24 timmarna, inte på kortet med kapacitetsmätvärden för De senaste 48 timmarna.

### Gul indikator – varning

![Bild på gul indikator (varning).](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_indicator_yellow.png)

- **Typ av samtidighetskapacitet**: En gul indikator (varning) visas när en plats användning av en kapacitetstyp når 50–75 procents varaktig användning. Detta är ett tidigt tecken på att platsen belastas ganska hårt.
- **Typ av användningskapacitet**: En gul indikator (varning) visas när en plats förbrukning av en kapacitetstyp når 85–99 % av dess tilldelade gräns. Detta är ett tidigt tecken på att platsen gör en stor mängd anrop och närmar sig omfångsgränsen.

Om de här indikatorerna visas bör du läsa avsnittet [När du ser indikatorer för varning, kritiskt och fel](#indicators_next_steps) nedan.

### Orange indikator – kritiskt

![Bild av orange indikator (kritiskt).](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_indicator_orange.png)

- **Typ av samtidighetskapacitet**: En orange indikator (kritiskt) visas när en plats användning av en kapacitetstyp når 76–100 procents varaktig användning. Med den här nivån är det troligt att bakgrundsjobb blir fördröjda och att användarna löper stor risk att få inaktuella data.
- **Typ av användningskapacitet**: En orange indikator (kritiskt) visas när en plats förbrukning når 100 % av dess tilldelade gräns. Detta innebär att platsen har utnyttjat sin tillgängliga kapacitet för typen fullt ut. När detta inträffar kan anrop fördröjas eller misslyckas, vilket kan orsaka störningar för användarna.

Om de här indikatorerna visas bör du läsa avsnittet [När du ser indikatorer för varning, kritiskt och fel](#indicators_next_steps) nedan.

### Röd indikator – fel

![En bild på en röd indikator (fel).](/tableau/current/sv-se/online/sv-se/Img/tcm_ccm_indicator_red.png)

- **Alla kapacitetstyper**: En röd indikator (fel) visas när de sammanlagda platsgränserna överskrider gränserna för klienten. Detta kan inträffa när antalet Creator-licenser ändras, vilket kan orsaka problem med regelefterlevnad. Problemet bör lösas omedelbart genom att kapacitet omfördelas. Mer information finns i [Meddelandet Sänk platsgränserna](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity.htm#troubleshoot_reduce_limits).

### När du ser indikatorer för varning, kritiskt och fel

När du ser gula, orange eller röda framhävningar på instrumentpanelen för kapacitetshantering kontrollerar du kolumnen Rekommendationer.

Platser med Granska platsgränserna är sådana där kapacitetstilldelningen kan behöva ses över. Tänk på följande när du omfördelar kapacitet:

- Klicka på platsnamnet för att öppna sidan Kapacitetsmätvärden och få en mer detaljerad vy.
- För den specifika platsen klickar du på menyn Åtgärder och väljer Anpassa platsgränser. Mer information finns i [Kapacitet som hanteras i Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity.htm#allocate).

På platser med Sänk platsgränserna bör de markerade kapacitetsgränserna sänkas. Mer information finns i [Kapacitet som hanteras i Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity.htm#reduce_limits). Information om hur du sänker kapacitetsgränserna finns i [Kapacitet som hanteras i Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity.htm#allocate).