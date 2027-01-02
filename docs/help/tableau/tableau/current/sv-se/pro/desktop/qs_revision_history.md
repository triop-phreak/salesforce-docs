---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3aef59dc3a5b91942ff7ab496c4cfca4c5cb753e9f54b3fed09fa6e61459dca
title: Arbeta med innehållsrevisioner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/qs_revision_history.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/qs_revision_history.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 158cb5b9ed80f785b1ec5c672d0de3359d0efc7779d709001397b00fcd43640a
description: Work with content revisions to view and restore previous versions.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Arbeta med innehållsrevisioner

När du publicerar en arbetsbok eller datakälla sparas en version i granskningshistoriken för Tableau Server och Tableau Cloud.Du kan när som helst återgå till en tidigare version.

## Nödvändiga behörigheter för granskningshistorik

För att få åtkomst till granskningshistoriken måste du ha en platsroll som Skapare eller Upptäckare (kan publicera), plus följande behörigheter, beroende på innehållstyp: 

- Projekt: Visa och Spara
- Arbetsböcker i projektet: Visa, Spara och Ladda ner arbetsbok/Spara som
- Datakällor i projektet: Visa, Spara och Ladda ner datakälla

För virtuella anslutningar i projektet måste du ha platsrollen Creator och behörigheterna Visa och Skriv över.Mer information finns i ”Använda en virtuell anslutning” i hjälpen för [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_vconn_use.htm) eller [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_vconn_use.htm).(Virtuella anslutningar kräver Data Management.Läs mer i [Om Data Management](https://help.tableau.com/current/online/sv-se/dm_overview.htm).)

## Publicera ditt innehåll

I Tableau Desktop klickar du på Server > Publicera arbetsbok eller Server > Publicera datakälla.Gör ändringar i arbetsboken eller datakällan och publicera den sedan igen i samma projekt med samma namn.(Du måste bekräfta att du vill skriva över det befintliga innehållet.)

Du kan också spara revisioner av arbetsboken genom att redigera och spara en arbetsbok i det webbredigerande gränssnittet för Tableau Server och Tableau Cloud.

![En Tableau-serversökväg för att publicera en arbetsbok.](/tableau/current/sv-se/pro/desktop/sv-se/Img/revhistory_publish.png)

## Visa granskningshistorik

- Klicka på åtgärdsmenyn (**...**) för en arbetsbok eller datakälla och klicka sedan på Granskningshistorik.
    
    Följande bild visar en arbetsboks granskningshistorik.
    
    ![En tabell över granskningshistorik, inklusive versionsnummer, utgivare och publiceringsdatum.](/tableau/current/sv-se/pro/desktop/sv-se/Img/revhistory_action.png)

## Hantera revideringar

### Förhandsgranska en arbetsboksrevision

- På åtgärdsmenyn för en granskning (**..****.**) väljer du Förhandsgranska.
    
    ![Snabbmeny för en granskning med ett alternativ för att förhandsgranska.](/tableau/current/sv-se/pro/desktop/sv-se/Img/revhistory_preview.png)
    
    Om en förhandsgranskning är tillgänglig öppnas den i en ny flik i webbläsaren.För arbetsböcker som du inte kan förhandsgranska på servern, till exempel de med OAuth-dataanslutningar, kan du ladda ner revisionen och öppna den i Tableau Desktop.

### Ladda ner en revision av arbetsbok eller datakälla

1. På åtgärdsmenyn för en granskning (**..****.**) väljer du Ladda ner.
    
    ![Snabbmeny för en granskning med ett alternativ för att ladda ner.](/tableau/current/sv-se/pro/desktop/sv-se/Img/revhistory_download.png)
2. Öppna den nedladdade filen i Tableau Desktop.

### Lägga till anteckningar i en granskning av en arbetsbok eller datakälla

Hjälp andra att förstå de ändringar som gjorts i en arbetsbok eller datakälla genom att lägga till anteckningar i en granskning.Alla användare som har tillgång till granskningshistoriken kan lägga till anteckningar i granskningen.Du behöver inte vara ägare till arbetsboken eller datakällan för att lägga till anteckningar.

1. På åtgärdsmenyn för en granskning (**.****.****.**) väljer du Uppdatera anteckningar.
    
    ![Snabbmeny för en granskning med ett alternativ för att uppdatera anteckningar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/revhistory_notes.png)
2. Skriv önskade anteckningar om granskningen.
3. Välj Uppdatera.

### Återställ en revision av en arbetsbok

- I granskningshistoriken väljer du en granskning och klickar sedan på Återställ.
    
    ![Ett alternativ för att återställa en tidigare revision av arbetsboken.](/tableau/current/sv-se/pro/desktop/sv-se/Img/revihistory_restore.png)
    
    Den återställda versionen blir den aktuella versionen.
    
    **Obs!** Om en revision inte kan återställas direkt på servern, ladda ner revisionen, öppna den i Tableau Desktop och publicera den igen.

### Återställa arbetsböcker som kräver databasuppgifter

Om en arbetsbok använder en direktuppkopplad dataanslutning som frågar efter ett användarnamn och lösenord, har du möjlighet att bädda in inloggningsuppgifter för anslutningen.Om arbetsboken använder en datakälla med flera anslutningar kan du behöva ange inloggningsuppgifter för var och en av dem.

Om en arbetsbok använder dataexktrakt med schemalagda uppdateringar och inbäddade inloggningsuppgifter måste du redigera dataanslutningen för att tillhandahålla inloggningsuppgifterna.

### Återställ en revision av datakälla

Av olika anledningar är exempelvis extrakt ofta på uppdateringsscheman, en tidigare revision av en datakälla kommer inte att innehålla extraktet som det publicerades vid den tidpunkten.För att återställa extraktet kan du ladda ner den tidigare versionen av datakällan (i .tdsx-format), öppna den i Tableau Desktop och publicera extraktet på nytt.

För mer information, se [Ändringar och raderingar av data](#data-changes) under [Potentiella problem med granskningshistorik](#more-notes).

1. Logga in på Tableau Server eller Tableau Clouds webbredigeringsmiljö, navigera till datakällan och öppna dess granskningshistorik.
2. På åtgärdsmenyn för en granskning (**...**), klicka på Ladda ner.
    
    ![Skärmbild av nedladdningsmenyn](/tableau/current/sv-se/pro/desktop/sv-se/Img/revhistory_download.png)
3. Öppna den nedladdade filen i Tableau Desktop och publicera den sedan igen med samma namn, till samma plats på din Tableau Server eller Tableau Cloud -plats (som bekräftar att du vill skriva över den befintliga versionen).
    
    Den uppladdade versionen blir den senaste versionen.

### Ta bort en arbetsbok eller en datakälla från historik

1. På åtgärdsmenyn för en granskning (**...**), klicka på Ta bort.
    
    Listan med granskningshistorik uppdateras för att indikera att en granskning har tagits bort.
    
    ![En granskningshistoriktabell för en arbetsbok med namnet Prognos.](/tableau/current/sv-se/pro/desktop/sv-se/Img/revhistory_deleted.png)

## Potentiella problem med granskningshistorik

### Skriva över innehåll med samma namn

Om en annan författare publicerar över en arbetsbok eller datakälla med samma namn, blir den senaste författaren ägare till innehållet och kan se hela dess granskningshistorik.

### Ändringar och raderingar av data

- Arbetsböcker och datakällor laddas ner med den senaste konfigurationen av deras utdrag eller dataanslutning.Om datamodellen eller dataanslutningen har ändrats mellan granskningar kan du behöva uppdatera den nedladdade arbetsboken eller datakällan.
- Granskningar av arbetsböcker och datakällor som använder .xls eller .csv-filer sparas med ett extrakt av dessa data.
- Granskningar sparas för filer av typen .hyper med en direktanslutning.Granskningar sparas inte för extrakt.
- Om en arbetsbok eller datakälla raderas från en plats raderas också alla granskningar.

### Aktivera och inaktivera granskningshistorik

På Tableau Server kan serveradministratörer inaktivera granskningshistorik för specifika platser.

Om granskningshistoriken slås på och sedan stängs av behålls sparade versioner och nya versioner skriver över den senaste versionen.Om granskningshistoriken sedan slås på igen startar versionsnumreringen från den senast sparade versionen.

Om du är en Tableau Server-administratör, se [Aktivera användare för att spara revisionshistorik](https://help.tableau.com/current/server/sv-se/revision_history_maintain.htm "Öppnar länkad artikel på en ny webbläsarflik") för mer information om inställningar för granskningshistorik.