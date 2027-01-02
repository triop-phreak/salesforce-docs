---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66d24cc64c8c9903cd3a5c756fbe44906520296693091350804f055db161a535
title: Analyserade fält i Förklara data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a428dfb6b2c1ea9152e9488273adbc547ff1f61a7fff91ca3cd738d44ceb727
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Analyserade fält i Förklara data

Förklara data kör en statistisk analys på en instrumentpanel eller ett blad för att hitta utstickande markeringar, eller specifikt på en markering du väljer. Analysen tar också hänsyn till eventuellt relaterade datapunkter från datakällan som inte är representerade i den aktuella vyn.

Förklara data inkluderar eventuellt inte alla kolumner från datakällan i analysen. I många fall kommer vissa typer av fält automatiskt att uteslutas från analysen. Mer information finns i [Fält som är uteslutna som standard](#DefaultExcFields).

![Visa Förklara data-analyserade fält.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_viewfields.gif)

**Obs!** Dimensioner med fler än 500 unika värden kommer inte att beaktas för analys (såvida inte utvecklaren tillåter det i inställningarna för Förklara data).

Alla användare kan se information om vilka fält som ingår eller utesluts i den aktuella analysen. Skapare och Explorers som har redigeringsbehörighet kan redigera fälten som används av Förklara data för statistisk analys.

## Visa fält som analyserats av Förklara data

När du expanderar en förklaring till ett mätvärde som bidrar till mätvärdet på markeringen visas en länk som anger antalet fält som beaktas i analysen längst ner i rutan Dataguide.

![Förklara data-information med en länk för att visa de 14 av 23 fält som är relevanta för det högre summavärdet.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_fieldslink.png)

Klicka på länken för att se listan över fält som ingår i eller utesluts från den aktuella statistiska analysen.

När en datakälla innehåller fler än 1 000 dimensioner eller mätvärden som inte visas får du eventuellt upp en avisering som frågar om du vill att Förklara data ska beakta fler fält. Klicka på Förklara allt för att köra en analys som inkluderar fler fält. Analysen kan ta längre tid att slutföra.

#### Visa fält som används av Förklara data för statistisk analys

1. [Kör Förklara data på instrumentpanel, blad eller markering](https://help.tableau.com/current/public/desktop/sv-se/explain_data_basics.htm#RunExD).
2. Klicka på ett mätvärdesnamn i rutan Dataguide under **Bidrar till värdet på**.  
      
    ![Förklara data-information om en analyserad markering, med en text om ett summavärde på 8 800 som är högre än förväntat markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_viewfields1.png)
3. Klicka på länken _antal-fält_ längst ned i rutan.  
      
    ![Förklara data-information om en analyserad markering, med texten ”14 av 23 fält” markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_viewfields2.png)

## Ändra fält som används för statistisk analys

Skapare och Explorers som har redigeringsbehörighet kan välja fält som ska inkluderas eller uteslutas från den statistiska analysen på fliken Fält i dialogrutan inställningar för Förklara data.

![Fönstret Förklara data-inställningar med information om datainställningarna, inklusive fält och datatyper.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_settings.png)

När en datakälla innehåller dimensioner med ett stort antal unika värden (upp till 500) kommer dessa fält inte att beaktas för analys.

#### Redigera de fält som används av Förklara data för statistisk analys

Inställningarna för de analyserade fälten tillämpas på datakällsnivå.

1. Kör Förklara data på en markering när du redigerar en vy.
2. I rutan Dataguide klickar du på inställningsikonen längst ner i rutan. Eller klicka på knappen Redigera i vyn Analyserade fält ([så här öppnar du analyserade fält](#ViewAnalyzed)).  
      
    ![Knappen Redigera i rutan Analyserade fält.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_editfields.png)
3. Klicka på fliken Fält i dialogrutan Inställningar för Förklara data.
4. Klicka på en listrutepil bredvid ett fältnamn, välj Automatisk eller Inkludera aldrig och klicka sedan på OK.  
      
    Observera att fälten måste ha minst 500 unika värden för att inkluderas i analysen.  
      
    ![Fönstret Förklara data-inställningar med ett mätvärde valt och listrutemenyn expanderad för att visa alternativ för att inkludera eller exkludera fältet.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_excludefield.png)

## Fält som är uteslutna som standard

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>Fält som är uteslutna som standard</th><th>Skäl till uteslutning</th></tr></thead><tbody><tr><td><p>Alla mätvärden som inte visas när det finns fler än 1&nbsp;000 mätvärden i datakällan.</p><p>Alla dimensioner som inte visas när det finns fler än 1&nbsp;000 dimensioner i datakällan.</p></td><td><p>Att beräkna förklaringar för fler än 1&nbsp;000 mätvärden eller dimensioner som inte visas kan ta längre tid att beräkna, ibland flera minuter. Dessa fält utesluts som standard för inledande analys, men du kan välja att inkludera dem för ytterligare analys.</p><p>I den här situationen får du eventuellt upp en avisering som frågar om du vill att Förklara data ska ta beakta fler fält. Klicka på aviseringslänken så får du mer information. Klicka på <span class="uicontrol">Förklara allt</span> för att köra en analys som inkluderar fler fält.</p></td></tr><tr><td>Fält som använder geometri, latitud eller longitud</td><td>Enbart geometri, latitud eller longitud kan aldrig utgöra förklaringar. Det är mycket troligt att en förklaring som involverar latitud eller longitud beror på en felaktig korrelation och inte utgör en trolig förklaring.</td></tr><tr><td>Dimensioner med hög kardinalitet (mätvärden med &gt; 500 medlemmar)</td><td><p>Dimensioner med hög kardinalitet tar längre tid att beräkna. Dimensioner med fler än 500 unika värden analyseras inte.</p></td></tr><tr><td>Grupper, lagerplatser eller uppsättningar</td><td>Stöds för närvarande inte.</td></tr><tr><td>Tabellberäkningar</td><td>Tabellberäkningar kan inte analyseras när tabellberäkningarna är på en annan detaljnivå än vyn.</td></tr><tr><td>Ej visualiserade mätvärden som inte kan beräknas som medelvärden</td><td>Ej visualiserade mätvärden som inte kan beräknas som medelvärden inkluderar mätvärden som är beräknade fält där beräkningsuttrycket inkluderar aggregeringar (visas som AGG-fält() när de läggs till i bladet).</td></tr><tr><td>Diskreta mätvärden och kontinuerliga dimensioner</td><td>Stöds för närvarande inte.</td></tr><tr><td>Dolda fält</td><td>Inte tillgängligt.</td></tr><tr><td>Beräknade fält med fel</td><td>Det finns inga värden att analysera.</td></tr></tbody></table>