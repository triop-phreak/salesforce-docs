---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32ea4409ed31a4fc52ef9440c46e4340c9785fe478bb89013fc63bacf9fa5fb7
title: Lägga till uttryck med analystillägg
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ca5ec1440b36fb7eabf3cfb7034360c33e17fd1e69a1cb5789be2c1be7bf407
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till uttryck med analystillägg

Från och med version 2021.2 kan du skapa flera anslutningar till analystillägg per plats.Äldre versioner än version 2021.2 stöder bara ett analystillägg per plats.

När du har skapat en anslutning till ett analystillägg kan du kommunicera med den externa tjänsten via beräknade fält.Varje beräknat fält använder [SCRIPT-funktioner för uttryck](#SCRIPT) och fungerar som en tabellberäkning.

**Viktigt:** Från och med version 2026.3.0 använder nya Rserve-anslutningar HTTP som standard i stället för TCP.Du kan fortfarande konfigurera Rserve-anslutningar över TCP, och även om det för närvarande inte finns något utfasningsdatum för TCP-anslutningar så _kommer_ de så småningom att bli inaktuella.

När de har blivit inaktuella krävs HTTP för alla anslutningar till Rserve.Vi rekommenderar att du migrerar befintliga Rserve TCP-anslutningar till HTTP innan de blir inaktuella.Om du gör det nu behöver du inte göra några ytterligare ändringar när Rserve TCP väl blivit inaktuellt.Mer information om hur du växlar en befintlig Rserve-anslutning från TCP till HTTP finns i Migrera Rserve-anslutningar från TCP till HTTP i dokumentationen för [Tableau Cloud](https://help.tableau.com/current/online/sv-se/rserve_tcp_to_http.htm) eller Tableau Server ([Windows](https://help.tableau.com/current/server/sv-se/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/rserve_tcp_to_http.htm)).

## Konfigurera ett analystillägg

Tableau stöder anslutningar till analystillägg via en uppsättning SCRIPT-funktioner.Innan du kan lägga till SCRIPT-funktioner i analystillägg måste du konfigurera anslutningen till tjänsten.

1. Klicka på menyn Hjälp i Tableau Desktop och välj Inställningar och prestanda > Hantera anslutningen till analystillägg.Välj det analystillägg som du vill ansluta till.MATLAB\-anslutningar hanteras av API:et för analystillägg.
    
    ![En dialogruta med möjliga anslutningstyper, inklusive TabPy, Einstein Discovery, Rserve och Analytics Extension API.](/tableau/current/sv-se/pro/desktop/sv-se/Img/external_analytics_01.png)
2. Välj och konfigurera analystjänsten.
    
    <table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Om du använder <span class="uicontrol">Einstein Discovery</span> väljer du Aktivera.Standardwebbläsaren öppnas där du kan auktorisera anslutningen till Salesforce.När du har anslutit går du till avsnittet <a href="#Einstein" class="xref">Einstein Discovery</a> i det här hjälpavsnittet för att fortsätta.</td><td>För alla andra tjänster (Tabpy, Matlab och Rserve) visas en av följande dialogrutor.Tänk på att Rserve-anslutningar från och med version&nbsp;2026.3.0 som standard använder HTTP, men du kan också välja att använda det äldre TCP.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/external_analytics_05.png" alt="En dialogruta med ett meddelande om att ansluta till Einstein Discovery."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/external_analytics_04.png" alt="Formuläret Hantera anslutningen till analystillägg."></td></tr></tbody></table>
3. Ange eller välj ett servernamn genom att ange eller välja en domän eller IP-adress.
    
    Om din server använder SSL-kryptering väljer du alternativet Kräv SSL.Tableau läser certifikaten som är installerade i operativsystemets nyckelarkiv för att upprätta den säkra anslutningen.
    
    Obs! Tableau stöder endast PEM\-kodade certifikat för anslutningar till TabPy eller Rserve.
4. Ange en port.
    - Port 6311 är standardporten för Rserve-servrar med klartext.
    - Port 4912 är standardporten för SSL-krypterade Rserve-servrar.
    - Port 9004 är standardport för TabPy.
5. Klicka på Testa anslutning.
6. Klicka på Spara.

Om ingen anslutning kan upprättas visas ett felmeddelande.Klicka på Visa information i meddelandet för att visa eventuell diagnostisk information som returneras av servern.

### Konfigurera analystillägg med webbredigering

Vid användning av Tableau Cloud\-webbredigering väljer du Analys \> Analystillägg > Hantera anslutning ....

Välj vilken typ av anslutning du vill göra och fyll därefter i den nödvändiga anslutningsinformationen.

![Dialogrutan Redigera anslutning för TabPy.](/tableau/current/sv-se/pro/desktop/sv-se/Img/analytics-extensions-edit-connection.png)

- Information för Tableau Server finns i ”Konfigurera anslutning med analystillägg” ([Windows](https://help.tableau.com/current/server/sv-se/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/config_r_tabpy.htm)).

### Använda analystillägg med webbredigering

Om du vill använda ett analystillägg väljer du Analys \> Analystillägg > Utforskaren för anpassade funktioner ... och väljer därefter analystillägget som du vill använda för arbetsboken.Du kan bara använda ett analystillägg per arbetsbok.

![Dialogrutan Analystilläggsanslutningar, som visar att en TabPy-anslutning väljs.](/tableau/current/sv-se/pro/desktop/sv-se/Img/analytics-extensions-choose-connection.png)

## SCRIPT-funktioner för uttryck

En serie med fyra SCRIPT-funktioner som du kan använda för att lägga in uttryck i analystillägg och returnera ett resultat.Funktionerna är följande:

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

Mer information och exempel finns i [SCRIPT\_-funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm#SCRIPTfunc).

Eftersom det krävs en del nätverksarbete för att ansluta till ett analystillägg är det oftast bäst att lägga in alla data samtidigt, i stället för som enskilda radvärden, då det är möjligt.Om du till exempel ställer in adressering på Cell (t.ex. genom att klicka på fältet i vyn och välja Compute Along (Beräkna längs) > Cell) gör Tableau ett separat anrop per rad (som genereras av varje markering i visualiseringen) till analystillägget.Beroende på storleken på data kan detta resultera i ett mycket stort antal enskilda celler.

**Obs!** Anrop förutsätter att en enda kolumn returneras, med samma antal rader som skickades till funktionen.

Det enklaste sättet att se till att anropen till analystillägget är effektiva är att gå till Redigera tabellberäkning, välja Specifika dimensioner och markera kryssrutan bredvid varje dimension som du vill använda för adressering.När du gör det genereras ett enda anrop till analystillägget för hela visualiseringen.Dimensioner som lämnas omarkerade partitioneras och genererar ett separat anrop för varje medlem i visualiseringen.Om visualiseringen innehåller många markeringar kan det vara bra att välja Pausa automatiska uppdateringar när du väljer dimensioner för att förhindra frekventa körningar av beräkningen innan den har beräknats korrekt.

![](/tableau/current/sv-se/pro/desktop/sv-se/Img/r_extentions_IMG.png)

## Köra frågor direkt mot externa analysmodeller

Det finns fyra sammanhängande funktioner som direkt kan köra frågor mot en driftsatt modell i analystillägget.Det gör att du slipper skriva långa beräkningar i en skriptfunktion.Tillsammans kallas de för `MODEL_EXTENSION`\-funktionerna, och precis som skriptfunktionerna som nämnts ovan finns det fyra iterationer:

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

Den enda skillnaden mellan de fyra funktionerna är vilka värden de returnerar.En `MODEL_EXTENSION_BOOL`\-funktion returnerar till exempel ett booleskt värde.För att använda MODEL\_EXTENSION-funktionerna krävs en driftsatt modell i den externa analystjänsten, och tjänsten måste ha stöd för direktfrågor med modellen.

Obs! Endast TabPy\-modeller stöder MODEL\_EXTENSION-funktioner.

### MODEL\_EXTENSION-funktionens delar

![](/tableau/current/sv-se/pro/desktop/sv-se/Img/r_extentions_IMG_4.png)

**A.**Modellen som du anropar.Namnet på modellen måste matcha den driftsatta modellen.  
**B.**Modellens indata.Fråga administratören vilka indata som förväntas av den modell du använder.  
**C.**Värdena som skickas från Tableau till modellen.

Mer information och exempel finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm)

Eftersom dessa SCRIPT-funktioner är tabellberäkningar tillämpas adressering och partitionering.(En förklaring av dessa begrepp finns i [Grunderna: adressering och partitionering](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations.htm#Basics).)Tableau gör ett anrop till ett analystillägg per partition.Det betyder att för varje dimension som beräkningen partitioneras mot så görs ett anrop för varje medlem i dimensionen som finns med i visualiseringen.Därför rekommenderar vi att dimensioner används med adressering såvida inte partitionering krävs.

## TabPy

Python är ett populärt högnivåspråk med många tillämpningsområden.Genom att skicka Python-kommandon till ett analystillägg kan du till exempel förutse kundomsättningen eller köra attitydanalyser.

Tableau Python Server (TabPy) är en del av Tableaus växande utbud av utökningsalternativ.Information om hur du installerar TabPy finns på den här [GitHub-sidan](https://github.com/tableau/TabPy).Mer information om vad du kan göra med Python i Tableau finns i [Skapa program för avancerad analys med TabPy](https://www.tableau.com/sv-se/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916) (på engelska).

### Utforskaren för anpassade funktioner för driftsatta modeller

Driftsatta modeller kan innehålla schemainformation som en beskrivning, vilken typ av argument de tar, vilka deras utdata är och liknande dokumentation.Utforskaren för anpassade funktioner kan läsa schemat och tillhandahålla tidpunktsbaserad dokumentation för dem som använder modellen.

En driftsatt `translateToEnglish`\-modell kan till exempel se ut så här:

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

Utforskaren för anpassade funktioner visar den informationen och visar användaren exakt vad modellen är till för och vad som behöver uppdateras för att integrera användarens data.

![Utforskaren för anpassade funktioner visar beskrivningen, indata, utdata och syntax för en driftsatt modell](/tableau/current/sv-se/pro/desktop/sv-se/Img/custom_function_explorer.png)

#### Använda utforskaren för anpassade funktioner

Du kan behöva utföra några eller alla av de här stegen, beroende på din nuvarande konfiguration:

1. Driftsätt en TabPy-server.Mer information finns i [TabPy-dokumentationen på GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) (på engelska).
    - **Obs!** Utforskaren för anpassade funktioner kräver TabPy version 2.12.2 eller senare.Mer information om att uppdatera din TabPy-version finns i [GitHub-dokumentation](https://github.com/tableau/TabPy/blob/master/docs/server-install.md) (på engelska).
2. Starta en TabPy-server med en driftsatt modell.
3. Aktivera analystilläggsanslutningen i Tableau.
    - I Tableau Desktop: Menyn Hjälp > Inställningar och prestanda > Hantera anslutningen till analystillägg ...
    - På webben: Menyn Analys > Analystillägg > Utforskaren för anpassade funktioner
4. Ange **Värdnamn** och **Port**.

När du är i en arbetsbok med en dataanslutning och analystillägg anslutna till en TabPy-instans som körs kan du använda utforskaren för anpassade funktioner:

1. Från ett kalkylblad med datakällan ansluten går du till menyn Analys > Utforskaren för anpassade funktioner för analystillägg (på webben går du till Analys > Analystillägg > Utforskaren för anpassade funktioner ...).
2. Välj den du vill ha och klicka på knappen Kopiera till Urklipp.

- Endast modeller med parametern `is_public=True` visas i listan.Den här parametern är False som standard.Modeller där `is_public=False` är fortfarande tillgängliga att använda som modelltilläggsberäkningar, de visas bara inte i utforskaren för anpassade funktioner.
- Om utforskaren för anpassade funktioner verkar tom eller saknar en driftsatt modell som du vill använda ska du verifiera att `is_public` är inställt på True för den driftsatta modellen.Mer information finns i [TabPy-dokumentationen på GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) (på engelska).
- Om en driftsatt modell inte har något schema är utforskaren för anpassade funktioner mindre användbar, men har fortfarande alternativet **Kopiera till Urklipp**.

4. Skapa en ny beräkning och, för funktionen, klistra in syntaxen som har kopierats till Urklipp.
5. Byt ut en **InputField**\-platshållare mot fältet i din datakälla som du vill använda i modellen.
    - Observera att du måste aggregera indata, som för alla tabellberäkningar.För strängar är MIN, MAX och ATTR möjliga aggregeringar.

Einstein Discovery

Einstein Discovery är ett kraftfullt analysverktyg i Salesforce som drar nytta av maskininlärning för att ge insikter och göra förutsägelser.Einstein Discovery kräver en licens för Einstein Analytics Plus, Tableau CRM Plus eller Einstein Predictions, som finns tillgängliga mot en extra kostnad.Mer information finns i [Åtkomstkrav](https://help.tableau.com/current/pro/desktop/sv-se/einstein_discovery_predictions.htm#Requirem).

Mer information om Einstein Discovery finns i [Komma igång med Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) och [Förklara, förutse och vidta åtgärder med Einstein Discovery](https://help.tableau.com/current/pro/desktop/sv-se/%3Chttp://F%C3%B6rklara, förutse och vidta åtgärder med Einstein Discovery i Salesforce>) i Salesforce-hjälpen.Du kan även utöka dina kunskaper med [Gain Insight with Einstein Discovery (Få större insikt med Einstein Discovery)](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) i [Trailhead](https://trailhead.salesforce.com/en/home).

**Obs!** Einstein Discovery i Tableau drivs av [salesforce.com](https://www.salesforce.com/).I ditt avtal med [salesforce.com](https://www.salesforce.com/) kan du läsa om de villkor som gäller.

### Integrera Einstein Discovery-modeller i Tableau

Med Tableau anslutet till analystillägget Einstein Discovery kan du bädda in prognoser direkt i de beräknade fälten och Tableau-tabelltillägg.I Salesforce använder du Model Manager (Modellhanteraren) för att automatiskt generera ett skript för tabellberäkning, som du sedan klistrar in i ett beräknat fält som du vill använda i en Tableau-arbetsbok.Tabellberäkningsskriptet använder prediktiva modeller i Salesforce genom att anropa prognos-ID:t och skicka de data som krävs för modellen.

**Obs**! Du kan inkludera ytterligare parametrar (valfritt) i skriptet som har genererats av Model Manager för att användas med tabellberäkningar eller Tableau-tabelltillägg.Se [Lägg till valfria parametrar till skriptet som har genererats av Model Manager](#OptionalParams) för mer information.

#### Bädda in en prognos i en beräkning

1. Öppna ditt Salesforce-konto för Einstein Discovery och gå till Model Manager (Modellhanteraren).Välj en modell som du vill integrera med Tableau.Gå till fliken för modeller och välj Edit Settings (Redigera inställningar) > Create Tableau Table Calculation (Skapa Tableau-tabellberäkning).
    
    ![Förutsägelseinställningar för en modell som heter Maximera leverans i tid, med en expanderad snabbmeny för att visa alternativet Skapa Tableau-tabellberäkning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/EDpredictions_calcscript_modelmgr.png)
    
    Model Manager (Modellhanteraren) genererar ett skript som innehåller ID:t för den förutsägelsedefinition som du vill använda, fälten (variablerna) som används i modellen och motsvarande källfält i Tableau.
    
    ![Ett fönster för en Tableau-tabellberäkning med ett kodavsnitt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/EDpredictions_calcscript.png)
2. Klicka på Copy to Clipboard (Kopiera till Urklipp).
3. Välj Analys \> Skapa beräknat fält i en Tableau-arbetsbok och klistra in det genererade skriptet i beräkningsredigeraren.
    
    Ersätt fältnamnen i varje ATTR- eller SUM-funktion med namnet på det matchande fältet i Tableau-data och spara sedan det beräknade fältet.
    
    ![Ett kodavsnitt som visar ett skript som definierar en förutsägelsemodell för leverans i tid.](/tableau/current/sv-se/pro/desktop/sv-se/Img/EDpredictions_calcfieldscript.png)
    
    Beräkningen kan användas som vilken annan Tableau-beräkning som helst.Mer information finns i [SCRIPT-funktioner för uttryck](#SCRIPT) nedan.
    
    När skriptet körs skickas en förutsägelsebegäran (med indata) till förutsägelsedefinitionen i Salesforce.Einstein Discovery returnerar resultatet till Tableau, där det visas i arbetsbladet eller på instrumentpanelen.

#### Bädda in en prognos i ett Tableau-tabelltillägg

Det skript som genereras av Model Manager kan även användas för att skapa ett Tableau-tabelltillägg.För att använda ett skript som har genererats av Model Manager för en tabelltillägg ska du ta bort delen SCRIPT\_REAL från skriptet och endast inkludera förfrågningstexten som finns inom klammerparenteserna.

#### Lägg till valfria parametrar till skriptet som har genererats av Model Manager

Du kan inkludera ytterligare parametrar (valfritt ) i skriptet som har genererats av Model Manager.Dessa parametrar är helt valfria. Skriptet fungera med eller utan dem.Dessa valfria parametrar kan användas med antingen ett beräknat fält eller med ett tabelltillägg.

<table style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 20%"><col style="width: 30%"><col style="width: 50%"></colgroup><thead><tr><th>Valfria parametrar</th><th><p>Syntax</p></th><th>Beskrivning</th></tr></thead><tbody><tr><td>maxMiddleValues</td><td><code>"maxMiddleValues": integer</code></td><td><p>Anger antalet övre prediktorer som ska returneras i svaret.</p><p>Satt till ett heltal.</p><p>Kan endast användas med regressions- och binära klassificeringsmodeller.</p></td></tr><tr><td>maxPrescriptions</td><td><code>"maxPrescriptions": integer</code></td><td><p>Anger det maximala antalet förbättringar som ska returneras i svaret.</p><p>Satt till ett heltal.</p><p>Kan endast användas med regressions- och binära klassificeringsmodeller.</p></td></tr><tr><td>showMultiClassProbabilities</td><td><code>"showMultiClassProbabilities": boolean</code></td><td><p>Välj om du vill visa sannolikheterna för en klassificeringsmodell med flera olika klasser.</p><p>Satt till sant eller falskt.</p><p>Kan endast användas med klassificeringsmodell med flera olika klasser.</p></td></tr></tbody></table>

Följande exempelskript visar hur du kan använda dessa valfria parametrar i ett skript för ett beräknat fält.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Ett exempel på funktionen SCRIPT\_REAL med skript för Einstein Discovery-prediktionsmodell har lagts till en Tableau-beräkning som en analystillägg vilket visar användningen av valfria parametrar](/tableau/current/sv-se/pro/desktop/sv-se/Img/EDpredictions_optionalparams.png)

Nästa exempel visar användningen av detta skript med en tabelltillägg.Inkludera endast skriptet inom klammerparenteserna för ett tabelltillägg.Inkludera inte funktionen SCRIPT\_REAL och attribut utanför klammerparenteserna.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Exempel på skript för Einstein Discovery-prediktionsmodellen som har lagts till i ett Tableau-tabelltillägg och som visar användning av valfria parametrar](/tableau/current/sv-se/pro/desktop/sv-se/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R är ett programmeringsspråk med öppen källkod och en programvarumiljö för statistisk databehandling och grafik.

**Viktigt:** Från och med version 2026.3.0 använder nya Rserve-anslutningar HTTP som standard i stället för TCP.Du kan fortfarande konfigurera Rserve-anslutningar över TCP, och även om det för närvarande inte finns något utfasningsdatum för TCP-anslutningar så _kommer_ de så småningom att bli inaktuella.

När de har blivit inaktuella krävs HTTP för alla anslutningar till Rserve.Vi rekommenderar att du migrerar befintliga Rserve TCP-anslutningar till HTTP innan de blir inaktuella.Om du gör det nu behöver du inte göra några ytterligare ändringar när Rserve TCP väl blivit inaktuellt.Mer information om hur du växlar en befintlig Rserve-anslutning från TCP till HTTP finns i Migrera Rserve-anslutningar från TCP till HTTP i dokumentationen för [Tableau Cloud](https://help.tableau.com/current/online/sv-se/rserve_tcp_to_http.htm) eller Tableau Server ([Windows](https://help.tableau.com/current/server/sv-se/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/rserve_tcp_to_http.htm)).

### Implementera Rserve-anslutningar

Tableau Desktop kan ansluta till R via klartext eller SSL-krypterad trafik.Fråga systemadministratören vilken typ du ska använda.

### Mellanliggande certifikatkedja för Rserve-analystillägg

**Obs!** Användare behöver inte använda Tableau Server för att ansluta Tableau Desktop till Rserve.

Du måste installera en fullständig certifikatkedja på Tableau Desktop\-datorer (Windows och Mac) som ansluter till en extern Rserve-anslutning via Tableau Server. Det här kravet beror på hur Rserve hanterar handskakningen vid säkra anslutningar.

Det räcker inte att importera ett rotcertifikat på Tableau Desktop. Hela certifikatkedjan måste importeras till klientdatorn.

## MATLAB

MATLAB är ett högnivåspråk som ansluter via API:et för analystillägg som du kan använda för att utföra beräkningsintensiva uppgifter snabbare än med traditionella programmeringsspråk som C, C++ och Fortran.Du kan använda MATLAB med många olika program, t.ex. signal- och bildbearbetning, kommunikation, kontrolldesign, testning och mätning, ekonomiska modeller och analyser och beräkningsbiologi.Kontakta [supporten för MATLAB](mailto:EISupport_Tableau@mathworks.com) om du vill ha mer information om hur du konfigurerar MATLAB-servern för Tableau.

Mer information om vad du kan göra med MATLAB i Tableau finns i [Använda MATLAB-modeller och -algoritmer i Tableau](https://www.tableau.com/sv-se/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016).

## Dela en arbetsbok som kräver en anslutning till analystillägg

Du kan behöva skicka en arbetsbok som innehåller funktioner för analystillägg till andra användare, som kanske använder andra exemplar av Tableau Desktop på andra datorer.Andra användare kan också ladda ner en arbetsbok från Tableau Server som innehåller funktioner för analystillägg.Om du delar arbetsboken med andra måste de konfigurera anslutningar till analystillägget på sina datorer.

## Publicera en arbetsbok som kräver en anslutning till analystillägg

- Information för Tableau Server finns i ”Konfigurera anslutning med analystillägg” ([Windows](https://help.tableau.com/current/server/sv-se/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/config_r_tabpy.htm)).

Efter publiceringen måste du välja vilken av de konfigurerade analystilläggen som ska associeras med arbetsboken.

![Ett varningsmeddelande som dyker upp när ingen koppling har valts för arbetsboken.](/tableau/current/sv-se/pro/desktop/sv-se/Img/R_extentions_IMG_2_500x430.png)

## Andra artiklar i det här avsnittet