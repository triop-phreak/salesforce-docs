---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06a3e08f839b6ab19be63e5caedbb273768714276e21fda870ae9bab3eacee1d
title: Hantera bakgrundsjobb i Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/online/sv-se/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c08b5d20d0dbc87b5abb995852b4e7881512b61d0679a564009ef2ebe5bc3444
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera bakgrundsjobb i Tableau Cloud

I Tableau Cloud kan användare schemalägga extraktuppdateringar, prenumerationer eller flöden så att de körs regelbundet.Dessa schemalagda objekt kallas för **Uppgifter**.Bakgrundsprocessorn initierar unika instanser av de här uppgifterna för att köra dem då de är schemalagda.De unika instanser av uppgifter som initieras som ett resultat av detta kallas för **Jobb**.Jobb skapas också för körningar som initieras manuellt, med **Kör nu** i webbgränssnittet eller programmatiskt med REST API- eller tabcmd-kommandon.

Till exempel skapas en extraktuppdatering som körs dagligen klockan 09:00.Detta är en extraktuppdateringsuppgift, och klockan 09:00 varje dag skapas ett jobb som körs av bakgrundsprocessorn.

När de här jobben körs kan det hända att bakgrundsprocessorn använder mycket resurser vid olika tidpunkter under dagen.Med hjälp av funktionen Jobbhantering kan platsadministratörer få mer information om de här jobben som utförs på deras plats och vidta åtgärder för jobben för att hantera användningen av på ett bättre sätt.

Du kan också hantera dina resurser med inställningarna **Kör nu** på sidan för **allmänna inställningar** genom att antingen tillåta eller blockera användare från att köra jobb manuellt.Detta alternativ väljs som standard för att låta användare köra jobb manuellt.Förhindra att användare kör jobb manuellt genom att avmarkera kryssrutan.

Sidan Jobb som innehåller information om jobb kan nås genom att navigera till menyn **Befintliga uppgifter** i den vänstra navigeringsmenyn.

**Obs!** Information om jobb kan endast visas av platsadministratörer.

## Översikt

Det här ämnet beskriver hur du granskar och förstår informationen som visas på jobbsidan.

Din Tableau Cloud\-plats har kapacitet att stödja alla dina användares analysbehov.En plats inkluderar kapacitet för lagring och uppgifter som måste utföras på platsen för extrakt, mätvärden, prenumerationer och flöden.(Den gamla funktionen Mätvärden fasade ut i februari 2024 för Tableau Cloud och i Tableau Server version 2024.2. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).) På jobbsidan kan du övervaka uppgifterna för Tableau Cloud\-platsen.Mer information om platskapacitet finns i [Tableau Cloud-kapacitet](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm).

Längst upp på sidan finns statistik på hög nivå över antalet **Misslyckade**, **Slutförda** och **Avbrutna** jobb under de senaste 24 timmarna.De här värdena ändras inte om du använder filter.

![Tabell på sidan Jobb som visar jobb-ID:n, statusar, uppgiftstyper och körtider.](/tableau/current/sv-se/online/sv-se/Img/jobs_page.png)

För varje jobb som genereras finns ett jobb-ID, statusen för jobbet, prioriteten, typen av uppgift som jobbet genererades från, innehållet som är associerat med jobbet, aktuell körtid (om jobbet pågår), aktuell kötid (om det är köat) samt genomsnittlig körtid och genomsnittlig kötid.

Välj ett namn i kolumnen **Innehåll** för att gå till sidan för det innehållet.Om innehållet har tagits bort visar kolumnen **Innehåll** varken något namn eller någon länk.

**Obs!** Prioriteten för uppgifter och scheman kan inte justeras i Tableau Cloud.

Tableau registrerar historiska kör- och kötider för att beräkna den genomsnittliga körtiden och genomsnittliga kötider.Både genomsnittliga körtider och genomsnittliga kötider beräknas som viktade medelvärden med hjälp av följande formel: ((aktuell körtid eller kötid i genomsnitt x 4) + senaste körtid eller kötid)/ 5.

Om du vill ha mer information om ett jobb och dess uppgift väljer du jobb-ID:t för att öppna sidan Information om uppgift.Du kan också använda jobb-ID:t för att hitta jobbet i administratörsvyer.

### Information om uppgift

Från och med oktober 2026 visar sidan **Information om uppgift** information om ett jobbs uppgift och körhistorik från de senaste 30 dagarna.Använd den för att kontrollera att en uppgift körs som väntat.Om något går fel kan du ta reda på varför ett jobb misslyckades och vem som äger innehållet eller hitta mönster som upprepade fel eller längre kötider.

Du kan öppna sidan **Information om uppgift** från sidan Jobb på två sätt:

- Välj ett jobb-ID.
- Välj de tre punkterna bredvid jobb-ID:t och välj sedan **Visa information**.

**Obs!** Om det innehåll som är kopplat till ett jobb har tagits bort öppnas en dialogruta i stället för sidan Information om uppgift när du väljer jobb-ID:t.

![Sidan Information om uppgift som visar uppgiftsinställningar och en tabell med jobbets körhistorik.](/tableau/current/sv-se/online/sv-se/Img/task_details.png)

Längst upp på sidan visas information om uppgiften:

- **Innehåll**: Det innehåll som är kopplat till uppgiften.Välj namnet för att gå till innehållets sida.
- **Innehållsägare**: Den användare som äger innehållet.
- **Projekt**: Det projekt som innehåller innehållet.
- **Plats**: Den plats som innehåller innehållet.
- **Senast lyckade körning**: Datum och tid då uppgiften senast slutfördes.
- **Datum och tid för nästa körning**: Datum och tid då uppgiften är schemalagd att köras nästa gång.
- **Genomsnittlig körtid**: Den genomsnittliga tid som uppgiftens jobb tar att köra, beräknat som ett viktat medelvärde av uppgiftens senaste jobb.
- **Genomsnittlig kötid**: Den genomsnittliga tid som uppgiftens jobb väntar i kön innan de startas beräknat på samma sätt som den genomsnittliga körtiden.
- **Typ av uppgift**: Uppgiftens typ, till exempel extraktuppdatering, prenumeration eller flöde.
- **Schema**: Hur ofta uppgiften körs, inklusive tid och tidszon.
- **Prioritet**: Uppgiftens prioritet.Lägre nummer har högre prioritet.
- **Uppgiftsskapare**: Den användare som skapade uppgiften.

I avsnittet **Jobbets körhistorik** visas alla jobb som uppgiften har genererat under de senaste 30 dagarna med det senaste jobbet först.Bläddra nedåt för att läsa in äldre jobb.För varje jobb visas:

- **Jobb-ID**: Jobbets ID-nummer.Använd det för att hitta jobbet i administratörsvyer.
- **Jobbets LUID**: Jobbets unika identifierare.Använd det för att hänvisa till jobbet i REST API.
- **Status**: Jobbets status, till exempel Slutfört, Misslyckat eller Avbrutet.
- **Information**: Meddelanden om jobbet.Ett prenumerationsjobb visar till exempel hur många vyer som har skickats utan problem.Andra meddelanden kan bland annat vara en felorsak, ett fördröjningsmeddelande eller anledningen till att ett jobb avbröts.
- **Bridge**: För Bridge-uppdateringsjobb visas Bridge-poolen och den klient som jobbet kördes på.
- **Schemalagt**: Datum och tid då jobbet har schemalagts för att köras.
- **Startat**: Datum och tid då jobbet började köras.
- **Slutfördes**: Datum och tid då jobbet slutfördes.
- **Kötid**: Den tid jobbet väntade i kön innan det startades.
- **Körtid**: Hur lång tid det tog att köra jobbet.

### Typer av uppgifter

Det finns flera typer av uppgifter:

- Extrakt: Här ingår att skapa extrakt, inkrementella extraktuppdateringar samt fullständiga extraktuppdateringar.Extrakt kan köras enligt ett schema eller manuellt med **Kör nu**.
    
    - Bridge-uppdatering: Inkluderar fullständiga och inkrementella extraktuppdateringar som använder Cloud-scheman.Mer information finns i [Om Bridge-uppdateringsjobb](#bridge).
- Prenumerationer: Inkluderar prenumerationer på arbetsböcker och vyer.Prenumerationer kan köras enligt ett schema eller när data uppdateras.Läs mer i [Skapa en prenumeration på en vy eller arbetsbok](https://help.tableau.com/current/online/sv-se/subscribe_user.htm).
- Flöde: Inkluderar schemalagda flöden och manuella flödeskörningar.Du kan läsa mer om maximal körtid för flöden i [Körtidskapacitet för jobb](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm) och om kapacitetsbegränsningar vid körning av samtidiga flödesjobb i [Kapacitet för samtidiga jobb](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm).Om du schemalägger fler flöden än antalet resursblock kan detta resultera i ett fel.Se kunskapsbasartikeln [Flödesjobb väntar](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=sv-se) för mer information.
- Kryptering: Inkluderar följande:
    
    - Kryptering och dekryptering av extrakt
    - Kryptering och dekryptering av flöden
    - Ändra sessionsnyckel för extrakt och flöden

### Filter

Du kan filtrera för att bara se vissa jobb.De tillgängliga filtren är Typ av jobbstatus, Typ av uppgift och Tidsintervall.För filtret Tidsintervall kan du välja mellan de senaste en till 24 timmarna i steg om fyra timmar.

## Avbryta jobb

Extraktuppdateringar, prenumerationer och flödeskörningar kan avbrytas.Du kan bara avbryta ett jobb i taget och det går inte att välja flera jobb åt gången för att avbryta.

När du avbryter ett jobb skickas ett e-postmeddelande med tidpunkten då jobbet avbröts, det påverkade innehållet och tiden som jobbet kördes innan det avbröts till mottagarna som du väljer i dialogrutan **Avbryt jobb**.Dessutom kan du lägga till dina anpassade anteckningar som ska inkluderas i e-postmeddelandet.

Om du inte väljer några mottagare kommer jobbet att avbrytas, men inget e-postmeddelande kommer att skickas.

Om du vill avbryta ett jobb väljer du de tre punkterna bredvid jobb-ID:t och använder sedan dialogrutan för att avbryta jobbet:

![Knappen Avbryt.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_cancel.png)

## Status

Jobb kan ha sju typer av status. När du hovrar över varje status visas mer relevant information.

- **Slutfört:** Det här jobbet visas som **Slutfört** och du kan se tidpunkten då jobbet slutfördes i verktygstipset som visas när du hovrar över statusen.
    
    ![En grön bock visas bredvid ordet Slutfört.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_completed.png)
    
    ![Ett meddelande indikerar att ett jobb slutfördes kl. 10.23 den 13 juni 2019.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_completed_tootip.png)
- **Pågående:** Det här jobbet visas som **Pågår**.En tid för hur länge jobbet har körts visas i verktygstipset när du hovrar över statusen.
    
    ![Ikonen för pågående jobb.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_inprogress.png)
    
    ![Ett verktygstips som visar körtiden för pågående jobb.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_inprogress_tooltip.png)
- **Pågår:** Det här jobbet **Pågår**, men är **Försenat**.Tableau håller reda på de genomsnittliga körtiderna för samma jobb och om den aktuella körtiden är längre än den genomsnittliga körtiden anses det vara försenat.Tider för hur mycket längre än genomsnittet jobbet har körts och dess genomsnittliga körtid anges i verktygstipset som visas när du hovrar över statusen.
    
    ![Ikonen för pågående jobb indikerar en längre körtid än tidigare körningar.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_late.png)
    
    ![Ett verktygstips som visar den pågående körtiden, som överstiger tidigare körtider.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_late_tooltip.png)
- **Väntar:** Det här jobbet **Väntar** för närvarande på att köras när det finns tillräckligt med kapacitet för bakgrundsprocessorn.En tid för hur länge jobbet har varit i kön visas i verktygstipset som visas när du hovrar över statusen.
    
    ![Ikonen för jobb i kö.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_queued.png)
    
    ![Ett verktygstips som visar pågående kötid.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_queued_tooltip.png)
- **Väntar:** Flödet kan inte köras eftersom antalet resursblock är mindre än antalet flöden du har schemalagt och platsen har nått sin gräns för samtidiga jobb.
    
    ![Ikonen för jobb i kö.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_queued.png)
    
    ![Ett meddelande om att ett köat jobb inte kan köras på grund av att platsen har nått sin gräns för samtidiga extraktuppdateringar.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_pending_flow.png)
- **Väntar:** Det här jobbet **Väntar** för närvarande, men är **Försenat**.Tableau håller reda på de genomsnittliga kötiderna för samma jobb och om den aktuella kötiden är längre än den genomsnittliga kötiden anses det vara försenat.Tider för hur mycket längre än genomsnittet jobbet har köat anges i verktygstipset som visas när du hovrar över statusen.
    
    ![Ikonen för jobb i kö indikerar en längre kötid än tidigare körningar.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_queued_late.png)
    
    ![Ett verktygstips som visar den pågående kötiden, som överstiger tidigare kötider.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_queued_late_toolip.png)
- **Avbrutet:** Det här jobbet har **avbrutits** av en platsadministratör.Tiden när jobbet avbröts och hur länge det kördes innan det avbröts anges i verktygstipset som visas när du hovrar över statusen.
    
    ![Ett gult utropstecken och ordet Avbrutet.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_canceled.png)
    
    ![Ett meddelande om att ett jobb avbröts kl. 21.55 den 11 juni 2019, efter att ha körts i 29,5 minuter.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_canceled_tooltip.png)
- **Misslyckades:** Det här jobbet visas som **misslyckat**.Tiden när jobbet misslyckades, hur länge det kördes innan det misslyckades och varför jobbet misslyckades anges i verktygstipset som visas när du hovrar över statusen.
    
    ![Ett rött utropstecken bredvid ordet Misslyckades.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_failed.png)
    
    ![Ett meddelande om att ett jobb misslyckades på grund av ogiltiga användaruppgifter kl. 04.23 den 11 juni 2019, efter att ha körts i 51,6 minuter.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_failed_tooltip.png)
- **Uppskjutet:** Det här jobbet visas som **misslyckat** med en pausikon.Om jobbet misslyckas 5 gånger i följd skjuts jobbet upp.Uppskjutna uppgifter är fortfarande tillgängliga, men bakgrundsprocessorn kommer inte att skapa jobb för de här uppgifterna förrän de återupptas av användaren.
    
    ![Ikonen för uppskjutna jobb.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_suspended.png)
    
    ![Ett verktygstips som förklarar att jobb inte kan köras för uppskjutna uppgifter.](/tableau/current/sv-se/online/sv-se/Img/backgrounder_job_suspended_details.png)

### Om Bridge-uppdateringsjobb

Även om Bridge-uppdateringsjobb kan generera samma status som andra jobbtyper skiljer sig Bridge-uppdateringsjobben på följande sätt:

- **Avbryta jobb:** Bridge-uppdateringsjobb kan inte avbrytas från sidan Jobb.Se istället till att Bridge-klienter är konfigurerade med lämplig tidsgräns för att förhindra missbruk av uppdateringar.Mer information finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#timeout).
- **Jobbstatus ”Skickat till Bridge”:** Uppdateringsjobbet har skickats till en Bridge-klient i poolen.
- **Jobbstatus ”Slutfört”**: Uppdateringen har slutförts.
- **Jobbstatus ”Misslyckades**”: Om en uppdatering misslyckas av någon anledning ändras statusen till ”Misslyckades”. Utgivaren (datakällans ägare) meddelas via både en kontoavisering och en e-postavisering.De här aviseringarna förser utgivaren med felsökningssteg för att hjälpa till att lösa problemet.
- **Prenumerations- och Bridge-uppdateringsjobb:** Prenumerationsjobb kan inte initieras av slutförda Bridge-uppdateringsjobb.Det här beror på att ett slutfört Bridge-uppdateringsjobb endast anger om uppdateringsjobbet har skickats till en Bridge-klient i poolen och inte om uppdateringsjobbet har slutförts framgångsrikt.

**Obs!**

- Uppdateringsjobb som ursprungligen kommer från (äldre) Bridge-scheman fångas inte upp på sidan Jobb.För att övervaka uppdateringsjobb för (äldre) Bridge-scheman kan du hänvisa till administratörsvyn Bridge-extrakt.Mer information finns i [Bridge-extrakt](https://help.tableau.com/current/online/sv-se/adminview_bridge_extract.htm).
- Mer information om felsökning av Bridge-fel som du ser på sidan Jobb finns i [Felsöka gruppering](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#errors).

### Övervakningslösningar för Data Connect och Tableau Bridge

Det finns flera övervakningslösningar tillgängliga i Tableau Cloud för att hjälpa dig hantera olika övervakningsscenarier för Data Connect och Tableau Bridge.Alla lösningar är tillgängliga för administratörer som standard.Admin Insights kan göras tillgängligt för andra personer om så önskas.

- Jobbsidan: Övervaka status i realtid för extraktjobb som har utförts under de senaste 24 timmarna i enlighet med beskrivningen ovan i det här ämnet.
- Administratörsvyer: Övervaka status och prestanda för extraktjobb i realtid.Inkluderar den senaste jobbhistoriken för långsiktig analys.Se [Hitta administrativa vyer](https://help.tableau.com/current/online/sv-se/adminview.htm).
- Admin Insights: Övervaka jobbstatus och prestanda med hjälp av Tableau Cloud-datakällor som är publicerade i din miljö.Dessa data uppdateras dagligen och visar historiska data för långsiktig analys.De kan även delas med icke-administratörer om så önskas.Mer information finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

Mer information om hur du använder de här verktygen och annan bästa praxis för implementering av Data Connect och Bridge finns i det nedladdningsbara faktabladet [Accessing Your Private Network Data with Tableau Cloud - Best Practices for Data Connect and Tableau Bridge](https://www.tableau.com/sv-se/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) (på engelska).