---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a5f286f074e3c3bd5e205302d8f42ba04f65bfd5012265d8ef3b9cf54558217
title: Tableau-semantik
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5b92bc3b7ac96ca161e0a2d1d3e762c15428159d648a92a48178369a03acaad
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau-semantik

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Data Cloud och Tableau Next har stöd för att skapa semantiska modeller med [Tableau-semantikplattformen](https://www.tableau.com/sv-se/blog/what-is-tableau-semantics).Mer information finns i [Skapa en semantisk modell i Tableau-semantik](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) och [Om semantiska modeller](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5).

Dessa semantiska modeller kan användas direkt i Data Cloud och Tableau Next, men de kan även användas som en datakälla i Tableau.

Kopplingen för Tableau-semantik släpptes med Tableau Desktop 2025.2.Den här kopplingen kopplar smidigt Tableau till Tableaus semantikmodeller som skapats i Data Cloud eller Tableau Next och finns för Tableau Desktop och Tableau Cloud.

## Ansluta i Tableau Cloud eller Tableau Desktop

Slutför följande steg för att ansluta till en Tableau-semantikmodell i Tableau Cloud eller Tableau Desktop (version 2025.2 och senare).De första stegen är desamma som för Data Cloud-kopplingen.

1. Välj **Ny datakälla** på menyn **Data**.(Om du precis har startat Tableau Desktop hoppar du över det här steget.)
2. I rutan **Anslut**, i delen **Till en server**, väljer du **Tableau-semantik**.
3. Logga in och tillåt åtkomst när du uppmanas göra det.
    
    > [!TIP]
    > 
    > Instans-URL:en ska vara den namngivna URL:en, till exempel `https://mycompany.my.salesforce.com`, och inte `login.salesforce.com` eller en URL som innehåller texten ”lightning".Du hittar instans-URL:en på sidan My Domain under Salesforce Setup.Från din Salesforce-organisation: Klicka på **kugghjulsikonen** (Setup).I snabbsökningsrutan söker du efter och väljer **My Domain**.Hitta fältet **Current My Domain URL**.
4. Välj datautrymme.

## Ansluta i Tableau Server

Följ de relevanta stegen för att [ansluta Tableau Server till Salesforce Data Cloud](https://help.tableau.com/current/server/sv-se/config_oauth_sfdc_cdp.htm).

## Använda kopplingen för Tableau-semantik

En semantisk modell innehåller per definition mer än bara data.Den semantiska informationen i modellen hämtas även av kopplingen med hjälp av semantiska metadatafrågor.Semantiska frågor använder en frågesyntax som inte anger hur data ska hämtas (vilka kopplingar som används, hur de ska aggregeras och så vidare) utan istället begär de data som behövs och överlåter resten åt källans semantiska modell.

Extrakt är inte tillgängliga för Tableau-semantik på grund av mängden funktioner som är beroende av källdatamodellen.

Semantiska kopplingar fungerar inte riktigt likadant som standardkopplingar.Vissa Tableau-funktioner påverkas när du använder en semantisk datakälla.Det påminner om funktionsbegränsningarna eller skillnaderna när du [använder kubdatakällor](https://help.tableau.com/current/pro/desktop/sv-se/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source) och beror på den kontroll som upprätthålls av källtekniken.

De flesta funktioner fungerar som väntat, men det förekommer vissa platser där beteendena är annorlunda.Ibland kan Tableau-funktioner läggas till ovanpå den semantiska modellen, men ibland blockeras Tableau-funktionerna helt.

Många semantiska funktioner fungerar normalt, bland annat (men inte begränsat till):

- Klasser
- Beräknade fält – med vissa begränsningar: ATTR- och användarfunktioner är inte tillgängliga
- Anpassade datum
- Duplicera ett fält – med vissa begränsningar: det går inte att redigera en kopia för beräkningar från den semantiska modellen
- Fält egenskaper – konvertering mellan mätvärde och dimension eller mellan kontinuerligt och diskret
- Geografiska fält
- Grupper
- Dölja fält
- Hierarkier
- Bildroll för URL-fält
- Ordna datarutan efter tabeller eller mappar
- Ge fältmedlemmar nya alias
- Byta namn på fält
- Sortering
- Ställa in standardfärger och -former
- Dela upp fält

Datakällor som använder kopplingen Tableau-semantik kan publiceras till Tableau Cloud eller Tableau Server.

### Lagerfunktioner

Tableau-funktioner kan ibland läggas till ovanpå källans semantiska modell.Detta gäller vanligtvis funktioner som har skapats i den semantiska modellen, men som kan ändras i Tableau.

Exempel på funktioner som ursprungligen har skapats i den semantiska modellen men som kan utökas (skapas, redigeras eller ändras) i Tableau:

- **Fältbeskrivningar** kan redigeras eller skapas lokalt.
- **Standardaggregeringen** hämtas från den semantiska modellen, men kan ändras i Tableau.Detta påverkar bara standardaggregeringen när fältet används i en Tableau-visualisering.
- **Standardsortering**, liksom all sortering i en visualisering, utförs av Tableau och skickas inte tillbaka till källan.
- **Nummerformatet** hämtats från den semantiska modellen, men kan ändras i Tableau.
- Det kan vara tillåtet att **ändra datatyp** beroende på var fältet kommer ifrån:
    - För fält från den semantiska modellen måste användarna göra eventuella ändringar av datatyper i källan och inte i Tableau.
    - För fält som skapats i Tableau kan datatypen ändras i Tableau.
- **Parametrar** från källans semantiska modell förblir tillgängliga och nya parametrar kan läggas till lokalt i Tableau.

Om de här semantiska definitionerna ändras i den underliggande modellen överförs inte uppdateringarna till Tableau eftersom Tableau har gjort anspråk på lokal kontroll.Om du vill gå tillbaka till definitionerna från källans modell rensar eller återställer du definitionen (rensar sorteringen eller återställer fältnamnet till exempel).I vissa fall, till exempel när du hämtar en fältbeskrivning eller parameter, kan du rensa fältbeskrivningen eller ta bort parametern och sedan uppdatera eller läsa in datakällan igen.

### Funktioner som styrs av den semantiska modellen

Definitioner för semantiska modeller prioriteras ibland och blockerar Tableau-anpassningar.Detta gäller oftast semantikspecifika funktioner, som att ändra datatyper.Tableau respekterar den semantiska modellens definitioner och tillåter inte lokala ändringar.

Funktioner som inte är tillgängliga när du använder en semantisk koppling:

- Det går inte att skapa **uppsättningar** i Tableau, och uppsättningar som skapats i den semantiska modellen är inte tillgängliga i Tableau.
- Det går inte att skapa **kombinerade fält** i Tableau, och kombinerade fält som skapats i den semantiska modellen är inte tillgängliga i Tableau.
- Det kan vara tillåtet att **ändra datatyp** beroende på var fältet kommer ifrån:
    - För fält från den semantiska modellen måste användarna göra eventuella ändringar av datatyper i källan och inte i Tableau.
    - För fält som skapats i Tableau kan datatypen ändras i Tableau.
- **Anpassade kalendrar** är inte tillgängliga.
- **Uppdelade mätvärden** är inte tillgängliga, eftersom den semantiska kopplingen skickar aggregerade data till Tableau.
- **Visa underliggande data** är inte tillgängligt, eftersom den semantiska kopplingen skickar aggregerade data till Tableau.
- **Funktioner för dataomvandling**, som pivottabeller eller sammanslagning av felmatchade fält efter en förening, är inte tillgängliga.
- Det går inte att skapa **kontextfilter**, men du kan skapa andra typer av filter.
- Specifika beräkningar är inte tillgängliga, bland annat funktionen **ATTR()** och **användarfunktioner**.

Vissa funktioner i datakällorna som helhet är inte heller tillgängliga, bland annat:

- Kombinerade data
- Extrahera en datakälla
- Ersätta en datakälla

Det finns vissa negativa effekter med att ha uppsättningar som inte omfattar allt som rimligen kan anses ingå i semantik eller som är uppenbart kopplat till uppsättningar.Vissa inbyggda Tableau-funktioner är beroende av uppsättningar bakom kulisserna, så att säga.Eftersom uppsättningar inte är tillgängliga för semantiska kopplingar är vissa extrafunktioner inte tillgängliga i Tableau.Detta omfattar:

- Filteråtgärder
    - Tänk på att en filteråtgärd kan skapa en underliggande uppsättning, men den kommer att vara ogiltig.
- Filteralternativen Behåll endast/Uteslut
- Använda en visualisering som ett filter på en instrumentpanel
- Visualisering i verktygstipsfilter