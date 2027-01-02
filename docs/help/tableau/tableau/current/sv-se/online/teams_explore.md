---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fecf9a479e5a07400b8d23a0d5422ef06ec18e67668de1a3a6142f3611f42d0
title: Visa Tableau-innehåll i Microsoft 365
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/sv-se/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1acb978e6e2b0ddd924a5c7cb48a088e7accb7c8c7aabaaf9155cecb1b5b9b04
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Visa Tableau-innehåll i Microsoft 365

Tableau-appen för Microsoft 365 är tillgänglig i Teams, Word och PowerPoint.Med Teams-appen kan du jobba med vyer (visualiseringar) och mätvärden, samt dela dem i meddelanden, kanaler och möten.Med tilläggen för Word och PowerPoint kan du lägga till ögonblicksbilder av vyer och mätvärden i dina dokument och bilder och uppdatera ögonblicksbilderna så att de hålls aktuella.Med Excel-tillägget kan du exportera data från Tableau-vyer och publicerade datakällor till ett arbetsblad, uppdatera det på begäran och publicera Excel-data tillbaka till Tableau Cloud.

För att Tableau-appen ska bli tillgänglig i Microsoft 365 måste administratören först distribuera den och ansluta den till din Tableau-plats.Information om hur du installerar och konfigurerar Tableau-appen som administratör finns i [Konfigurera Tableau-appen för Microsoft 365](https://help.tableau.com/current/online/sv-se/teams_set_up.htm).

Obs! Om du har ställt in språket i Tableau eller Microsoft 365 till ett annat språk som stöds av Tableau än engelska (USA), kan det visas text på engelska som inte är lokaliserad.

## Använda Teams-appen

Om administratören inte har förinstallerat appen åt dig, men har distribuerat den åt organisationen, så kan du installera appen själv.Information om hur du gör finns i [Lägga till en app i Microsoft Teams](https://support.microsoft.com/sv-se/office/l%C3%A4gga-till-en-app-i-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) i Microsoft Teams-dokumentationen.

Teams-appen har tre flikar: Tableau, Pulse och Konfiguration.På fliken Tableau visas de vyer som du har lagt till som favoriter.På fliken Pulse visas de mätvärden som du följer samt sammanfattade insikter om dessa mätvärden.Observera att fliken Pulse endast visas för Tableau Cloud-platser.På fliken Konfiguration kan du ange den plats som Microsoft Teams ska anropa när du söker efter innehåll, samt, förutsatt att du är Tableau-administratör, lägga till och ta bort platskonfigurationer.

Om du inte har några favoritvyer eller mätvärden som du följer kommer det inte visas något innehåll i appen.Logga in direkt på din Tableau-plats för att lägga till vyer som favoriter och följa mätvärden.Mer information finns i avsnitten [Markera favoriter](https://help.tableau.com/current/pro/desktop/sv-se/favorites.htm) och [Följa mätvärden](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#follow-metrics).Trots att även andra typer av innehåll kan läggas till som favoriter kommer inget annat favoritinnehåll än vyer visas i Tableau-appen.Om du vill se alla vyer i en arbetsbok kan du lägga till alla enskilda vyer som favoriter.

### Utforska innehåll i Teams

Du kan öppna den fullständiga interaktiva versionen av en vy eller ett mätvärde genom att klicka på motsvarande kort på flikarna Tableau och Pulse.I den interaktiva versionen av vyn eller mätvärdet visas mer information om data, och du kan filtrera data efter olika dimensioner eller tidsintervall.

#### Söka efter innehåll

Om du namnet på en vy eller ett mätvärde så kan du också använda sökfältet längst upp i dialogrutan för att hitta innehållet du vill ha.Du kan också ange URL:en till en vy i sökfältet om du vill få åtkomst till specifikt innehåll eller anpassade vyer.

1. Klicka på sökikonen som visas på någon av flikarna Tableau och Pulse.
    
    ![Sökikonen i Tableau-appen](/tableau/current/sv-se/online/sv-se/Img/teams_app_search.png)
2. Ange namnet på vyn eller mätvärdet.
3. Visa den interaktiva versionen av en vy eller ett mätvärde genom att klicka på knappen Öppna bredvid vyns eller mätvärdets namn.

#### Följa mätvärden

Varje mätvärde representerar en unik uppsättning filter.När du filtrerar ett befintligt mätvärde skapar du därmed ett nytt mätvärde om det inte redan finns ett mätvärde med just den kombinationen av filter.Du kan följa det nya mätvärdet om du vill att det ska visas på fliken Pulse och i insiktssammanfattningen.

1. Klicka på ikonen Följ (prenumerera på det här mätvärdet) för ett mätvärde.
    
    ![Ikon för att följa ett mätvärde](/tableau/current/sv-se/online/sv-se/Img/teams_app_follow.png)
    
    Du kan sluta följa mätvärdet genom att klicka på ikonen igen.

#### Dela innehåll

1. Klicka på delningsikonen för en vy eller ett mätvärde.
    
    ![Delningsikonen](/tableau/current/sv-se/online/sv-se/Img/teams_app_share.png)
2. Välj den person, gruppchatt eller kanal som du vill dela innehållet med.
3. Klicka på Dela.

#### Växla mellan platser

1. Välj platsnamnet från menyn som visas på någon av flikarna Tableau och Pulse.Om flera platser är anslutna till Tableau-appen visas en lista över platser.
    
    ![Meny för att växla plats](/tableau/current/sv-se/online/sv-se/Img/teams_app_switch_site.png)
2. Välj den plats som du vill växla till.

### Lägga till Tableau-innehåll i kanaler och möten

#### Fästa innehåll på en kanalflik

1. Klicka på +\-ikonen för att lägga till en flik i den kanal som du vill fästa Tableau-innehåll i.
    
    ![Ikon för att lägga till en kanalflik](/tableau/current/sv-se/online/sv-se/Img/teams_app_channel_tab.png)
2. Välj Tableau-appen i listan över appar.
3. Välj innehållet som du vill fästa.Om du vill fästa en anpassad vy klickar du på sökknappen och anger URL:en för vyn.Du kan fästa en vy och upp till fem mätvärden per flik.Om du vill fästa mer Tableau-innehåll än så får du lägga till fler flikar.
    
    ![Vyer och mätvärden i Tableau som kan fästas](/tableau/current/sv-se/online/sv-se/Img/teams_app_pin_content.png)
4. Välj Spara.
5. Du kan också ändra flikens namn genom att välja Byt namn i listrutemenyn för fliken.
    
    ![Alternativet Byt namn för Tableau-fliken](/tableau/current/sv-se/online/sv-se/Img/teams_app_rename_tab.png)

#### Lägga till Tableau-innehåll i ett möte

Du måste skapa mötet först, och sedan lägga till Tableau-innehållet.Det går inte att lägga till appar från tredje part när mötet skapas.

1. Visa mötet som du vill lägga till Tableau-innehåll i Kalender-appen, och välj sedan Redigera.
2. Välj Fler alternativ.
3. Välj Appar i verktygsfältet.
4. Välj Tableau-appen i listan över appar.
5. Välj innehållet som du vill fästa.
6. Välj Spara.
7. Spara ändringarna du gjort i mötet.
8. När du har startat mötet väljer du fliken Tableau.Då visas Tableau-innehållet i en sidopanel, som bara är synlig för dig.
9. I sidopanelen klickar du på knappen Dela till scen.Då blir innehållet synligt för de andra i mötet.Tänk på att innehållet som du delar visas för andra precis som du ser det, som när du delar din skärm.Om säkerhet på radnivå används för dina data så ser alla i mötet din datavy.

### Dela Tableau-innehåll i meddelanden

Om du har tillgång till URL:en till en vy eller ett mätvärde kan du snabbt dela det innehållet genom att klistra in URL:en i ett meddelande.Meddelandetillägget i Tableau förvandlar länken till ett kort som visar innehållets rubrik och en miniatyrbild, med en knapp som kan användas för att öppna hela vyn eller mätvärdet.Om du inte känner till URL:en till innehållet som du vill dela kan du söka efter innehåll att dela.

1. Visa ett meddelande och välj ikonen + (Åtgärder och appar).
2. Välj Tableau-appen.
3. Sök efter den vy eller det mätvärde som du vill dela i din Tableau-plats.
4. Välj vyn eller mätvärdet.Det tar en stund att generera kortet för innehållet.
    
    ![Mätvärdeskort i ett Teams-meddelande](/tableau/current/sv-se/online/sv-se/Img/teams_app_metric.png)
5. Skicka meddelandet.

### Ta emot Tableau Pulse-sammanfattningar och aviseringar

Om du följer mätvärden i Tableau Pulse får du sammanfattningar om de mätvärdena tillsammans med eventuella aviseringar för dem.De här sammanfattningarna och aviseringarna skickas i chattmeddelanden från Tableau-appen, och de visas även på fliken Aktivitet i Tableau-appen.

Du konfigurerar Tableau Pulse-sammanfattningar på Tableau Cloud-platsen, inte i Teams-appen.Konfigurationen från Tableau-platsen överförs till alla kanaler där du tar emot sammanfattningar.

- Information om hur du sorterar mätvärdena i en sammanfattning finns i [Anpassa startsida och sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#Grouping).
- Om du vill justera hur ofta du får sammanfattningar, bara visa favoritmätvärden i en sammanfattning eller stänga av sammanfattningen läser du [Hantera Tableau Pulse-sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#manage-digest).
- Information om hur du inaktiverar aviseringar för specifika mätvärden finns i [Inaktivera aviseringar för ett mätvärde](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm#turn-off).

Sammanfattningen innehåller upp till 10 mätvärden som du följer.Om du följer fler än 10 mätvärden går du till fliken Pulse i Tableau-appen för att visa alla mätvärden.

## Använda tilläggen för Word och PowerPoint

Tableau-tillägget visas på fliken Start i Microsoft Word och PowerPoint.Mer information om hur du kommer åt ett tillägg finns i [Börja använda Office-tillägget](https://support.microsoft.com/sv-se/office/b%C3%B6rja-anv%C3%A4nda-office-till%C3%A4gget-82e665c4-6700-4b56-a3f3-ef5441996862) i Microsoft-dokumentationen.Observera att Tableau-appen inte blir tillgänglig i Microsoft 365 förrän administratören distribuerar den och ansluter den till din Tableau-plats.

### Lägga till visualiseringar eller mätvärden i dokument och bilder

Med Tableau-tillägget kan du lägga till ögonblicksbilder av visualiseringar eller mätvärden i dina dokument och bilder.Observera att Tableau Pulse-mätvärden endast är tillgängliga för Tableau Cloud.

Bilderna visar vid vilken tidpunkt de lades till och vilken användare som lade till dem, och länkar till innehållet i Tableau Cloud eller Tableau Server.Bilden visas likadant för alla användare, vilket innebär att om säkerhet på radnivå används för data så visas den datavy som gäller för användaren som lade till bilden.Om andra användare öppnar bildlänken i Tableau Cloud eller Tableau Server, så visas den interaktiva vyn eller det interaktiva mätvärdet som gäller för deras inloggningsuppgifter.

1. Välj Tableau-tillägget på fliken Start.
2. Välj Infoga visualiseringsbild eller Infoga Pulse-bild.
    
    ![Alternativ för infogade visualiseringar eller mätvärden för Microsoft 365-tillägget](/tableau/current/sv-se/online/sv-se/Img/microsoft_365_add_in.png)
3. Sök efter namnet på den vyn eller det mätvärde som du vill lägga till eller välj bland dina favoritvyer eller de mätvärden som du följer.
4. I förhandsgranskningen av vyn eller mätvärdet väljer du Infoga bild.

Om du har Tableau-platsens URL för det innehåll som du vill lägga till kan du istället välja Infoga innehåll från URL.

#### Använda en anpassad vy för att visa filtrerade data

Om du vill lägga till en filtrerad vy över data kan du infoga en anpassad vy.

1. Öppna vyn i Tableau Server eller Tableau Cloud.
2. Filtrera vyn för att visa de data som du vill ta med i ögonblicksbilden och skapa sedan en anpassad vy.Mer information finns i [Använda anpassade vyer](https://help.tableau.com/current/server/sv-se/customview.htm).
3. Öppna Tableau-tillägget i Word eller PowerPoint.
4. Välj Infoga innehåll från URL och klistra sedan in den anpassade vyns URL.

### Uppdatera visualiseringar och mätvärden

Bilden är en ögonblicksbild som tas när du lägger till den.Om bilden inte längre speglar aktuella data kan du uppdatera den.

1. Välj Tableau-tillägget på fliken Start.
2. Välj Uppdatera data.Tableau-tillägget identifierar alla Tableau-bilder i dokumentet eller bilderna.
3. Välj det innehåll som du vill uppdatera och välj sedan Uppdatera valda.

## Använda Excel-tillägget

Med Tableau-tillägget för Microsoft Excel kan du flytta data mellan Tableau och dina arbetsböcker.Du kan hämta data från Tableau-vyer och publicerade datakällor till ett arbetsblad, uppdatera det på begäran och publicera Excel-data tillbaka till Tableau Cloud.

Tillägget visas på fliken Start i Microsoft Excel, och öppnas i ett åtgärdsfönster precis som tilläggen för Word och PowerPoint.

Obs! Import av data till Excel och publicering av Excel-data stöds i Tableau Cloud.Publicering till Tableau Cloud från Excel stöds inte i Tableau Server.

Kom igång genom att välja Tableau-tillägget på fliken Start, välja din Tableau-plats och sedan välja om du vill importera data från Tableau eller exportera Excel-data till Tableau Cloud.

### Importera data från Tableau

1. Öppna Excel och välj Tableau-tillägget på fliken Start för att öppna åtgärdsrutan.
2. Välj din Tableau-plats.
3. Välj en typ av datakälla.

Det finns två importvägar:

**Import av publicerade datakällor** erbjuder en komplett frågebyggtare med fältval och aggregeringskontroller

**Import av Tableau-vyer och URL:er** hämtar in data som de är utan ytterligare filtrering.

#### Från ett arbetsblad eller en vy

1. Sök efter namn eller klistra in en URL.
2. Förhandsgranska data.
3. Välj de rader som du vill importera.

Importen omfattas av standardbegränsningarna för kalkylblad i Excel.Data utöver den gällande begränsningen trunkeras.Mer information om begränsningar för kalkylblad i Excel finns i [Specifikationer och begränsningar i Excel.](https://support.microsoft.com/sv-se/excel/excel-specifications-and-limits)

Radalternativen inkluderar följande:

- Automatisk anpassning till kapacitet – fyller på upp till standardbegränsningarna för kalkylblad i Excel.
- De första N raderna
- De sista N raderna

**Obs**! Instrumentpaneler tillhandahåller endast sitt första blad för import.Om du vill importera ett specifikt arbetsblad får du navigera direkt till det arbetsbladet i stället.

#### Från en URL

1. Klistra in URL:en och välj Sök.
2. Förhandsgranska data och välj sedan Importera data från Tableau.
3. Bekräfta genom att välja OK.

#### Från en publicerad datakälla

1. Bekräfta att källan är taggad med `Excel`.Endast taggade källor visas.
2. Välj källan och välj Skapa en ny fråga.
3. Välj fält med fältväljaren (Välj alla eller Välj ingen).
4. Du kan också välja Dela upp data om du vill ha detaljer på radnivå.Det här kan ta lång tid eller orsaka tidsgränsfel, och när en aggregering har använts blir alternativet att dela upp data otillgängligt.
5. Justera fälttyper och aggregering efter behov.
6. Välj Konfigurera import.
7. Förhandsgranska och välj sedan Importera data från Tableau.

Stora fältuppsättningar kan utlösa en trunkeringsvarning.Om det händer kan du skapa en mindre publicerad datakälla som endast innehåller de fält du behöver.

#### Hantera stora importer

Eftersom standardbegränsningarna för Excel gäller allmänt bör du se till att hålla dig inom begränsningarna genom att filtrera dina fält i Tableau, trimma bort fält eller använda aggregering istället för detaljer på radnivå.

Mätvärden får standardaggregeringar utifrån de val som gjorts i fältväljaren, om du inte väljer att dela upp data först.

Stora datauppsättningar uppdateras inkrementellt, ett segment i taget, inte i en enda stor begäran, fär att förhindra tidsgränsfel. Förloppet visas i åtgärdsrutan.Om en fråga tar längre tid än 30 sekunder att köra visas ett meddelande och processen fortsätter i bakgrunden.

### Uppdatera data

- Välj Uppdatera data på menyn för tillägget.
- Välj de objekt som ska uppdateras.
- Välj en destination för uppdaterade data.Du kan välja att Uppdatera på ett nytt blad eller att Uppdatera på aktuellt blad, vilket innebär att dina data skrivs över.
- Välj Uppdatera data.

Resultatet av varje uppdatering (användare, tidsstämpel och status) visas i tilläggets åtgärdsfönster.

### Exportera Excel-data till Tableau Cloud

Export av Excel-data till Tableau Cloud sker via API:et Utforska i Tableau, och går till så att en webbredigeringssession med data från ditt arbetsblad läses in i förväg.

1. Öppna tillägget i Excel.
2. Välj din Tableau Cloud-plats.
3. Välj Exportera data
4. Välj de blad som ska exporteras och välj sedan Exportera till Tableau Cloud.
5. För att slutföra exportprocessen granskar du data i Tableau Cloud genom att välja Visa data i Tableau Cloud.
6. Välj Publicera i Tableau Cloud för att spara din nya arbetsbok.

**Obs!** Pivottabeller, sammanslagna celler och bilder från Excel är inte kompatibla med Tableau Cloud.Inkompatibelt innehåll visas nedtonat, och exporten blockeras tills du tar bort det.

#### Att tänka på vid delning

Om du delar en arbetsbok som innehåller inbäddat Tableau-innehåll så överförs inte Tableau-behörigheterna.Alla användare som vill uppdatera Tableau-bilder eller importera data på nytt måste ha rätt behörighet för den relevanta datakällan eller vyn.De underliggande behörigheterna för Tableau-data gäller alltid, oavsett om arbetsboken har delats.