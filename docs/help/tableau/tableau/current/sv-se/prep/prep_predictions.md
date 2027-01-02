---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed958fb7e01316bd66f0503364130f24a63127f24cd46e9faa08ad13f57bcfea
title: Lägga till Einstein Discovery-prognoser i flödet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d225793d34c608975fdc2086df3f205417e404819ad957d62cecd64604a2a678
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till Einstein Discovery-prognoser i flödet

_Stöds i Tableau Prep Builder version 2021.1.3 och senare och på webben i Tableau Cloud och Tableau Server version 2021.2.0 och senare._

Använd Einstein Discovery-baserade modeller för att samla poängförutsägelser för data i flödet. Förutsägelser kan hjälpa dig att fatta bättre underbyggda beslut och vidta åtgärder som förbättrar företagets resultat.

När dessa modeller tillämpas läggs ett nytt fält för förutsedda resultat (i form av sannolikhetspoäng eller uppskattade medelvärden) automatiskt till i flödet. Du kan även lägga till topprediktorer och toppförbättringsfält i dina flödesdata genom att välja dessa alternativ när du använder modellen. Topprediktorerna visar de faktorer som bidrog mest till förutsägelsen. Toppförbättringarna visar förslag på åtgärder som ska vidtas för att förbättra det förutsagda resultatet.

För att exempelvis förutsäga hur länge medarbetare stannar i företaget kan du bygga en modell med hjälp av historiska data (där du redan vet resultatet) i Einstein Discovery och sedan tillämpa den modellen på datauppsättningen i flödet och generera det förutsedda resultatet. Förutsägelseresultat tillämpas på radnivå, vilket gör att du kan gräva djupare i analysen i Tableau.

Om du behöver tillämpa flera modeller på datauppsättningen kan du inkludera flera förutsägelsesteg i flödet. Varje förutsägelsesteg tillämpar en enskild förutsägelsemodell på flödet. Från och med version 2021.2 kan du logga in på flera Einstein Discovery-servrar i ett enskilt flöde för att välja de modeller du behöver. I tidigare versioner var detta begränsat till en enskild Einstein Discovery-server per flöde.

**Obs!** Du måste ha en Salesforce-licens och ett användarkonto som har konfigurerats för åtkomst till Einstein Discovery om du ska kunna använda den här funktionen. Gå igenom [Förutsättningar](#Prerequisites) ovan om du vill veta mer.

## Vad är Einstein Discovery?

Einstein Discovery utökar din Business Intelligence med statistiska modeller och övervakad maskininlärning så att insikter i dina affärsdata kan identifieras, tas fram och visualiseras. Det går snabbt igenom miljontals rader med data för att hitta viktiga korrelationer, förutsäga resultat och föreslå sätt att förbättra de förutsedda resultaten.

Mer information om Einstein Discovery finns i [Komma igång med Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) och [Förklara, förutse och vidta åtgärder med Einstein Discovery](https://help.tableau.com/current/prep/sv-se/%3Chttp://F%C3%B6rklara, förutse och vidta åtgärder med Einstein Discovery i Salesforce>) i Salesforce-hjälpen. Du kan även utöka dina kunskaper med [Gain Insight with Einstein Discovery (Få större insikt med Einstein Discovery)](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) i [Trailhead](https://trailhead.salesforce.com/en/home).

**Obs!** Einstein Discovery i Tableau drivs av [salesforce.com](https://www.salesforce.com/). I ditt avtal med [salesforce.com](https://www.salesforce.com/) kan du läsa om de villkor som gäller.

## Förutsättningar

För att konfigurera och använda Einstein Discovery-förutsägelser i flödet behöver du vissa licenser, åtkomst och behörigheter i Salesforce och Tableau.

#### Salesforce-krav

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">krav</th><th class="table--plain" style="text-align: left;">beskrivning</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Salesforce-licens</b></p></td><td class="table--plain"><p>En av följande licenser:</p><ul><li>Licens för Einstein Discovery i Tableau</li><li>Tableau CRM Plus-licens</li><li>Licens för Einstein predictions</li></ul><p>De här licenserna är tillgängliga mot en extra kostnad.</p></td></tr><tr><td class="table--plain"><p><b>Salesforce-användarkonto</b></p></td><td class="table--plain"><p>Konto som har konfigurerats för åtkomst till Einstein Discovery.</p><p>Om du använder licensen för Einstein Discovery i Tableau måste användarkontot ha tilldelats behörigheten <b>View Einstein Discovery Recommendations Via Connect API</b> (Visa Einstein Discovery-rekommendationer via API-anslutning).</p><p>Om du använder antingen licensen för Tableau CRM Plus eller för Einstein predictions.</p><ul><li>För att få förutsägelser med hjälp av Einstein Discovery-modeller som redan har driftsatts måste kontot ha tilldelats systembehörigheten <b>Visa Einstein Discovery-rekommendationer</b>.</li><li>För att kunna bygga, distribuera och hantera prognoser i Einstein Discovery måste kontot ha tilldelats behörigheten <b>Hantera Einstein Discovery</b>.</li></ul><p>Mer information om hur du konfigurerar användarkonton finns i <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Länk till hjälpavsnittet Set Up Einstein Discovery (Konfigurera Einstein Discovery) i Salesforce-hjälpen." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Set Up Einstein Discovery (Konfigurera Einstein Discovery)</a> i Salesforce-hjälpen.</p></td></tr><tr><td class="table--plain"><p><b>Administratörsinställningar</b></p></td><td class="table--plain"><p>Salesforce-administratörer måste:</p><ul><li><b>Tableau Prep-tillägg</b>: Konfigurera Salesforce för att <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">skapa ett externt klientprogram</a> (rekommenderas) eller <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">skapa ett anslutet program</a> (inaktuell) för Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">grundläggande</a>). Krävs endast för Tableau Server.</li></ul></td></tr></tbody></table>

#### Förutsättningar för Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">krav</th><th class="table--plain" style="text-align: left;">beskrivning</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licens och behörigheter för Tableau Prep</b></p></td><td class="table--plain"><p>Creator-licens</p><p>Som Creator måste du kunna logga in på Salesforce-organisationskontot för att få tillgång till förutsägelsedefinitioner och lägga till modeller i flödet.</p></td></tr><tr><td class="table--plain"><p><b>Tableau-användarkonto</b></p></td><td class="table--plain"><p>I Tableau Server och Tableau Cloud version 2021.2 och senare kan användare spara inloggningsuppgifterna för sitt Salesforce-användarkonto tillsammans med sitt Tableau-användarkonto.</p><p>Mer information om att ansluta till Salesforce-data finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_connect.htm#salesforce_data" class="xref">Ansluta till Salesforce-data</a>.</p></td></tr><tr><td class="table--plain"><b>Administratörsinställningar</b></td><td class="table--plain"><p>Tableau Server-administratörer måste konfigurera Tableau Server för att integreras med Einstein Discovery för Tableau Prep. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Konfigurera Einstein Discovery-integration</a> i Tableau Server-hjälpen.</p></td></tr></tbody></table>

## Lägga till förutsägelsedata till flödet

**Obs!** I version 2021.1.4 och tidigare kan flöden som innehåller förutsägelsesteg endast köras manuellt i Tableau Prep Builder.

För att tillämpa Einstein Discovery-förutsägelser på ditt flöde behöver du:

- Åtkomst till en Salesforce-organisation.
- Åtkomst till Tableau Prep Builder version 2021.1.3 eller senare.
- För att skapa eller köra flöden på webben: åtkomst till Tableau Cloud eller Tableau Server version 2021.2 eller senare som har aktiverats för Einstein Discovery-förutsägelser.
- Modeller för Einstein Discovery-förutsägelser som har driftsatts i Salesforce.
- Källdata i Tableau Prep med fält som matchar modellfälten som krävs av modellen för Einstein Discovery-förutsägelser.

1. Öppna Tableau Prep och anslut till en datakälla.
2. Utför eventuella rensningsåtgärder vid behov.
3. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) och välj Förutsägelse från menyn Lägg till.
    
    ![En meny för en Tableau Prep-flödeslinje är öppen och alternativet Förutsägelse är valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_predictions_menu.png)
4. Gör något av följande i rutan Förutsägelse på fliken Inställningar, beroende på version:
    
    - **Version 2021.2 och senare**: Anslut till Salesforce-servern i listrutan Anslutning eller välj Salesforce-server i listan om du redan har en upprättad anslutning.
        
        ![Fliken Inställningar är vald och menyn Anslutning är öppen. Salesforce är valt.](/tableau/current/sv-se/prep/sv-se/Img/Prep_predictions_select_connection.png)
    - **Version 2021.1.4 och tidigare**: Klicka på Anslut till Einstein Discovery.
        
        ![Ett felmeddelande som uppmanar dig att ange Salesforce-inloggningsuppgifter för att ansluta till Einstein Discovery.](/tableau/current/sv-se/prep/sv-se/Img/prep_predictions_signin.png)
    
    När du ansluter för första gången öppnas en webbsida där du ombeds logga in på ditt Salesforce-konto med dina inloggningsuppgifter för Salesforce. När du har loggat in öppnas en webbsida som frågar om du tillåter att Tableau kommer åt dina Salesforce-data. Klicka på **Tillåt** för att fortsätta, och stäng sedan fliken som öppnas i webbläsaren.
5. Klicka på Välj förutsägelsedefinition. Då öppnas listan över driftsatta modeller som du har tillgång till. Modellerna byggs och driftsätts i Salesforce med Einstein Discovery. Mer information om prediktiva modeller finns i [Om modeller](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) i Salesforce-hjälpen.
    
    ![Skärmen Förutsägelse är inställd på fliken Inställningar. Knappen Välj förutsägelsedefinition är vald.](/tableau/current/sv-se/prep/sv-se/Img/prep_predictions_definition1.png)
6. I dialogrutan Förutsägelsedefinitioner väljer du den förutsägelsedefinition som mappar till datauppsättningen. För att generera förutsedda resultat med hjälp av flödesdata måste alla fält i modellen mappas till ett motsvarande flödesfält.
    
    ![Dialogrutan Förutsägelsedefinitioner visar en tabell med definitioner. Förutsägelse av medarbetarretention är valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_predictions_definition2.png)
7. I avsnittet Alternativ väljer du upp till tre toppredikatorer och förbättringar som ska ingå i dina flödesdata. Detta är kompletterande data som du kan lägga till i ditt flöde.
    
    - Topprediktorer anger vilka faktorer som bidrog mest till det förutsagda resultatet.
    - Toppförbättringar föreslår åtgärder för att förbättra det förutsagda resultatet.
    
    ![Fliken Inställningar, med kryssrutorna Topprediktorer och Toppförbättringar markerade under rubriken Alternativ.](/tableau/current/sv-se/prep/sv-se/Img/prep_predictions_options.png)
8. I avsnittet Mappa fält mappar du flödesfälten till modellfälten.
    
    - Alla modellfält måste mappas till ett motsvarande flödesfält.
    - Fältnamn som matchar exakt mappas automatiskt.
    - Det går inte att mappa samma flödesfält till flera modellfält.
    - Datatyperna för modellfält och flödesfält måste stämma överens.
        
        Om ditt flödesfält har tilldelats en annan datatyp måste du ändra det så att det matchar den datatyp som har tilldelats modellfältet.
        
        Om du vill ändra datatypen klickar du bara på datatypen för flödesfältet i avsnittet Mappa fält och väljer sedan den nya datatypen i menyn. Det går att ändra datatypen i ett senare rensningssteg.
        
        Mer information om hur man ändrar datatyper finns i [Granska de datatyper som tilldelats dina data](https://help.tableau.com/current/prep/sv-se/prep_explore.htm#reviewdatatypes).
    
    ![Alternativ för Mappa fält, inklusive dimensioner och mätvärden.](/tableau/current/sv-se/prep/sv-se/Img/prep_predictions_map_fields.png)
9. För att tillämpa inställningarna och köra modellen mot dina data klickar du på Verkställ. Förutsägelseresultaten visas i rutan Profil och i datarutnätet.
    
    Om du ändrar några inställningar kan du klicka på Verkställ igen för att köra om modellen med de ändringar du har gjort. Om du går ur steget Förutsägelse innan du klickar på Verkställ körs inte modellen och ändringarna går förlorade.
    
    ![Tableau Prep Builder-flödet som visar en förutsägelse som har lagts till i flödet.](/tableau/current/sv-se/prep/sv-se/Img/prep_predictions_results.png)

### Granska dina resultat

Efter att ha tillämpat den prediktiva modellen på flödesdata kan du generera flödesutdata och använda den nya datakällan för att analysera de förutsagda resultaten på radnivå i Tableau. Vi tittar på ett exempel för att förstå förutsägelsemodellens resultat.

I det här ämnet tillämpade vi en förutsägelsemodell som visar hur länge medarbetare stannar i företaget på våra medarbetardata i Tableau Prep. Det gav oss en poäng som anger hur sannolikt det är att en medarbetare kommer att stanna i företaget.

Resultatet blev följande:

![En tabell med ett fält i kolumnen Anställnings-ID valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_predictions_results2.png)

Vi tittar på vad de här resultaten visar för medarbetare 2:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fråga</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Prognos</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Var finns detta?</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hur troligt är det att den här medarbetaren kommer att stanna kvar?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einstein Discovery förutsäger att personen med 81,38&nbsp;% chans kommer att stanna kvar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Fältet Förutsägelse</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vilka faktorer påverkar detta resultat?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Åren med nuvarande chef minskar chansen att den anställde stannar kvar med 2,2&nbsp;%.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Fält för Prediktor 1 (topprediktor)</p><p>Påverkan för Prediktor 1 (topprediktorns procentuella påverkan)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vad kan förbättra detta förutsagda resultat?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Att höja medarbetarens månadsersättning till mellan 4&nbsp;923 och 5&nbsp;725 ökar sannolikheten för att medarbetaren stannar kvar med 3,86&nbsp;%.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Fält för Förbättring 1 (toppförbättring)</p><p>Påverkan för Förbättring 1 (procentuell effekt av rekommenderad förändring)</p></td></tr></tbody></table>