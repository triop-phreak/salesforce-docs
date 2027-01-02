---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0787869faed1757451c0ac60287487fdf4f5afa0ce84e7e7805706732def8c94
title: Använd acceleratorer för att snabbt visualisera data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/accelerators.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/accelerators.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6bd4f15cc1e660b4930858670441bf5a9cb1a1eab84ae255fba85f20981dfda
description: Deploy pre-built Accelerator dashboard templates by mapping your own data sources to the existing structure.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använd acceleratorer för att snabbt visualisera data

Tableaus acceleratorer är färdiga instrumentpaneler som är utformade för att hjälpa dig att komma igång med dataanalys. Acceleratorer är skräddarsydda för specifika branscher och företagsapplikationer och är byggda med exempeldata som du kan byta ut mot dina egna data, så att du kan få insikter med minimal installation.

![Ett exempel på en accelerator](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_example.png)

Acceleratorn Salesforce Sales Cloud Pipeline

## Här hittar du acceleratorer

Du kommer åt hela uppsättningen av acceleratorer på [Tableau Exchange](https://exchange.tableau.com) och i Tableau Desktop. Dessutom är utvalda acceleratorer tillgängliga för användning när du skapar en arbetsbok i Tableau Cloud.

### På Tableau Exchange-webbplatsen

1. Gå till [sidan Acceleratorer](https://exchange.tableau.com/accelerators) på Tableau Exchange-webbplatsen. Du kan filtrera för att hitta acceleratorer utifrån den bransch där de används och utifrån vilken typ av data de ansluter till.
2. Logga in på Tableau Exchange-webbplatsen. Om du inte har något konto skapar ett.
3. När du hittar en accelerator som du vill använda väljer du Ladda ner för att hämta TWBX-filen.
    
    Eftersom acceleratorer är helt enkelt paketerade arbetsböcker kan du öppna den nedladdade filen i Tableau Desktop eller ladda upp den till din plats på Tableau Cloud eller Tableau Server. Mer information om uppladdning av arbetsböcker finns i [Ladda upp arbetsböcker till en Tableau-plats](https://help.tableau.com/current/pro/desktop/sv-se/upload.htm).

### I Tableau Desktop

1. Välj Fler acceleratorer på startsidan i Tableau Desktop.
    
    ![Acceleratorer på startsidan](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_desktop_more.png)
2. Acceleratorerna i den här listan är desamma som de som visas på Tableau Exchange-webbplatsen, med den extra bekvämligheten att du kan öppna acceleratorerna utan att lämna Tableau Desktop.
3. När du hittar en accelerator som du vill använda väljer du Öppna för att börja arbeta med den.

### I Tableau Cloud

Ett begränsat antal acceleratorer är tillgängliga när du skapar en arbetsbok i Tableau Cloud. Dessa acceleratorer ansluter till molnbaserade data, såsom Salesforce, ServiceNow ITSM, LinkedIn Sales Navigator, Marketo och Oracle Eloqua.

1. Om du är Creator-användare i Tableau Cloud går du till sidan Start eller Utforska och väljer knappen Ny och sedan Arbetsbok.
    
    ![Alternativ för att skapa knappar](/tableau/current/sv-se/public/desktop/sv-se/Img/jumpstarts_new_workbook.png)
    
    **Obs!** Platsadministratörer kan också komma åt acceleratorer från startsidan under sektionen med etiketten Acceleratorer.
2. Högst upp i fönstret Anslut till data klickar du på Accelerator för att bläddra i urvalet av acceleratorer som du kan ansluta till på Tableau Cloud.

Du kan även ladda upp ytterligare acceleratorer från Tableau Exchange till Tableau Cloud och använda dem på samma sätt som i Tableau Desktop. Du måste dock följa Tableau Desktop\-instruktionerna för att hämta in data till acceleratorn i stället för Tableau Cloud\-instruktionerna.

## Använda en accelerator från Tableau Exchange

Följ instruktionerna i det här avsnittet för att använda en accelerator som har laddats ner från Tableau Exchange-webbplatsen eller öppnats i Tableau Desktop. Instruktioner för hur du använder acceleratorer när du skapar en arbetsbok i Tableau Cloud finns i [Använd en accelerator direkt i Tableau Cloud](#Create).

### Lägga till data i acceleratorn i Tableau Desktop

#### Använda datamapparen

Datamappning introducerades för ett begränsat antal acceleratorer i Tableau Desktop 2023.1.

Från och med 2023.2 gör datamapparen följande:

- Sparar dina val, om du stänger den, så att du kan fortsätta där du slutade
- Låter dig växla mellan olika anslutna datakällor
- Stöder ett större antal acceleratorer

Datamapparen hjälper till att ansluta till data och mappa fälten i dessa data till de som krävs för acceleratorn. Om den accelerator du har laddat ner har stöd för datamapparen visas en dialogruta som hjälper dig att komma igång. Välj filtret Datamappning aktiverad på [Tableau Exchange-webbplatsen](https://exchange.tableau.com/accelerators) för att hitta acceleratorer som stöder datamappningen.

För acceleratorer som inte har stöd för datamapparen följer du instruktionerna i nästa avsnitt för att [Lägga till data manuellt](#manual).

Datamapparen öppnas när du öppnar en accelerator som har stöd för den.

1. Välj Kom igång.
    
    Du kan stänga datamapparen och öppna den igen när som helst genom att välja Öppna datamappare i menyn Data.
2. Välj den datakälla som ska användas för mappning om du redan har anslutit till data. Välj i annat fall Anslut till data och sedan filen eller de molnbaserad data som ska användas med acceleratorn.
3. För opublicerade datakällor med fler än en tabell måste du lägga till data på arbetsytan för att Tableau ska kunna komma åt fälten. Om du uppmanas att konfigurera dina data drar du en eller flera tabeller eller blad till datakällans arbetsyta. De data som läggs till kan mappas till acceleratorn.
    
    ![Datakällans arbetsyta](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_data_source.gif)
    
    Mer information om hur du bygger en datakälla finns i [Använda relationer för dataanalyser med flera tabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_normalized.htm).
4. När data har lagts till visas fälten i kolumnen Till på datamapparen. För varje acceleratorfält (Från) ska du välja ett fält med samma datatyp från dina data (Till). Hovra över fälten för att visa mer information om dem.
    
    - Om du märker att ett fält i dina data har fått fel typ ändrar du [datatypen](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_datatypes.htm) så att det kan mappas.
    
    - Välj datakällans namn efter Till för att byta datakälla som hämtas till acceleratorn. Välj sedan en annan ansluten datakälla eller välj Ny datakälla. Om datakällan byts rensas alla val som har gjorts för enskilda fält.
    
    ![Urvalsskärm för datamappare](/tableau/current/sv-se/public/desktop/sv-se/Img/data_mapper.png)
5. Indikatorn i den nedre vänstra delen av datamapparen visar hur många fält du har tilldelat. När du har slutfört tilldelningarna väljer du Ersätt data.
    
    Om det finns fält som inte har mappats innebär det att instrumentpaneler som använder de fälten inte fungerar korrekt. Detta beror på att alla dataurval tas bort från acceleratorn när data ersätts.
6. Dina data ersätter exempeldata i acceleratorn. Använd instrumentpanelerna för att kontrollerar att data mappades som väntat innan du stänger datamapparen. Om du hittar några problem med informationen väljer du Gör ändringar för att återgå till tilldelningssidan. Gör önskade justeringar och ersätt sedan data igen.

Om du vill utföra justeringar efter att ha stängt datamapparen, från och med Tableau Desktop 2023.2, ska du välja Data > Öppna datamappare för att förfina valen. I Tableau Desktop 2023.1 finns inte valen som gjordes kvar. Om du öppnar datamapparen igen måste du därför upprepa processen med att lägga till en datakälla och göra tilldelningar för varje fält.

#### Lägga till data manuellt

Det finns två metoder för att lägga till dina data till acceleratorn: ersätta datakällan med en ny datakälla (metod 1) eller lägga till en ny anslutning för den befintliga datakällan (metod 2).

| Metod 1: Ersätta datakällan | Metod 2: Lägga till en ny anslutning |
| --- | --- |
| Fungerar med datakällor som har fler än en tabell. | Datakällor får endast ha en fysisk tabell. |
| Låter dig ändra fältnamn för att matcha acceleratorn. | Fältnamnen i datakällan måste matcha fälten i acceleratorn. |
| Bevarar inte mappstrukturen i acceleratorn. | Bevarar mappstrukturen som håller ordning på de fält som används av acceleratorn. |

#### Metod 1: Ersätta datakällan

Använd den här metoden om du lägger till en datakälla med flera tabeller.

1. Med acceleratorn öppen i Tableau Desktop väljer du Data > Ny datakälla.
    
    ![Datameny](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_new_datasource.png)
2. Anslut till de data som du vill använda. Mer information finns i [Ansluta till dina data](https://help.tableau.com/current/pro/desktop/sv-se/basicconnectoverview.htm). Om du använder en Salesforce-accelerator kontrollerar du att ditt konto har API-åtkomst till Salesforce-instansen.
3. På fliken Datakälla drar du tabeller till arbetsytan för att bygga den nya datakällan. Mer information finns i [Använda relationer för dataanalyser med flera tabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_normalized.htm).
4. Öppna en instrumentpanel och välj sedan ikonen Gå till blad för något av de listade bladen.
    
    ![Gå till knappen Blad](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_go_to_sheet.png)
    
    Det här steget är nödvändigt eftersom du bara kan ersätta data från ett arbetsblad, inte från en instrumentpanel eller en berättelseflik. Mer information om olika sorters blad i en arbetsbok finns i [Arbetsböcker och blad](https://help.tableau.com/current/pro/desktop/sv-se/environ_workbooksandsheets.htm).
5. Välj Data > Ersätt datakälla. Mer information finns i [Ersätta datakällor](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_replace.htm).
    
    ![Datameny](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_replace_datasource.png)
6. Under Ersättning väljer du den datakälla du lade till och klickar sedan på OK.
7. Högerklicka på den ursprungliga datakällan i rutan Data och klicka sedan på Stäng. Mer information finns i [Stänga datakällor](https://help.tableau.com/current/pro/desktop/sv-se/close_connection.htm).
    
    ![Datakällsmeny](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_datasource_close.png)

#### Åtgärda trasiga referenser

Om den nya datakällan inte har samma fältnamn som originalet kommer delar av acceleratorn att vara tomma. Ersätt de trasiga referenserna så att de använder rätt fält från den nya datakällan.

1. Öppna en instrumentpanel och välj sedan ikonen Gå till blad för ett av de listade bladen.
    
    ![Gå till knappen Blad](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_go_to_sheet.png)
2. I rutan Data ska du identifiera de obligatoriska fälten för acceleratorn. Sida Accelerator på [Tableau Exchange](https://exchange.tableau.com) bör lista dessa fält i avsnittet Beskrivning.
3. Ersätt fältreferenserna för alla fält som är markerade med ett rött utropstecken.
    - Om du vill göra det högerklickar du på fältnamnet och väljer Ersätt referenser ... Välj sedan rätt fältnamn i listan.
    - Mer information finns i [Ersätta fältreferenser](https://help.tableau.com/current/pro/desktop/sv-se/howto_connect.htm#replace-field-references).
    
    ![Trasig referensindikator](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_broken_references.png)

#### Metod 2: Redigera datakällan

Använd den här metoden om du har en datakälla med endast en fysisk tabell som direkt kan ersätta den fysiska tabellen i acceleratorn.

1. Med acceleratorn öppen i Tableau Desktop klickar du på fliken Datakälla.
    
    ![Fliken Datakälla](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_datasource_tab.png)
2. Klicka på Lägg till bredvid Anslutningar. Anslut till de data som du vill använda. Mer information finns i [Ansluta till dina data](https://help.tableau.com/current/pro/desktop/sv-se/basicconnectoverview.htm).
    
    ![Lägga till anslutning](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_add_datasource.png)
3. På datakällans arbetsyta dubbelklickar du på den logiska tabellen för att öppna den fysiska tabellen. Mer information om logiska och fysiska tabeller finns i [Datamodellens lager](https://help.tableau.com/current/online/sv-se/datasource_datamodel.htm#layers-of-the-data-model).
    
    ![Logisk tabell i datakälla](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_table.png)
4. Dra tabellen från datakällan du lade till och släpp den på den befintliga fysiska tabellen för att ersätta exempeldata. Datakällan får endast vara en fysisk tabell.
    
    ![Dra ny tabell för att ersätta fysisk tabell](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_table_replace.png)
5. Högerklicka på anslutningen för exempeldata under anslutningar och välj sedan Ta bort.
    
    ![Ta bort anslutningen](/tableau/current/sv-se/public/desktop/sv-se/Img/accelerator_connection_remove.png)

## Använd en accelerator direkt i Tableau Cloud

Ett begränsat antal acceleratorer är tillgängliga för användning när du skapar en arbetsbok i Tableau Cloud. Dessa acceleratorer uppmanar dig att ansluta direkt till en molnbaserad datakälla, istället för att kräva att du lägger till data manuellt.

1. På Tableau Cloud skapar du en ny arbetsbok.
2. Klicka på Accelerator längst upp i fönstret Anslut till data.
3. Leta upp ett alternativ som motsvarar den datakälla och de företagsmätvärden som du behöver i listan över färdiga designer och klicka på Använd instrumentpanel.
4. Om du snabbt vill se hur en arbetsbok ser ut med exempeldata klickar du på Fortsätt utan att logga in. Du kan också klicka på Fortsätt för att skapa en arbetsbok med dina data.
5. Ange ett namn och projekt som innehåll för arbetsboken.
6. Om du har valt att skapa en arbetsbok med dina data ska du ansluta till din datakälla. Under tiden som dataextraktet förbereds i Tableau visas exempeldata så att du kan utforska layouten.

**Obs!** Om du laddar ner en accelerator från Tableau Exchange med avsikten att ladda upp den till Tableau Cloud måste du ersätta data genom att följa instruktionerna under [Använda en accelerator från Tableau Exchange](#exchange).

## Ändra behörigheter för att dela acceleratorer med kollegor

För att undvika exponering av konfidentiella data är arbetsböcker för acceleratorer som standard endast synliga för författare och administratörer. Följ de här stegen för att dela en accelerator med dina kollegor:

1. Tableau Cloud, [navigera till arbetsboken](https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm) för acceleratorn.
2. I arbetsboken väljer du Åtgärder > Behörigheter.
3. Ge behörigheter för Vy till alla användare eller grupper som du vill ska kunna se instrumentpanelen. Se [Redigera behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm) i Tableau Cloud\-hjälpen för mer information.

## Ersätta exempeldata med dina data

Om du väljer att använda exempeldata på en instrumentpanel kan du när som helst ersätta dem med egna data.

1. Tableau Cloud, [navigera till arbetsboken](https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm) för acceleratorn.
2. Välj en datakälla på fliken Datakällor. Välj Redigera anslutning på menyn Åtgärder.
3. För autentisering väljer du Inbäddade inloggningsuppgifter i anslutningen och väljer antingen ett befintligt användarkonto eller lägger till ett nytt. Klicka sedan på Spara.
4. Välj schemat på fliken Uppdateringsscheman. Välj Kör nu på menyn Åtgärder.

## Korrigera nedtonade vyer genom att byta ut fältnamn

Om din organisation har anpassat datastrukturen för ett molnbaserat system, kan du behöva matcha dessa ändringar i acceleratorerna, efter att dina data har laddats upp i dessa. Om din organisation till exempel har bytt namn på fältet i Salesforce från ”Konto” till ”Kund”, måste du göra en motsvarande ändring i acceleratorerna, för att undvika gråmarkerade vyer såsom denna:

![En nedtonad instrumentpanel för försäljningsresultat.](/tableau/current/sv-se/public/desktop/sv-se/Img/jumpstarts_grayed_out.png)

Ersätt fältreferenserna för att korrigera de trasiga fälten.

1. Klicka på Redigera på instrumentpanelen.
2. [Navigera direkt till det gråmarkerade bladet](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#environ_workbooksandsheets_sheets_hideshow.htm#Temporar).
3. I rutan Data till vänster letar du efter röda utropstecken (!) bredvid fältnamnen, vilka visar att din organisation använder olika namn.
4. Högerklicka på vart och ett av fälten och välj Ersätt referenser ... Välj sedan rätt fältnamn i listan.
    
    ![En snabbmeny som har utökats från ett mätvärde, med alternativet att ersätta referenser markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/jumpstarts_replace_references.png)

## Åtgärda tomma instrumentpaneler genom att ändra standarddatumintervall

Om en instrumentpanel ser helt tom ut är förmodligen orsaken att ett standarddatumintervall inte motsvarar datumen i dina källdata.

1. [Ladda ner arbetsboken](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#export.htm) och öppna den i Tableau Desktop.
2. Välj fliken Datakälla.
3. Klicka på pilen bredvid datakällans namn i det övre vänstra hörnet av sidan och välj Redigera anslutning. Logga därefter in.
    
    ![En snabbmeny för en anslutning med alternativet att redigera anslutningen valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/jumpstarts_empty_connection.png)
4. Ange ett datumintervall som motsvarar datumen i dina data och klicka sedan på Anslut.
5. Välj Server > Publicera datakälla för att uppdatera dataextrakt på Tableau Cloud.