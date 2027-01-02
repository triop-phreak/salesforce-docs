---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c02b74d5dd0b2e1915dcf737a9b970bdea7dde0d261a7ecf91e0e3f29d71579
title: Spara och dela Tableau Prep-arbete
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_save_share.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_save_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20b95489a443b5d3d536865808e0d8484b82fcff9e0a5dde6bf1bb4e1e8d9e64
description: Save and share Tableau Prep work, including extracts and published data sources.
---
[Hoppa till huvudinnehåll](#main-content)

# Spara och dela ditt arbete

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

När som helst i ditt flöde kan du spara ditt arbete manuellt, eller automatiskt låta Tableau göra det åt dig när du skapar eller redigerar flöden på webben.När man arbetar med flöden på webben finns det några skillnader.

Mer information om hur du redigerar flöden på webben finns i **Tableau Prep på webben** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><th>Tableau Prep Builder</th><th>Tableau Prep på webben</th></tr><tr><td><ul><li>Visa en förhandsgranskning av data i ditt flöde i <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</li><li>Inkludera direkta filanslutningar i din flödesinmatning eller paketera dina filer och publicera det paketerade flödet till din server.</li><li>Mata ut ditt flöde till en fil, en publicerad datakälla eller till en databas.</li></ul></td><td><ul><li>Skapa och redigera flöden på webben.</li><li>Ladda upp filer för flödesinmatningar och anslut till olika datakällor.</li><li>Mata ut ditt flöde till en publicerad datakälla eller till en databas.</li></ul></td></tr></tbody></table>

För att hålla data uppdaterade kan du köra dina flöden manuellt från Tableau Prep Builder eller från kommandoraden.Du kan också köra flöden som publiceras på Tableau Server eller Tableau Cloud manuellt eller enligt ett schema.Mer information om hur man kör flöden finns i [Publicera ett flöde i Tableau Server eller Tableau Cloud](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#run_flows).

## Spara ett flöde

I Tableau Prep Builderkan du spara ditt flöde manuellt för att säkerhetskopiera ditt arbete innan du utför några ytterligare åtgärder.Ditt flöde sparas i Tableau Prep flow-format (.tfl).

Du kan också paketera dina lokala filer (Excel, Textfiler och Tableau extrakt) med ditt flöde för att dela med andra, precis som förpackning av en arbetsbok för att dela i Tableau Desktop.Endast lokala filer kan paketeras med ett flöde.Data från databasanslutningar ingår till exempel inte.

I webbredigering packas lokala filer automatiskt med vårt flöde.Direkta filanslutningar stöds ännu inte.

Inställningar för flödesprestanda (till exempel frågeoptimering och sorteringsregler som konfigureras i dialogrutan Prestandainställningar) sparas i flödesdefinitionsfilen (.tfl/.tflx).Mer information om den här inställningen finns i [Optimera flödesprestanda](https://help.tableau.com/current/prep/sv-se/prep_optimize_performance.htm).

När du sparar ett förpackat flöde sparas flödet som en packeterad Tableau Flow File (.tflx).

- Om du vill spara flödet manuellt väljer du Fil > Spara från den övre menyn.
- För att paketera dina datafiler från toppmenyn i Tableau Prep Builder med ditt flöde, gör du något av följande:
    - Välj Fil > Exportera paketerat flöde
    - Välj Arkiv > Spara som.Sedan i dialogrutan Spara som välj Packeterade Tableau Flow File från Spara som typ rullgardinsmeny.

### Spara dina flöden på webben automatiskt

Om du skapar eller redigerar flöden på webben sparas arbetet automatiskt som ett utkast med några sekunders mellanrum så fort du gör en ändring i flödet (ansluter till en datakälla, lägger till ett steg och så vidare) så att du inte riskerar att förlora något.

Du kan bara spara flöden till den server som du för närvarande är inloggad på.Du kan inte skapa ett utkastflöde på en server och försöka spara eller publicera det på en annan server.Om du vill publicera flödet till ett annat projekt på servern använder du menyalternativet Fil > Publicera som och väljer sedan ditt projekt i dialogrutan.

Utkastflöden kan endast ses av dig tills du publicerar dem och gör dem tillgängliga för alla som har behörighet att komma åt projektet på din server.Flöden i ett utkaststatus taggas med ett Utkast\-märke så att du enkelt kan hitta dina flöden under utveckling.Om flödet aldrig har publicerats visas ett Aldrig Publicerat\-märke bredvid Utkast-märket.

![En tabell över flöden sorterade efter namn och status, till exempel utkast eller aldrig publicerade.](/tableau/current/sv-se/prep/sv-se/Img/prep_save_drafts.png)

När ett flöde har publicerats och du redigerar och publicerar flödet på nytt skapas en ny version.Du kan se en lista över flödesversioner i dialogrutan Granskningshistorik .På sidan Utforska klickar du på menyn ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png)**Åtgärder** och väljer Granskningshistorik.

För mer information om hantering av granskningshistorik, se [Arbete med innehållsrevisioner](https://help.tableau.com/current/pro/desktop/sv-se/qs_revision_history.htm) i hjälp för Tableau Desktop.

**Obs!** Autospara är aktiverat som standard.Administratörer kan inaktivera Spara automatiskt för en plats, men det rekommenderas inte.För att stänga av autospara, använd Tableau Server REST API-metoden ”Update Site” och ställ in `flowAutoSaveEnabled` attributet till falskt.Mer information finns i [Tableau Server REST API Site Methods: Update Site](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_sites.htm#update_site) (Tableau Server REST API-platsmetoder: Uppdatera plats).

### Automatisk filåterställning

Som standard sparar Tableau Prep Builder automatiskt ett utkast av alla öppna flöden om programmet fryser eller kraschar.Utkastflöden sparas i mappen Återställda flöden i Min Tableau Prep-lagringsplats.Nästa gång du öppnar programmet visas en dialogruta med en lista över de återställda flöden du kan välja bland.Du kan öppna ett återställt flöde och fortsätta där du slutade, eller ta bort filen för det återställda flödet om du inte behöver den.

**Obs!** Om du har återställt flöden i mappen Återställda flöden visas den här dialogrutan varje gång du öppnar programmet tills mappen är tom.

![Dialogrutan Filåterställning, som visar en återställd fil med namnet Superstore och den senaste ändringen den 7 augusti 2020.](/tableau/current/sv-se/prep/sv-se/Img/prep_filerecovery.png)

Om du inte vill att den här funktionen ska aktiveras kan du som administratör stänga av den under installationen eller efter installationen.För mer information om hur du stänger av denna funktion, se [Stäng av filåterställning](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm#turn-off-autosave-tableau-desktop-only) i distributionsguiden för Tableau Desktop och Tableau Prep.

### Återställ borttagna flöden

_Stöds i Tableau Prep-webbredigering i Tableau Cloud och Tableau Server version 2025.3 och senare._

I webbredigering kan du återställa borttagna flöden från papperskorgen.Om papperskorgen är aktiverad flyttas flöden tillfälligt till papperskorgen istället för att tas bort permanent, och medan de är i papperskorgen kan du återställa dem eller välja att ta bort dem permanent.Flöden i utkastläge tas dock fortfarande bort permanent.Mer information om papperskorgen finns i [Papperskorgen](https://help.tableau.com/current/online/sv-se/recycle_bin.htm).

**Obs!** Den här funktionen finns inte i Tableau Prep Builder än.

Följande krävs för att använda den funktionen:

- **Behörighet**: Du måste ha någon av rollerna Platsadministratör, Serveradministratör, Creator eller Explorer (kan publicera).
- **Platsinställning**: Papperskorgen är aktiverad för din plats
- **Flödesstatus**: Flödet måste vara publicerat.

Administratören ställer in hur länge flöden ska lagras i papperskorgen.

#### Återställa ett flöde

1. Utöka sidorutan från startsidan och välj sedan Papperskorg.
2. På sidan Papperskorg väljer du Flöden i listrutemenyn Innehållstyp.
    
    ![Sidan Papperskorg, listrutemenyn med alternativet Flöden valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_recycle_bin_content_type.png)
3. Öppna menyn Fler åtgärder för flödet du vill återställa och välj sedan Återställ.
    
    ![Sidan Papperskorg med menyn Fler åtgärder öppnad för ett flöde med alternativ för att återställa ett borttaget flöde.](/tableau/current/sv-se/prep/sv-se/Img/prep_recycle_bin_restore_menu.png)
4. Välj ett projekt som återställningsplats.
    
    ![Dialogrutan Återställ där du kan välja ett projekt att återställa det borttagna flödet till från papperskorgen.](/tableau/current/sv-se/prep/sv-se/Img/prep_recycle_bin_restore_dialog.png)
5. Välj Återställ.

## Visa flödesutdata i Tableau Desktop

**Obs!** Det här alternativet är inte tillgängligt på webben.

Ibland när du rensar dina data kanske du vill kontrollera dina framsteg genom att titta på dem i Tableau Desktop.När ditt flöde öppnas i Tableau Desktop, skapar Tableau Prep Builder en permanent Tableau .hyper-fil och en fil för Tableau datakälla (.tds).Dessa filer sparas i din Tableau-lagringsplats i Datakällfilen så att du kan experimentera med dina data när som helst.

När du öppnar flödet i Tableau Desktop visas det dataurval som du arbetar med i flödet med de åtgärder som tillämpas på det, upp till det steg som du har valt.

**Obs!** Även om du kan experimentera med dina data, visar Tableau bara ett exempel på dina data och du kommer inte att kunna spara arbetsboken som en paketerad arbetsbok (.twbx).När du är redo att arbeta med data i Tableau skapar du ett utdatasteg i flödet och sparar utdata i en fil eller som en publicerad datakälla och ansluter sedan till den fullständiga datakällan i Tableau.

Gör följande för att visa ditt dataprov i Tableau Desktop:

1. Högerklicka på det steg där du vill visa data och välj Förhandsgranska i Tableau Desktop på snabbmenyn.
    
    ![Ett dataflödesdiagram med alternativet Förhandsgranska i Tableau Desktop valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_preview_in_desktop.png)
2. Tableau Desktop öppnas på fliken Blad.

## Skapa dataextraktfiler och publicerade datakällor

Du skapar flödesutdata genom att köra flödet.När du kör ditt flöde tillämpas dina ändringar på hela datauppsättningen.Att köra flöden resulterar i en Tableau Data Source (.tds) och en Tableau Data Extract (.hyper) -fil.

**Obs!** Utdata från flöden som innehåller spatiala data är begränsade till .hyper-filer och publicerade datakällor.För närvarande stöds inga andra utdatatyper.Mer information om hur du arbetar med spatiala data finns i [Skapa spatiala beräkningar och kopplingar.](https://help.tableau.com/current/prep/sv-se/prep_spatial_calculations_and_joins.htm)

#### Tableau Prep Builder

Du kan skapa en extraktfil från flödesutdata för att använda i Tableau Desktop eller för att dela data med tredje part.Skapa en extraktfil i följande format:

- Hyperextrakt (.hyper): Detta är den senaste Tableau-extraktfiltypen.
- Kommaseparerat värde (.csv): Spara exktraktet i en .csv-fil för att dela dina data med tredje part.Kodningen av den exporterade CSV-filen är UTF-8 med BOM.
- Microsoft Excel (.xlsx): Ett Microsoft Excel-kalkylblad.

#### Tableau Prep Builder och på webben

Publicera ditt flöde till en publicerad datakälla eller utdata till en databas.

- Spara flödesutdata som en datakälla till Tableau Server eller Tableau Cloud för att dela data och ge central tillgång till de data du har rensat, format och kombinerat.
- Spara flödesutdata i en databas för att skapa, ersätta eller lägga till tabelldata med dina rena, förberedda flödesdata.Mer information finns i [Spara flödesutdata till externa databaser](#write_to_DB).

Använd inkrementell uppdatering när du kör ditt flöde för att spara tid och resurser genom att bara uppdatera nya data istället för din fullständiga datauppsättning.För information om hur du konfigurerar och kör ditt flöde med inkrementell uppdatering, se [Uppdatera flödesdata med inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm).

Om du har aktiverat inställningar för flödesprestanda (till exempel frågeoptimering och sorteringsregler som konfigureras i dialogrutan Prestandainställningar) kommer de sparade inställningarna för frågeprestanda att styra batchkörningen i bakgrundsprocessorn på samma sätt som vid interaktiv utveckling i Tableau Prep Builder när du publicerar flöden till Tableau Server för schemalagda flödeskörningar.Mer information finns i [Optimera flödesprestanda](https://help.tableau.com/current/prep/sv-se/prep_optimize_performance.htm).

**Obs!** För att publicera Tableau Prep Builder-utdata till Tableau Server måste Tableau Server REST API vara aktiverat.Mer information finns i [Rest API krav](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_requ.htm) i hjälpavsnittet för Tableau Rest API.För att publicera till en server som använder SSL-krypteringscertifikat (Secure Socket Layer) krävs ytterligare konfigurationssteg på datorn som kör Tableau Prep Builder.Mer information finns i [Innan installation](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_intro.htm) i distributionsguiden för Tableau Desktop och Tableau Prep Builder.

#### Inkludera parametrar i ditt flödesutdata

_Stöds i Tableau Prep Builder och på webben med start i version 2021.4_

Inkludera parametervärden i dina utdatafilnamn, sökvägar, tabellnamn eller anpassade SQL-skript (version 2022.1.1 och senare) för att enkelt köra dina flöden för olika datauppsättningar.Mer information finns i [Skapa och använd parametrar i flöden](https://help.tableau.com/current/prep/sv-se/prep_parameters.htm).

### Skapa ett extrakt till en fil

**Obs!** Det här utmatningsalternativet är inte tillgängligt när du skapar eller redigerar flöden på webben.

1. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) i ett steg och välj Lägg till utdata.
    
    Om du har kört flödet tidigare så klicka på knappen Kör flöde ![Knappen Kör flöde i form av en pil som pekar åt höger.](/tableau/current/sv-se/prep/sv-se/Img/prep_run_flow.png) i utmatningssteget.Därmed körs flödet och dina utdata uppdateras.
    
    Rutan Utdata öppnas och visar dig en ögonblicksbild av dina data.
    
    ![Tableau Prep-rutan Utdata.](/tableau/current/sv-se/prep/sv-se/Img/prep_outputpane.png)
2. Välj Fil i listrutan Spara utdata till i den vänstra rutan.I tidigare versioner väljer du Spara till fil.
3. Klicka på knappen Bläddra, sedan i dialogrutan Spara extrakt som, ange ett namn för filen och klicka på Acceptera.
4. I fältet Utdatatyp väljer du bland följande utdatatyper:
    - Tableau-dataextrakt (.hyper)
    - Kommaseparerade värden (.csv)
    
    **Obs!** Från och med version 2026.3 kan du inkludera en fältavgränsare (som kommatecken, lodstreck eller brutet lodstreck) när du matar ut till en CSV-fil.Om du använder dessa utdata som indata för ett annat flöde identifierar Tableau Prep automatiskt fältavgränsaren när datakällan hämtas in.
5. (Tableau Prep Builder) Visa standardskrivalternativet för att skriva nya data till dina filer i avsnittet Skrivalternativ och gör eventuella ändringar om så behövs.Mer information finns i [Anpassa skrivalternativ](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm#flow-writeoptions).
    
    - Skapa tabell: Det här alternativet skapar en ny tabell eller ersätter den befintliga tabellen med nya utdata.
    - Lägg till i tabell: Det här alternativet lägger till nya data i din befintliga tabell.Om tabellen inte redan finns så skapas en ny tabell och efterföljande körningar lägger till nya rader i den här tabellen.
        
        **Obs!**Lägg till i tabell är inte tillgängligt för .csv-utdatatyper.Mer information om stödda uppdateringskombinationer finns i [Alternativ för uppdatering av flöde](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm#refresh-options).
6. Klicka på Kör flöde för att köra flödet och generera extrakfilen.

### Skapa ett extrakt till ett Microsoft Excel-arbetsblad

_Stöds i Tableau Prep Builder version 2021.1.2 och senare.Det här utdataalternativet är inte tillgängligt när du skapar eller redigerar flöden på webben eller när du skapar utdata för flöden som innehåller spatiala data._

När du matar ut flödesdata till ett Microsoft Excel-arbetslad kan du skapa ett nytt arbetsblad eller lägga till eller ersätta data i ett befintligt arbetsblad.Följande villkor gäller:

- Endast Microsoft Excel .xlsx-filformat stöds.
- Arbetsbladets rader börjar i cell A1.
- När du lägger till eller ersätter data antas den första raden vara rubrik.
- Rubriknamn läggs till när du skapar ett nytt arbetsblad, men inte när du lägger till data i ett befintligt arbetsblad.
- Formatering eller formler i befintliga arbetsblad tillämpas inte på flödesutdata.
- Skrivning till namngivna tabeller eller områden stöds för närvarande inte.
- Inkrementell uppdatering stöds för närvarande inte.

**Mata ut flödesdata till en Microsoft Excel-arbetsbladfil**

1. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) i ett steg och välj Lägg till utdata.
    
    Om du har kört flödet tidigare så klicka på knappen Kör flöde ![Knappen Kör flöde i form av en pil som pekar åt höger.](/tableau/current/sv-se/prep/sv-se/Img/prep_run_flow.png) i utmatningssteget.Därmed körs flödet och dina utdata uppdateras.
    
    Rutan Utdata öppnas och visar dig en ögonblicksbild av dina data.
    
    ![Mata ut flödesdata till en Microsoft Excel-arbetsbladfil](/tableau/current/sv-se/prep/sv-se/Img/prep_write_to_excel3.png)
2. Välj Fil i listrutan Spara utdata till i den vänstra rutan.
3. Klicka på knappen Bläddra, sedan i dialogrutan Spara extrakt som, ange ett namn för filen och klicka på Acceptera.
4. I fältet Utdatatypg väljer du Microsoft Excel (.xlsx).
    
    ![Mata ut flödesdata till en Microsoft Excel-arbetsbladfil](/tableau/current/sv-se/prep/sv-se/Img/prep_write_to_excel4.png)
5. I fältet Arbetsblad väljer du det arbetsblad som du vill skriva dina resultat till, eller anger ett nytt namn i fältet istället och klickar sedan på Skapa ny tabell.
6. I avsnittet Skrivalternativ väljer du ett av följande skrivalternativ:
    - Skapa tabell: Skapar eller återskapar arbetsbladet med flödesdata (om filen redan finns).
    - Lägg till i tabell: Lägger till nya rader i ett befintligt arbetsblad.Om arbetsbladet inte finns skapas ett och efterföljande flödeskörningar lägger till rader i det arbetsbladet.
    - Ersätt data: Ersätter alla befintliga data utom den första raden i ett befintligt arbetsblad med flödesdata.
        
        En fältjämförelse visar de fält i flödet som matchar fälten i arbetsbladet, om det redan finns.Om arbetsbladet är nytt visas en en-mot-en-fältmatchning.Alla fält som inte matchar ignoreras.
        
        ![Mata ut flödesdata till en Microsoft Excel-arbetsbladfil](/tableau/current/sv-se/prep/sv-se/Img/prep_write_to_Excel2.png)
7. Klicka på Kör flöde för att köra flödet och generera Microsoft Excel-extrakfilen.

### Skapa en publicerad datakälla

1. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) i ett steg och välj Lägg till utdata.
    
    **Obs!** Tableau Prep Builder uppdaterar tidigare publicerade datakällor och upprätthåller alla datamodeller (till exempel beräknade fält, nummerformatering och så vidare) som kan inkluderas i datakällan.Om datakällan inte kan uppdateras ersätts datakällan, inklusive datamodellering, i stället.
2. Rutan Utdata öppnas och visar dig en ögonblicksbild av dina data.
    
    ![Fältet Spara utdata till är inställt på Publicerad datakälla.En tabell med data visas.](/tableau/current/sv-se/prep/sv-se/Img/prep_publishasdatasource2.png)
3. I rullgardinsmenyn Spara utdata till väljer du Publicerad datakälla (Publicera som datakälla i tidigare versioner) .Fyll i följande fält:
    - Server (endast Tableau Prep Builder): Välj servern där du vill publicera datakällan och dataextraktet.Om du inte är inloggad på en server blir du ombedd att logga in.
        
        **Obs!** Från och med Tableau Prep Builder version 2020.1.4, efter att du loggat in på din server, kommer Tableau Prep Builder ihåg ditt servernamn och dina inloggningsuppgifter när du stänger programmet.Nästa gång du öppnar programmet är du redan inloggad på din server.
        
        På Mac kan du bli ombedd att ge tillgång till din Mac-nyckelring så att Tableau Prep Builder säkert kan använda SSL-certifikat för att ansluta till din Tableau Server eller Tableau Cloud-miljö.
        
        Om du matar ut till Tableau Cloud inkluderar du det datacenter som är värd för din plats i ”serverUrl”.Till exempel ”https://eu-west-1a.online.tableau.com” inte ”https://online.tableau.com”.
    - Projekt: Välj det projekt där du vill ladda datakällan och extrahera.
    - Namn: Ange ett filnamn.
    - Beskrivning: Ange en beskrivning för datakällan.
4. (Tableau Prep Builder) Visa standardskrivalternativet för att skriva nya data till dina filer i avsnittet Skrivalternativ och gör eventuella ändringar om så behövs.Mer information finns i [Anpassa skrivalternativ](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm#flow-writeoptions)
    - Skapa tabell: Det här alternativet skapar en ny tabell eller ersätter den befintliga tabellen med nya utdata.
    - Lägg till i tabell: Det här alternativet lägger till nya data i din befintliga tabell.Om tabellen inte finns redan så skapas en ny tabell och efterföljande körningar lägger till nya rader i den här tabellen.
5. Klicka på Kör flöde för att köra flödet och publicera datakällan.

## Spara flödesutdata till externa databaser

_Det här utdataalternativet är inte tillgängligt när du skapar utdata för flöden som innehåller spatiala data._

> [!IMPORTANT]
> 
> **Viktigt**: Med den här funktionen kan du permanent radera och ersätta data i en extern databas.Kontrollera att du har behörighet att skriva till databasen.  
> För att förhindra förlust av data kan du använda alternativet Anpassad SQL för att göra en kopia av dina tabelldata och köra den innan du skriver flödesdata till tabellen.

Du kan ansluta till data från någon av de anslutningar som Tableau Prep Builder eller webben stöder och mata ut data till en extern databas.Du kan lägga till eller uppdatera data i din databas med rena, förberedda data från ditt flöde varje gång flödet körs.Den här funktionen är tillgänglig för både inkrementella och fullständiga uppdateringsalternativ, såvida inget annat anges.För information om hur du konfigurerar inkrementell uppdatering, se [Uppdatera flödesdata med inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm).

När du sparar din flödesutmatning i en extern databas, gör Tableau Prep följande:

1. Genererar raderna och kör alla SQL-kommandon mot databasen.
2. Skriver data till en tillfällig tabell (eller plattform om utmatning sker till Snowflake) i utdatadatabasen.
3. Om åtgärden lyckas flyttas data från den tillfälliga tabellen (eller din plattform för Snowflake) till måltabellen.
4. Kör alla SQL-kommandon som du vill köra efter att ha skrivit data till databasen.

Om SQL-skriptet misslyckas kommer flödet att misslyckas.Dina data kommer dock fortfarande att laddas i dina databastabeller.Du kan försöka köra flödet igen eller manuellt köra ditt SQL-skript i databasen för att tillämpa det.

### Utdataalternativ

Du kan välja följande alternativ när du skriver data till en databas.Om tabellen inte existerar skapas den när flödet körs för första gången.

- Lägg till i tabell: Det här alternativet lägger till nya data i en befintlig tabell.Om tabellen inte finns skapas den när flödet körs första gången och data läggs till i tabellen vid varje efterföljande flödeskörning.
- Skapa tabell: Detta alternativ skapar en ny tabell med data från ditt flöde.Om tabellen redan finns tas tabellen, och eventuella befintliga datastrukturer eller egenskaper som definierats för tabellen, bort och ersätts med en ny tabell som använder flödesdatastrukturen.Alla fält som finns i flödet läggs till i den nya databastabellen.
- Ersätt data: Det här alternativet tar bort data i den befintliga tabellen och ersätter dem med data från flödet, men bevarar databastabellens struktur och egenskaper.Om tabellen inte finns skapas den när flödet körs första gången och tabelldata ersätts vid varje efterföljande flödeskörning.

### Ytterligare alternativ

Förutom skrivalternativen kan du också inkludera anpassade SQL-skript eller lägga till nya tabeller i din databas.

- **Anpassade SQL-skript**: Ange din anpassade SQL och välj om du vill köra ditt skript före, efter eller både före och efter att data skrivs till databastabellerna.Du kan använda dessa skript för att skapa en kopia av databastabellen innan flödesdata skrivs till tabellen, lägga till ett index, lägga till andra tabellegenskaper och så vidare.
    
    **Obs!** Från och med version 2022.1.1 kan du också infoga parametrar i dina SQL-skript.Mer information finns i [Tillämpa användarparametrar på utmatningssteg](https://help.tableau.com/current/prep/sv-se/prep_parameters.htm#output_parameters).
- **Lägg till en ny tabell**: Lägg till en ny tabell med ett unikt namn i databasen istället för att välja en från den befintliga tabellistan.Om du vill använda ett annat schema än standardschemat (Microsoft SQL Server och PostgreSQL) kan du ange det med syntaxen `[schema name].[table name]`.

### Databaser som stöds och databaskrav

Tableau Prep stöder att skriva flödesdata till tabeller i ett utvalt antal databaser.Flöden som körs på ett schema i Tableau Cloud kan bara skriva till dessa databaser om de är molnbaserade.

Om du ansluter till lokala datakällor kan du, från och med version 2025.1, använda en Tableau Bridge-klient för att ansluta till och uppdatera dina data i Tableau Cloud.Det kräver en Tableau Bridge-klient som är konfigurerad i en Bridge-klientpool, med domänen tillagd i godkännandelistan över privata nätverk.Se till att serverns URL matchar domänen i Bridge-poolen när du ansluter till din datakälla i Tableau Prep Builder och på webben.Mer information finns under ”Databaser” i avsnittet Tableau Cloud i [Publicera ett flöde från Tableau Prep Builder](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Vissa databaser har datarestriktioner eller datakrav.Tableau Prep kan också införa vissa gränser för att upprätthålla maximal prestanda när du skriver data till de databaser som stöds.I följande tabell listas de databaser där du kan spara dina flödesdata och eventuella databasrestriktioner eller krav.Data som inte uppfyller dessa krav kan leda till fel när flödet körs.

**Obs!** Det går inte att ange teckengränser för fält än.Du kan dock skapa tabeller i databasen som innehåller teckenbegränsningar och sedan använda alternativet Ersätt data för att ersätta dina data men behålla tabellens struktur i databasen.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Databas</th><th>Krav eller begränsningar</th></tr><tr><td>Amazon Redshift</td><td><ul><li>Samkörningssekvenser stöds inte.Se dokumentation om <a href="https://docs.aws.amazon.com/redshift/index.html" target="_blank">Amazon Redshift</a> för mer information.</li><li>Fältnamn konverteras alla till små bokstäver.</li><li>Du kan skriva upp till 8192 tecken för textfältsvärden.Längre värden trunkeras.</li></ul></td></tr><tr><td>Amazon S3 (endast utdata)</td><td>Se <a href="#AmazonS3" class="xref">Spara flödesutdata till Amazon&nbsp;S3</a></td></tr><tr><td>Databricks</td><td><ul><li><p>Tableau Prep Builder eller Tableau Server kräver Databricks ODBC-drivrutin version 2.8.2 eller senare.Nödvändiga drivrutiner driftsätts automatiskt i Tableau Cloud-miljöer.</p></li><li><p>Stöds i Tableau Cloud och vid publicering till Tableau Cloud (från och med version&nbsp;2025.3).</p></li><li><p>Tabellnamnet får inte vara längre än 255 tecken eller innehålla något av följande tecken:</p><ul><li><p>Punkt (.)</p></li><li><p>Mellanslag ( )</p></li><li><p>Snedstreck (/)</p></li><li><p>ASCII-kontrolltecken (00–1F hex)</p></li><li><p>DELETE-tecknet (7F hex)</p></li><li><p>Semikolon (;)</p></li></ul></li><li><p>Har bara stöd för alternativen <span class="uicontrol">Skapa</span> och <span class="uicontrol">Ersätt</span>.<span class="uicontrol">Lägg till</span> stöds inte för närvarande.</p></li><li><p>Stöder endast <span class="uicontrol">Fullständig</span> uppdatering.Inkrementell uppdatering stöds inte.</p></li></ul></td></tr><tr><td>Google BigQuery</td><td><ul><li><p>Tableau kan skriva upp till 2&nbsp;GB som utdata till tabellen.</p></li></ul></td></tr><tr><td>Microsoft SQL Server</td><td><ul><li>Du kan skriva upp till 3072 tecken för textfältsvärden.Längre värden trunkeras.</li><li>(Version 2022.3.1 och senare) Flödesutdata som publiceras till Tableau Server ges skrivbehörighet till en Microsoft SQL Server-databas med Kör som-inloggningsuppgifter.Se <code>maestro.output.write_to_mssql_using_runas</code> i <a href="https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm">Alternativ för tsm&nbsp;configuration set</a>.</li></ul></td></tr><tr><td>MySQL</td><td><ul><li>Du kan skriva upp till 8192 tecken för textfältsvärden.Längre värden trunkeras.</li></ul></td></tr><tr><td>Oracle</td><td><ul><li>Fält- och tabellnamn får inte överstiga 30 tecken.</li><li>Du kan skriva upp till 1000 tecken för textfältsvärden.Längre värden trunkeras.</li><li>Specialtecken i fältnamn kan orsaka fel.</li></ul></td></tr><tr><td>Pivotal Greenplum-databas</td><td><ul><li>Du kan skriva upp till 8192 tecken för textfältsvärden.Längre värden trunkeras.</li></ul></td></tr><tr><td>PostgreSQL</td><td><ul><li>Du kan skriva upp till 8192 tecken för textfältsvärden.Längre värden trunkeras.</li></ul></td></tr><tr><td>SAP HANA</td><td><ul><li>Du kan skriva upp till 8192 tecken för textfältsvärden.Längre värden trunkeras.</li></ul></td></tr><tr><td>Snowflake</td><td><ul><li>Du kan skriva upp till 8192 tecken för textfältsvärden.Längre värden trunkeras.</li><li><p>Lageralternativ måste ställas in på att automatiskt återupptas för att Tableau Prep ska kunna skriva data till databaslagret.Mer information finns i avsnittet om <a href="https://docs.snowflake.com/en/user-guide/warehouses-overview.html#auto-suspension-and-auto-resumption" target="_blank">automatisk avstängning och automatisk återupptagning</a> i Snowflake-dokumentationen.</p></li></ul></td></tr><tr><td>Teradata</td><td><ul><li>Du kan skriva upp till 1000 tecken för textfältsvärden.Längre värden trunkeras.</li></ul></td></tr><tr><td>Vertica</td><td><ul><li>Du kan skriva upp till 8192 tecken för textfältsvärden.Längre värden trunkeras.</li></ul></td></tr></tbody></table>

### Spara flödesdata till en databas.

**Obs!** Du kan bädda in dina inloggningsuppgifter för databasen när du publicerar flödet.För mer information om inbäddning av referenser, se avsnittet **Databaser** i [Publicera ett flöde från Tableau Prep Builder](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#Publish)

1. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) i ett steg och välj Lägg till utdata.
2. Välj Databas och molnlagring i listrutan Spara utdata till.
3. På fliken Inställningar anger du följande information:
    - I rullgardinsmenyn Anslutning väljer du databasanslutningen där du vill skriva flödesutmatningen.Endast kopplingar som stöds visas.Det kan vara samma kontakt som du använde för din flödesindata eller en annan kontakt.Om du väljer en annan anslutning blir du ombedd att logga in.
        
        > [!IMPORTANT]
        > 
        > **Viktigt:** Se till att du har skrivbehörighet till den databas du väljer.Annars kan flödet endast delvis bearbeta data.
        
        ![Spara flödesdata till en databas.](/tableau/current/sv-se/prep/sv-se/Img/prep_wtdb1_254.png)
    - I rullgardinsmenyn Databas väljer du databas där du vill spara flödesutdata.Scheman eller databaser måste innehålla minst en tabell för att visas i listrutan.
    - I rullgardinsmenyn Tabell väljer du tabellen där du vill spara flödesutdata.Beroende på det skrivalternativ du väljer kommer en ny tabell att skapas, flödesdata kommer att ersätta alla befintliga data i tabellen, eller så kommer flödesdata att läggas till i den befintliga tabellen.
        
        Om du vill skapa en ny tabell i databasen anger du istället ett unikt tabellnamn i fältet och klickar sedan på Skapa ny tabell.När du kör flödet för första gången, oavsett vilket skrivalternativ du väljer, skapas tabellen i databasen med samma schema som flödet.
        
        ![Dialogrutan Spara utdata till.](/tableau/current/sv-se/prep/sv-se/Img/prep_wtdb3.png)
4. Rutan Utdata öppnas och visar dig en ögonblicksbild av dina data.En fältjämförelse visar de fält i flödet som matchar fälten i tabellen, om tabellen redan finns.Om tabellen är ny visas en en-mot-en-fältmatchning.
    
    ![Spara flödesdata till en databas.](/tableau/current/sv-se/prep/sv-se/Img/prep_wtdb1.png)
    
    Om det finns några missmatchningar i fält visar en statusanteckning eventuella fel.
    
    - **Ingen träff: Fält ignoreras**: Fält finns i flödet men inte i databasen.Fältet kommer inte att läggas till i databastabellen om du inte väljer skrivalternativet Skapa tabell och utför en fullständig uppdatering.Därefter läggs flödesfälten till i databastabellen och använder schemat för flödesutdata.
    - **Ingen träff: Fält kommer innehålla null-värden**: Fält finns i databasen men inte i flödet.Flödet skickar ett null-värde till databastabellen för fältet.Om fältet finns i flödet, men inte matchar eftersom fältnamnet är annorlunda, kan du navigera till ett rensningssteg och redigera fältnamnet så att det matchar databasfältnamnet.Mer information om hur du kan redigera fältnamn finns i [Tillämpa rensningsåtgärder](https://help.tableau.com/current/prep/sv-se/prep_clean.htm#clean_list).
    - **Fel: Fältdatatyper matchar inte**: Datatypen som tilldelats ett fält i både flödet och databastabellen som du skriver utdata till måste matcha, annars kommer flödet att misslyckas.Du kan navigera till ett rengöringssteg och redigera fältdatatypen för att åtgärda detta.Mer information om hur man ändrar datatyper finns i [Granska de datatyper som tilldelats dina data](https://help.tableau.com/current/prep/sv-se/prep_explore.htm#reviewdatatypes).
5. Välj ett skrivalternativ.Du kan välja ett annat alternativ för fullständig och inkrementell uppdatering och alternativet tillämpas när du väljer din metod för flödeskörning.Mer information om hur du kör vårt flöde med inkrementell uppdatering finns i [Uppdatera flödesdata med inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm).
    - Lägg till i tabell: Det här alternativet lägger till nya data i en befintlig tabell.Om tabellen inte finns skapas den när flödet körs första gången och data läggs till i tabellen vid varje efterföljande flödeskörning.
    - Skapa tabell: Detta alternativ skapar en ny tabell.Om tabellen med samma namn redan finns tas den befintliga tabellen bort och ersätts med den nya tabellen.Alla befintliga datastrukturer eller egenskaper som definierats för tabellen tas också bort och ersätts med flödesdatastrukturen.Alla fält som finns i flödet läggs till i den nya databastabellen.
    - Ersätt data: Det här alternativet tar bort data i den befintliga tabellen och ersätter dem med data från flödet, men bevarar databastabellens struktur och egenskaper.
6. (valfritt) Klicka på fliken Anpassa SQL och ange ditt SQL-skript.Du kan ange ett skript för att köra Före och Efter data skrivs till tabellen.
    
    ![Spara utdata till en databastabell.](/tableau/current/sv-se/prep/sv-se/Img/prep_wtdb4.png)
7. Klicka på Kör flöde för att köra flödet och skriva dina data till din valda databas.

## Spara flödesutdata till datauppsättningar i CRM Analytics

_Stöds i Tableau Prep Builder och på webben från och med version 2022.3._

**Obs!** CRM Analytics har flera krav och vissa begränsningar när man integrerar data från externa källor.För att säkerställa att du kan skriva ditt flödesutdata till CRM Analytics, se [Överväganden innan du integrerar data i datauppsättningar](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_considerations.htm) i Salesforce-hjälpen.

Rensa din data med Tableau Prep och få bättre förutsägelseresultat i CRM Analytics.Anslut helt enkelt till data från någon av kopplingarna som Tableau Prep Builder eller Tableau Prep på webben har stöd för.Tillämpa sedan omvandlingar för att rensa dina data och mata ut dina flödesdata direkt till datauppsättningar i CRM Analytics som du har åtkomst till.

Flöden som matar ut data till CRM Analytics kan inte köras med kommandoradsgränssnittet.Du kan köra flöden manuellt med Tableau Prep Builder eller med hjälp av ett schema på webben med Tableau Prep Conductor.

### Förutsättningar

För att mata ut flödesdata till CRM Analytics behöver du kontrollera att du har följande licenser, åtkomst och behörigheter i Salesforce och Tableau.

#### Salesforce-krav

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">krav</th><th class="table--plain" style="text-align: left;">beskrivning</th></tr></thead><tbody><tr><td class="table--plain"><b>Salesforce-behörigheter</b></td><td class="table--plain"><p>Du måste tilldelas någon av licenserna<span class="uicontrol"> CRM Analytics Plus</span> eller<span class="uicontrol"> CRM Analytics Growth</span>.</p><p><span class="uicontrol">CRM Analytics Plus</span>-licensen inkluderar följande behörighetsuppsättningar:</p><ul><li><p><span class="uicontrol">CRM Analytics Plus-administratör</span>: Aktiverar alla behörigheter som krävs för att administrera CRM Analytics-plattformen och Einstein Discovery, inklusive behörigheter för att skapa och hantera CRM Analytics-mallade appar och Apps.</p></li><li><p><span class="uicontrol">CRM Analytics Plus-användare</span>: Aktiverar alla behörigheter som krävs för att använda CRM Analytics-plattformen, Einstein Discovery och CRM Analytics-mallade appar och Apps.</p></li></ul><p><span class="uicontrol">CRM Analytics Growth</span>-licensen inkluderar följande behörighetsuppsättningar:</p><ul><li><p><span class="uicontrol">CRM Analytics Growth-administratör</span>: Aktiverar alla behörigheter som krävs för att administrera CRM Analytics-plattformen, inklusive behörigheter för att skapa och hantera CRM Analytics-mallade appar och program.</p></li><li><p><span class="uicontrol">CRM Analytics Growth-användare</span>: Aktiverar alla behörigheter som krävs för att använda CRM Analytics-plattformen och CRM Analytics-mallade appar och program.</p></li></ul><p>Mer information finns i <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_general.htm" target="_blank">Läs om CRM Analytics-licenser och behörighetsuppsättningar</a> och <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_basic.htm" target="_blank">Välj och tilldela behörighetsuppsättningar för användare</a> i Salesforce-hjälpen.</p></td></tr><tr><td class="table--plain"><p><b>Administratörsinställningar</b></p></td><td class="table--plain"><p>Salesforce-administratörer måste konfigurera:</p><ul><li><b>Tableau Prep-tillägg</b>: Konfigurera Salesforce för att <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">skapa ett externt klientprogram</a> (rekommenderas) eller <a href="https://help.tableau.com/current/server/sv-se/config_oauth_sfdc.htm#step-1-create-a-salesforce-connected-app" target="_blank">skapa ett anslutet program</a> (inaktuell) för Tableau Server (grundläggande).Krävs endast för Tableau Server.</li></ul></td></tr></tbody></table>

#### Förutsättningar för Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">krav</th><th class="table--plain" style="text-align: left;">beskrivning</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licens och behörigheter för Tableau Prep</b></p></td><td class="table--plain"><p>Creator-licens</p><p>Som Creator måste du logga in på ditt Salesforce-organisationskonto och autentisera dig innan du kan välja appar och datauppsättningar för att mata ut dina flödesdata.</p></td></tr><tr><td class="table--plain"><p><b>OAuth-dataanslutningar</b></p></td><td class="table--plain"><p>Som serveradministratör konfigurerar du Tableau Server med ett OAuth-klient-ID och en hemlighet på kopplingen.Detta krävs för att köra flöden på Tableau Server.</p><p>Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/config_oauth_sfdc.htm#step-2-configure-tableau-server-for-salesforcecom-oauth" target="_blank">Konfigurera <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> för Salesforce.com OAuth</a> i Tableau Server-hjälpen.</p></td></tr></tbody></table>

### Spara flödesdata till CRM Analytics

Följande CRM Analytics-indatagränser gäller när du sparar från Tableau Prep Builder till CRM Analytics.

- Maximal filstorlek för extern datauppladdning: 40 GB
- Maximal filstorlek för alla externa datauppladdningar under en 24-timmarsperiod: 50 GB

1. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) i ett steg och välj Lägg till utdata.
2. Välj CRM Analytics i listrutan Spara utdata till.
    
    ![Alternativ för att spara datauppsättningar, med listrutan Anslutning utökad.](/tableau/current/sv-se/prep/sv-se/Img/prep_output_crma_signin.png)
3. Anslut till Salesforce i avsnittet Datauppsättning.
    
    Logga in på Salesforce och klicka på Tillåt för att ge Tableau åtkomst till CRM Analytics-appar och -datauppsättningar eller välj en befintlig Salesforce-anslutning
4. Välj ett befintligt datauppsättningsnamn i fältet Namn.Detta skriver över och ersätter datauppsättningen med dina flödesutdata.Annars skriver du ett nytt namn och klickar på Skapa ny datauppsättning för att skapa en ny datauppsättning i den valda CRM Analytics-appen.
    
    **Obs!** Datauppsättningsnamn får inte överstiga 80 tecken.
    
    ![Alternativ för att spara datauppsättningar, med MyDataSet angivet i namnfältet.](/tableau/current/sv-se/prep/sv-se/Img/prep_output_crma_dataset.png)
5. Under fältet Namn verifierar du att appen som visas är den som du har behörighet att skriva till.
    
    För att ändra appen klickar du på Bläddra bland datauppsättningar och väljer sedan appen i listan, anger datauppsättningens namn i fältet Namn och klickar på Acceptera.
    
    ![Dialogrutan Välj datauppsättning, som visar en lista över datauppsättningar.](/tableau/current/sv-se/prep/sv-se/Img/prep_output_crma_dataset_app.png)
6. I avsnittet Skrivalternativ är Fullständig uppdatering och Skapa tabell de enda alternativen som stöds.
7. Klicka på Kör flöde för att köra flödet och skriva dina data till CRM Analytics-datauppsättningen.
    
    Om flödet körs framgångsrikt kan du verifiera utdataresultaten i CRM Analytics på fliken Övervaka i datahanteraren.Mer information om den här funktionen finns i [Övervaka en extern databelastning](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_systemjob_monitoring.htm) i Salesforce-hjälpen.

## Spara flödesutdata till Data Cloud

_Stöds i Tableau Prep Builder och på webben från och med version 2023.3._

Förbered data med Tableau Prep och associera dem sedan med befintliga datauppsättningar i Data Cloud.Använd någon av de kopplingar som Tableau Prep Builder eller Tableau Prep på webben har stöd för för att importera data, rensa och förbereda dem och sedan mata ut flödesdata direkt till Data Cloud med hjälp av inhämtnings-API:et.

### Behörighetskrav

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><tbody><tr><td class="table--plain"><p><b>Salesforce-licens</b></p></td><td class="table--plain"><p>Information om Data Cloud-utgåvor och tilläggslicenser finns i <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm">Standardutgåvor och licenser för Data Cloud</a> (på engelska) i Salesforce-hjälpen.</p><p>Läs även <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_limits_and_guidelines.htm">Begränsningar och riktlinjer för Data Cloud</a> (på engelska).</p></td></tr><tr><td class="table--plain"><b>Behörigheter för datautrymmen</b></td><td class="table--plain"><p>Du måste vara tilldelad till ett datautrymme och även till en av följande behörighetsuppsättningar i Data Cloud:</p><ul><li>Administratör för Customer Data Cloud</li><li>Administratör för Data Cloud för marknadsföring</li><li>Datamedveten specialist för Data Cloud för marknadsföring</li></ul><p>Mer information finns i <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_spaces.htm" target="_blank">Hantera datautrymmen</a> (på engelska) och <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_space_permission_sets.htm" target="_blank">Hantera datautrymmen med äldre behörighetsuppsättningar</a> (på engelska).</p></td></tr><tr><td class="table--plain"><p><b>Behörighet för inhämtning till Data Cloud</b></p></td><td class="table--plain"><p>Du måste tilldelas följande för fältåtkomst för inhämtning till Data Cloud:</p><ul><li>Salesforce-koppling för Data Cloud</li></ul><p>Mer information finns i <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_user_permissions_external_salesforce_org.htm">Aktivera behörigheter för objekt och fält</a> (på engelska).</p></td></tr><tr><td class="table--plain"><b>Salesforce-profiler</b></td><td class="table--plain"><p>Aktivera profilåtkomst för:</p><ul><li>Administrativa behörigheter: API-aktiverat</li><li>Programåtkomst (extern klientprogram eller anslutet program): <i>ProgramNamn</i></li></ul></td></tr><tr><td class="table--plain"><b>Licens och behörigheter för Tableau Prep</b></td><td class="table--plain">Creator-licensSom Creator-användare måste du logga in på ditt Salesforce-organisationskonto och autentisera dig innan du kan välja appar och datauppsättningar för utmatning av flödesdata.</td></tr></tbody></table>

### Spara flödesdata till Data Cloud

Om du redan använder inhämtnings-API:et och anropar API:erna manuellt för att spara datauppsättningar till Data Cloud, kan du förenkla det arbetsflödet med Tableau Prep.Den konfiguration som krävs är samma som för Tableau Prep.

Om det här är första gången du sparar data till Data Cloud följer du konfigurationskraven i [Konfigurationskrav för Data Cloud](#saveDC_setup).

1. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) i ett steg och välj Lägg till utdata.
2. Välj **Salesforce Data Cloud** i listrutan Save output to (Spara utdata till).

![En listrutemeny med alternativ för att spara dina utdata.](/tableau/current/sv-se/prep/sv-se/Img/prep_saveDC.png)

4. I avsnittet Object (Objekt) väljer du Salesforce Data Cloud-organisation att logga in på.
    
    ![Ett exempel på att spara utdata till Salesforce Data Cloud.](/tableau/current/sv-se/prep/sv-se/Img/prep_saveDCName.png)
5. Klicka på Sign In (Logga in) på Salesforce Data Cloud-menyn.

Det öppnas ett webbläsarfönster för _https://login.salesforce.com/_.

![Salesforce Data Cloud-autentiseringsfönstret som uppmanar användarna att logga in med OAuth.](/tableau/current/sv-se/prep/sv-se/Img/prep_saveDC_login.png)

8. Logga in på Data Cloud-organisationen med ditt användarnamn och lösenord.
9. Klicka på **Allow** (Tillåt) i formuläret Allow Access (Tillåt åtkomst).

![Formuläret Tillåt åtkomst som visas när du loggar in på Data Cloud.](/tableau/current/sv-se/prep/sv-se/Img/prep_saveDC_allow.png)

11. I avsnittet Save output to (Spara utdata till) anger du kopplingen för inhämtnings-API:et och objektnamnet.

![Ett formulär för att spara utdata till Salesforce Data Cloud.](/tableau/current/sv-se/prep/sv-se/Img/prep_saveDC_ingestion.png)

13. Gör följande för att hitta namnet på kopplingen för inhämtnings-API:et och motsvarande objektnamn:
    - Logga in på Salesforce Data Cloud och gå till Data Cloud Setup (Data Cloud-konfiguration).
        
        ![Menyn Setup (Konfiguration) i en Salesforce-organisation som visar menyalternativet Data Cloud Setup (Data Cloud-konfiguration).](/tableau/current/sv-se/prep/sv-se/Img/prep_wtdb_DC_setup.png)
    - I rutan för snabbsökning skriver du Users (Användare) och väljer sedan Ingestion API (Inhämtnings-API) i resultatet.
        
        ![Snabbsökningsmenyn i Data Cloud Setup (Data Cloud-konfiguration) för en Salesforce-organisation, som visar menyalternativet Ingestion API (Inhämtnings-API).](/tableau/current/sv-se/prep/sv-se/Img/prep_wtdb_DC_Ingestion_API_menu.png)
    - På sidan Ingestion API (Inhämtnings-API) visas tillgängliga kopplingar under Connector Name (Kopplingsnamn).
        
        ![Salesforce Data Cloud-sidan Ingestion API (Inhämtnings-API), som visar listan kopplingsnamn.](/tableau/current/sv-se/prep/sv-se/Img/prep_wtdb_DC_Ingestion_API_Connectors.png)
    - Välj en koppling i listan för att hitta motsvarande Object Name (Objektnamn) för den koppling som du vill använda.I avsnittet Schema på sidan Connector Details (Kopplingsinformation) visas motsvarande objekt under Object Name (Objektnamn).
        
        ![Sidan Connector Details (Kopplingsinformation) i Salesforce Data Cloud, som visar motsvarande objekt för kopplingen.](/tableau/current/sv-se/prep/sv-se/Img/prep_wtdb_DC_Ingestion_API_Connectors_Object.png)
14. Avsnittet Write Options (Skrivalternativ) talar om att befintliga rader uppdateras om det angivna värdet redan finns i en tabell eller att en ny rad infogas om det angivna värdet inte finns.
15. Klicka på Run Flow (Kör flöde) för att köra flödet och skriva data till Data Cloud.
16. Kontrollera data i Data Cloud genom att visa körstatusen i dataströmmen och objekten i datautforskaren.

#### Överväganden

- Du kan bara köra ett flöde åt gången.Körningen måste slutföras i Data Cloud innan du kan spara utdata igen.
- Det kan ta lite tid att spara ett flöde till Data Cloud.Kontrollera statusen i Data Cloud.
- Data sparas i Data Cloud med hjälp av Upsert-funktionen.Om en post i en fil matchar en befintlig post uppdateras den befintliga posten med värdena i dina data.Om ingen matchning hittas skapas posten som en ny enhet.
- För Prep Conductor uppdateras data inte om du schemalägger samma flöde att köras automatiskt.Det beror på att endast Upsert stöds.
- Du kan inte avbryta jobbet under tiden det sparas till Data Cloud.
- Det sker ingen kontroll av fält som sparas till Data Cloud.Kontrollera data i Data Cloud.

### Konfigurationskrav för Data Cloud

De här stegen krävs för att spara Tableau Prep-flöden till Data Cloud.Du hittar detaljerad information om Data Cloud-koncept och datamappning mellan Tableau-datakällor och Data Cloud i [Om Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm) (på engelska).

#### Konfigurera en koppling för inhämtnings-API

Skapa en dataström för inhämtnings-API:et från källobjekten genom att ladda upp en schemafil i OpenAPI-format (OAS) med filtillägget .yaml.Schemafilen beskriver hur data från webbplatsen är strukturerade.Mer information finns i [Exempel på YAML-fil](#YMAL) och [Ingestion API.](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm)

1. Klicka på kugghjulsikonen för Setup (Konfiguration) och sedan på Data Cloud Setup (Konfiguration av Data Cloud).
2. Klicka på Ingestion API (Inhämtnings-API).
3. Klicka på New (Ny) och ange ett kopplingsnamn.
4. På informationssidan för den nya kopplingen laddar du upp en schemafil i OpenAPI-format (OAS) med filtillägget `.yaml`.Schemafilen beskriver hur data som överförs via API:t är strukturerade.

**Obs!** Scheman för inhämtnings-API:et har fastställda krav.Läs avsnittet [Schemakrav](#saveDC_schemReq) innan inhämtning.

6. Klicka på Save (Spara) i formuläret Preview Schema (Förhandsgranska schema).

#### Skapa en dataström

Dataströmmar är en datakälla som hämtas till Data Cloud.De består av anslutningar och tillhörande data som hämtas till Data Cloud.

1. Gå till App Launcher (Appstartaren) och välj Data Cloud.
2. Klicka på fliken Data Streams (Dataströmmar).
3. Klicka på New (Ny), välj Ingestion API (Inhämtnings-API) och klicka sedan Next (Nästa).
4. Välj inhämtnings-API:et och objekten.
5. Välj Data Space (Datautrymme), Category (Kategori) och Primary Key (Primärnyckel) och klicka sedan på Next (Nästa).

En äkta primärnyckel måste användas för Data Cloud.Om det inte finns någon måste du skapa ett formelfält för primärnyckeln.

För Category (Kategori) kan du välja mellan Profile (Profil), Engagement (Engagemang) eller Other (Annat).Ett datumtidsfält måste finnas för objekt som är avsedda för kategorin Engagement (Engagemang).Objekt av typen Profile (Profil) eller Other (Annat) har inte samma krav.Mer information finns i [Kategori](https://help.salesforce.com/s/articleView?id=sf.c360_a_category.htm) (på engelska) och [Primärnyckel](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm) (på engelska).

8. Klicka på Deploy (Distribuera).

Nu har du en dataström och ett datasjöobjekt.Du kan nu lägga till dataströmmen i ett datautrymme.

![En dataströmsida i Salesforce Data Cloud.](/tableau/current/sv-se/prep/sv-se/Img/prep_saveDC_data_stream.png)

#### Lägga till en dataström i ett datautrymme

När du tar in data från en källa till Data Cloud kopplar du datasjöobjekten till det relevanta datautrymmet med eller utan filter.

1. Klicka på fliken Data Spaces (Datautrymmen).

![En tabell över nyligen visade datautrymmen.](/tableau/current/sv-se/prep/sv-se/Img/prep_saveDCSF_recent.png)

3. Välj standarddatautrymmet eller namnet på det datautrymme som du tilldelats.
4. Klicka på Add Data (Lägg till data).
5. Välj det datasjöobjekt du skapade och klicka på Next (Nästa).
6. (Valfritt)Välj filter för objektet.
7. Klicka på Save (Spara).

#### Mappa datasjöobjektet till Salesforce-objekt

Datamappning relaterar fält för datasjöobjekt till fält för datamodellobjekt.

1. Gå till fliken Data Stream (Dataström) och välj den dataström du skapade.
    
    ![Ett formulär för datamappningsstatus med knappen Starta.](/tableau/current/sv-se/prep/sv-se/Img/prep_saveDC_map.png)
2. Klicka på Start (Starta) i avsnittet Data Mapping (Datamappning).

På arbetsytan för fältmappning ser du källdatasjöobjekten till vänster och måldatamodellobjekten till höger.Mer information finns i [Mappa datamodellobjekt](https://help.salesforce.com/s/articleView?id=sf.c360_a_map_custom_data_model_objects.htm) (på engelska).

#### Skapa ett externt klientprogram eller anslutet program för Data Cloud Ingestion API

Innan du kan skicka data till Data Cloud med inhämtnings-API:et måste du konfigurera Salesforce för användning av ett externt klientprogram eller ett anslutet program.Mer information finns i följande avsnitt i Salesforce-hjälpen:

- För externa klientprogram: [Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5) och [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)
- För anslutna program: [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=sf.connected_app_create_api_integration.htm) och [Create a connected App for Data Cloud Ingestion API](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_ingestion_api_connected_app.htm)

Som en del av konfigurationen av ditt externa klientprogram eller anslutna program för inhämtnings-API:et måste du välja följande OAuth-omfattningar:

- Komma åt och hantera data för inhämtnings-API:et för Data Cloud (cdp\_ingest\_api)
- Hantera Data Cloud-profildata (cdp\_profile\_api)
- Köra ANSI SQL-frågor på Data Cloud-data (cdp\_query\_api)
- Hantera användardata via API:er (api)
- Utföra förfrågningar å dina vägnar när som helst (refresh\_token, offline\_access)

#### Schemakrav

För att kunna skapa en källa för inhämtnings-API:et i Data Cloud måste den schemafil du laddar upp uppfylla vissa krav.Mer information finns i [Krav för scheman för inhämtnings-API](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_schema_req.htm) (på engelska).

- Uppladdade scheman måste ha ett giltigt OpenAPI-format med tillägget .yml eller .yaml.OpenAPI version 3.0.x stöds.
- Objekt får inte ha kapslade objekt.
- Varje schema måste ha minst ett objekt.Varje objekt måste ha minst ett fält.
- Objekt får inte ha fler än 1 000 fält.
- Objektnamn får inte vara längre än 80 tecken.
- Objektnamn får bara innehålla a-ö, A-Ö, 0–9, \_, -.Inga Unicode-tecken.
- Fältnamn får bara innehålla a-ö, A-Ö, 0–9, \_, -.Inga Unicode-tecken.
- Fältnamn får inte vara något av dessa reserverade ord: date\_id, location\_id, dat\_account\_currency, dat\_exchange\_rate, pacing\_period, pacing\_end\_date, row\_count, version.Fältnamn får inte innehålla strängen \_\_.
- Fältnamn får inte överstiga 80 tecken.
- Fält måste uppfylla följande krav på typ och format:
    - För text eller boolesk typ: sträng
    - För nummertyp: nummer
    - För datumtyp: sträng; format: datum-tid
- Objektnamn får inte dupliceras och de är inte skiftlägeskänsliga.
- Objekt får inte ha duplicerade fältnamn och de är inte skiftlägeskänsliga.
- DateTime-datatypfält i nyttolaster måste vara ISO 8601 UTC Zulu med formatet yyyy-MM-dd’T’HH:mm:ss.SSS’Z'.

När du uppdaterar schemat ska du vara medveten om följande:

- Befintliga fältdatatyper kan inte ändras.
- När ett objekt uppdateras måste alla befintliga fält för det objektet finnas.
- Den uppdaterade schemafilen innehåller bara ändrade objekt, så du behöver inte ha en heltäckande lista över alla objekt varje gång.
- Ett datumtidsfält måste finnas för objekt som är avsedda för kategorin Engagement (Engagemang).Objekt av typen `profile` eller `other` har inte samma krav.

#### Exempel på YAML-fil

openapi: 3.0.3
  components:
    schemas:
      owner:
        type: object
        required:
          - id
          - name
          - region
          - createddate 
        properties: 
          id: 
            type: integer 
            format: int64 
          name: 
            type: string 
            maxLength: 50 
          region: 
            type: string 
            maxLength: 50 
          createddate: 
            type: string 
            format: date-time 
       car: 
         type: object 
         required: 
           - car\_id 
           - color 
           - createddate 
         properties: 
           car\_id: 
             type: integer 
             format: int64 
         color:
           type: string 
           maxLength: 50
         createddate: 
           type: string 
           format: date-time 

## Spara flödesutdata till Amazon S3

_Finns i Tableau Prep Builder 2024.2 och senare samt i Webbredigering och Tableau Cloud.Den här funktionen finns inte i Tableau Server än._

Du kan ansluta till data från alla kopplingar som Tableau Prep Builder eller webben har stöd för och spara flödesutdata som en .parquet- eller .csv-fil till Amazon S3.Utdata kan sparas som nya data eller så kan du skriva över befintliga S3-data.För att förhindra dataförlust kan du använda alternativet Anpassad SQL för att göra en kopia av tabelldata och köra den innan du sparar flödesdata till S3.

Att spara flödesutdata och ansluta till S3-kopplingen är två skilda saker.Du kan inte återanvända en befintlig S3-anslutning som du använt som en Tableau Prep-indataanslutning.

Det finns ingen gräns för den totala datavolymen och antalet objekt du kan lagra i Amazon S3.Enskilda Amazon S3-objekt kan variera i storlek från som minst 0 byte till högst 5 TB.Det största objekt som kan laddas upp i en enda PUT-åtgärd är 5 GB.För objekt som är större än 100 MB bör kunder överväga att använda uppdelad uppladdning.Läs mer i [Ladda upp och kopiera objekt med uppdelad uppladdning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html) (på engelska).

#### Behörigheter

Om du vill skriva till Amazon S3-bucketen behöver du känna till bucketregionen, bucketnamnet, ID:t för åtkomstnyckeln och den hemliga åtkomstnyckeln.För att få de här nycklarna måste du skapa en IAM-användare (Identity and Access Management) inom AWS.Läs mer i [Hantera åtkomstnycklar för IAM-användare](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html) (på engelska).

### Spara flödesdata till Amazon S3

1. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) i ett steg och välj Lägg till utdata.
2. Välj **Databas och molnlagring** i listrutan Spara utdata till.
3. I avsnittet Tabell > Anslutning väljer du Amazon S3 (endast utdata).
4. I formuläret Amazon S3 (endast utdata) lägger du till följande information:
    
    - **ID för åtkomstnyckel**: Det nyckel-ID som du använde för att signera förfrågningarna till Amazon S3.
    - **Hemlig åtkomstnyckel**: Säkerhetsuppgifter (lösenord, åtkomstnycklar) som används för att verifiera att du har behörighet att komma åt AWS-resursen.
    - **Bucketregion**: Amazon S3-bucketplatsen (regional AWS-slutpunkt).Till exempel: us-east-2.
    - **Bucketnamn**: Namnet på den S3-bucket du vill skriva flödesutdata till.Två AWS-konton i samma region kan inte ha samma bucketnamn.
    
    **Obs!** Om du vill ta reda på din S3-region och ditt bucketnamn loggar du in på ditt AWS S3-konto och går till AWS S3-konsolen.
5. Klicka på Logga in.
6. I URI-fältet i S3 anger du namnet på `.csv`\- eller `.parquet`\-filen.Som standard är fältet ifyllt med `s3://<your_bucket_name>`.Filnamnet måste ha filtillägget `.csv` eller `.parquet.`
    
    Du kan spara flödesutdata som ett nytt S3-objekt eller skriva över ett befintligt S3-objekt.
    
    - För ett nytt S3-objekt skriver du namnet på `.parquet`\- eller `.csv`\-filen.URI:n visas i förhandsgranskningstexten.Exempel: `s3://<bucket_name><name_file.csv>`.
    - Om du vill skriva över ett befintligt S3-objekt skriver du namnet på `.parquet`\- eller `.csv`\-filen eller klickar på Bläddra för att hitta befintliga `.parquet`\- eller `.csv`\-filer i S3.
        
        **Obs!** Fönstret Bläddra bland objekt visar bara filer som har sparats vid tidigare inloggningar till Amazon S3.
7. För Skrivalternativ skapas ett nytt S3-objekt med data från ditt flöde.Om data redan finns tas alla befintliga datastrukturer eller egenskaper som definierats för objektet bort och ersätts med nya flödesdata.Alla fält som finns i flödet läggs till i det nya S3-objektet.
8. Klicka på Kör flöde för att köra flödet och skriva data till S3.
    
    Du kan verifiera att data sparades till S3 genom att logga in på ditt AWS S3-konto och gå till AWS S3-konsolen.

## Andra artiklar i det här avsnittet