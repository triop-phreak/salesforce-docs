---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f536254ead7d7eb79d8fd549d47f41fd5e5d34f48a4b1051b805b16056b2bc37
title: Hantera bakgrundsjobb i Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2de4cf60cc56afb98431c8dee9e27d47af895acf57bf12065d420c880b9b9c6d
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera bakgrundsjobb i Tableau Server

I Tableau Server kan användare schemalägga extraktuppdateringar, prenumerationer eller flöden så att de körs regelbundet.Dessa schemalagda objekt kallas för **Uppgifter**.Bakgrundsprocessorn initierar unika instanser av de här uppgifterna för att köra dem då de är schemalagda.De unika instanser av uppgifter som initieras som ett resultat av detta kallas för **Jobb**.Jobb skapas också för körningar som initieras manuellt, med **Kör nu** i webbgränssnittet eller programmatiskt med REST API- eller tabcmd-kommandon.

Till exempel skapas en extraktuppdatering som körs dagligen klockan 09:00.Detta är en extraktuppdateringsuppgift, och klockan 09:00 varje dag skapas ett jobb som körs av bakgrundsprocessorn.Förutom användargenererade jobb utför bakgrundsprocessorn även ett antal systemjobb åt användaren för att stödja allmänna Tableau-arbetsflöden, såsom generering av miniatyrbilder.

När de här jobben körs kan det hända att bakgrundsprocessorn använder mycket resurser vid olika tidpunkter under dagen.Med hjälp av funktionen Jobbhantering kan server- och platsadministratörer få mer information om de här jobben som utförs på deras server eller plats och vidta åtgärder för jobben för att hantera användningen av serverresurser på ett bättre sätt.Systemjobb kan endast visas av serveradministratörer och filtreras bort som standard.

Du kan också hantera dina resurser med inställningarna **Kör nu** på sidan för **allmänna inställningar** genom att antingen tillåta eller blockera användare från att köra jobb manuellt.Detta alternativ väljs som standard för att låta användare köra jobb manuellt.Förhindra att användare kör jobb manuellt genom att avmarkera kryssrutan.Mer information om att hantera bakgrundsprocessorresurser finns i [Tableau Server Backgrounder-processen](https://help.tableau.com/current/server-linux/sv-se/server_process_backgrounder.htm).

Sidan Jobb som innehåller information om jobb kan nås genom att navigera till menyn **Befintliga uppgifter** i den vänstra navigeringsmenyn.

**Obs!** Information om jobb kan endast visas av server- och platsadministratörer.

## Översikt

Det här ämnet beskriver hur du granskar och förstår informationen som visas på jobbsidan.

Längst upp på sidan finns statistik på hög nivå över antalet **Misslyckade**, **Slutförda** och **Avbrutna** jobb under de senaste 24 timmarna.För serveradministratörer inkluderar detta även systemjobb.De här värdena ändras inte om du använder filter.

![En kryssruta för att visa systemjobb i jobbfiltreringsalternativen.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_management.png)

För varje jobb som genereras finns ett jobb-ID, statusen för jobbet, prioriteten, typen av uppgift som jobbet genererades från, innehållet som är associerat med jobbet, aktuell körtid (om jobbet pågår), aktuell kötid (om det är köat) samt genomsnittlig körtid och genomsnittlig kötid.

Välj ett namn i kolumnen **Innehåll** för att gå till sidan för det innehållet.Om innehållet har tagits bort visar kolumnen **Innehåll** varken något namn eller någon länk.Jobb som inte är kopplade till innehåll, till exempel systemjobb, visas med ett bindestreck (-).

Tableau registrerar historiska kör- och kötider för att beräkna den genomsnittliga körtiden och genomsnittliga kötider.Både genomsnittliga körtider och genomsnittliga kötider beräknas som viktade medelvärden med hjälp av följande formel: ((aktuell körtid eller kötid i genomsnitt x 4) + senaste körtid eller kötid)/ 5.

Om du vill ha mer information om ett jobb och dess uppgift väljer du jobb-ID:t för att öppna sidan Information om uppgift.Du kan också använda jobb-ID:t för att hitta jobbet i administratörsvyer eller för att köra frågor mot [arbetsgruppsdatabasen](https://tableau.github.io/tableau-data-dictionary/2019.4/data_dictionary.htm).

> [!IMPORTANT]
> 
> **Viktigt:** Jobb som fanns max 24 timmar före en uppgradering till Tableau Server 2019.4 kommer inte att ha data för **Genomsnittlig kötid**, **Genomsnittlig kötid**, **Senaste framgångsrika körtid** och **Jobbskapare** på sidan **Jobb**.

### Information om uppgift

Från och med version 2026.3.0 visar sidan **Information om uppgift** information om ett jobbs uppgift och körhistorik från de senaste 30 dagarna.Använd den för att kontrollera att en uppgift körs som väntat.Om något går fel kan du ta reda på varför ett jobb misslyckades och vem som äger innehållet eller hitta mönster som upprepade fel eller längre kötider.

Du kan öppna sidan **Information om uppgift** från sidan Jobb på två sätt:

- Välj ett jobb-ID.
- Välj de tre punkterna bredvid jobb-ID:t och välj sedan **Visa information**.

**Obs!** Om det innehåll som är kopplat till ett jobb har tagits bort öppnas en dialogruta i stället för sidan Information om uppgift när du väljer jobb-ID:t.

![Sidan Information om uppgift som visar uppgiftsinställningar och en tabell med jobbets körhistorik.](/tableau/current/sv-se/server-linux/sv-se/Img/task_details.png)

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
- **Schemalagt**: Datum och tid då jobbet har schemalagts för att köras.
- **Startat**: Datum och tid då jobbet började köras.
- **Slutfördes**: Datum och tid då jobbet slutfördes.
- **Kötid**: Den tid jobbet väntade i kön innan det startades.
- **Körtid**: Hur lång tid det tog att köra jobbet.

### Typer av uppgifter

Det finns flera typer av uppgifter:

- Extrakt: Här ingår att skapa extrakt, inkrementella extraktuppdateringar samt fullständiga extraktuppdateringar.Extrakt kan köras enligt ett schema eller manuellt med **Kör nu**.Mer information om extraktuppdateringar finns i [Snabbstart: uppdatera extrakt i ett schema](https://help.tableau.com/current/server-linux/sv-se/qs_refresh_extracts.htm).
- Prenumerationer: Inkluderar prenumerationer på arbetsböcker och vyer.Prenumerationer kan köras enligt ett schema eller när data uppdateras.Mer information finns i [Skapa en plats för prenumerationer](https://help.tableau.com/current/server-linux/sv-se/subscribe.htm).
- Flöde: Inkluderar schemalagda flöden och manuella flödeskörningar.Du kan läsa mer om maximal körtid för flöden i [Körtidskapacitet för jobb](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm) och om kapacitetsbegränsningar vid körning av samtidiga flödesjobb i [Kapacitet för samtidiga jobb](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm).Om du schemalägger fler flöden än antalet resursblock kan detta resultera i ett fel.Se kunskapsbasartikeln [Flödesjobb väntar](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=sv-se) för mer information.
- Kryptering: Inkluderar följande:
    
    - Kryptering och dekryptering av extrakt
    - Kryptering och dekryptering av flöden
    - Ändra sessionsnyckel för extrakt och flöden
- System: Inkluderar alla systemjobb som bakgrundsprocessorn hanterar bakom kulisserna för att stödja Tableau Server.

### Filter

Du kan filtrera för att bara se vissa jobb.De tillgängliga filtren är Typ av jobbstatus, Typ av uppgift och Tidsintervall.För filtret Tidsintervall kan du välja mellan de senaste en till 24 timmarna i steg om fyra timmar.Alternativet att filtrera Systemjobb är tillgängligt om du är serveradministratör.

## Avbryta jobb

Extraktuppdateringar, prenumerationer och flödeskörningar kan avbrytas.Du kan bara avbryta ett jobb i taget och det går inte att välja flera jobb åt gången för att avbryta.

När du avbryter ett jobb skickas ett e-postmeddelande med tidpunkten då jobbet avbröts, det påverkade innehållet och tiden som jobbet kördes innan det avbröts till mottagarna som du väljer i dialogrutan **Avbryt jobb**.Dessutom kan du lägga till dina anpassade anteckningar som ska inkluderas i e-postmeddelandet.

Om du inte väljer några mottagare kommer jobbet att avbrytas, men inget e-postmeddelande kommer att skickas.

Om du vill avbryta ett jobb väljer du de tre punkterna bredvid jobb-ID:t och använder sedan dialogrutan för att avbryta jobbet:

![Knappen Avbryt.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_cancel.png)

![Dialogrutan Avbryt jobb, med en markerad kryssruta för att skicka e-postmeddelanden om avbrutna jobb till platsadministratörer.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_cancel_dialog.png)

## Status

Jobb kan ha sju typer av status. När du hovrar över varje status visas mer relevant information.

- **Slutfört:** Det här jobbet visas som **Slutfört** och du kan se tidpunkten då jobbet slutfördes i verktygstipset som visas när du hovrar över statusen.
    
    ![En grön bock visas bredvid ordet Slutfört.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_completed.png)
    
    ![Ett meddelande indikerar att ett jobb slutfördes kl. 10.23 den 13 juni 2019.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_completed_tootip.png)
- **Pågående:** Det här jobbet visas som **Pågår**.En tid för hur länge jobbet har körts visas i verktygstipset när du hovrar över statusen.
    
    ![Ikonen för pågående jobb.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_inprogress.png)
    
    ![Ett verktygstips som visar körtiden för pågående jobb.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_inprogress_tooltip.png)
- **Pågår:** Det här jobbet **Pågår**, men är **Försenat**.Tableau håller reda på de genomsnittliga körtiderna för samma jobb och om den aktuella körtiden är längre än den genomsnittliga körtiden anses det vara försenat.Tider för hur mycket längre än genomsnittet jobbet har körts och dess genomsnittliga körtid anges i verktygstipset som visas när du hovrar över statusen.
    
    ![Ikonen för pågående jobb indikerar en längre körtid än tidigare körningar.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_late.png)
    
    ![Ett verktygstips som visar den pågående körtiden, som överstiger tidigare körtider.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_late_tooltip.png)
- **Väntar:** Det här jobbet **Väntar** för närvarande på att köras när det finns tillräckligt med kapacitet för bakgrundsprocessorn.En tid för hur länge jobbet har varit i kön visas i verktygstipset som visas när du hovrar över statusen.
    
    ![Ikonen för jobb i kö.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_queued.png)
    
    ![Ett verktygstips som visar pågående kötid.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_queued_tooltip.png)
- **Väntar:** Flödet kan inte köras eftersom antalet resursblock är mindre än antalet flöden du har schemalagt och platsen har nått sin gräns för samtidiga jobb.
    
    ![Ikonen för jobb i kö.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_queued.png)
    
    ![Ett meddelande om att ett köat jobb inte kan köras på grund av att platsen har nått sin gräns för samtidiga extraktuppdateringar.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_pending_flow.png)
- **Väntar:** Det här jobbet **Väntar** för närvarande, men är **Försenat**.Tableau håller reda på de genomsnittliga kötiderna för samma jobb och om den aktuella kötiden är längre än den genomsnittliga kötiden anses det vara försenat.Tider för hur mycket längre än genomsnittet jobbet har köat anges i verktygstipset som visas när du hovrar över statusen.
    
    ![Ikonen för jobb i kö indikerar en längre kötid än tidigare körningar.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_queued_late.png)
    
    ![Ett verktygstips som visar den pågående kötiden, som överstiger tidigare kötider.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_queued_late_toolip.png)
- **Avbrutet:** Det här jobbet har **avbrutits** av en server- eller platsadministratör.Tiden när jobbet avbröts och hur länge det kördes innan det avbröts anges i verktygstipset som visas när du hovrar över statusen.
    
    ![Ett gult utropstecken och ordet Avbrutet.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_canceled.png)
    
    ![Ett meddelande om att ett jobb avbröts kl. 21.55 den 11 juni 2019, efter att ha körts i 29,5 minuter.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_canceled_tooltip.png)
- **Misslyckades:** Det här jobbet visas som **misslyckat**.Tiden när jobbet misslyckades, hur länge det kördes innan det misslyckades och varför jobbet misslyckades anges i verktygstipset som visas när du hovrar över statusen.
    
    ![Ett rött utropstecken bredvid ordet Misslyckades.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_failed.png)
    
    ![Ett meddelande om att ett jobb misslyckades på grund av ogiltiga användaruppgifter kl. 04.23 den 11 juni 2019, efter att ha körts i 51,6 minuter.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_failed_tooltip.png)
- **Uppskjutet:** Det här jobbet visas som **misslyckat** med en pausikon.Om jobbet misslyckas 5 gånger i följd skjuts jobbet upp.Uppskjutna uppgifter är fortfarande tillgängliga, men bakgrundsprocessorn kommer inte att skapa jobb för de här uppgifterna förrän de återupptas av användaren.
    
    ![Ikonen för uppskjutna jobb.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_suspended.png)
    
    ![Ett verktygstips som förklarar att jobb inte kan köras för uppskjutna uppgifter.](/tableau/current/sv-se/server-linux/sv-se/Img/backgrounder_job_suspended_details.png)