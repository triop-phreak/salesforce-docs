---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b7765ceb44dbd00e9e8a96e968d7a0fcebb6743baab9ee3b82a6ba363d17c95
title: Schemalägga flödesuppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1b6de6419e32acc2fd00ffbe78d2dce4badf96bacd2cc2e7d1473efd1be91ec
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Schemalägga flödesuppgifter

**Obs!** Flöden kan schemaläggas till att köras på Tableau Cloud eller Tableau Server med Tableau Prep Conductor. Prep Conductor licensieras via Data Management eller per driftsättning. När Data Management har köpts och licensierats måste Prep Conductor aktiveras i Tableau Online.  
Från och med version 2020.4.1 behövs inte längre Data Management för att publicera flöden på webben. Som Creator kan du också skapa och redigera flöden direkt på din server. Mer information om att redigera flöden på webben finns i [Tableau Prep på webben](https://help.tableau.com/current/server-linux/sv-se/prep_web_auth.htm).  

> [!IMPORTANT]
> 
> **Obs!** Med 2024.1-versionen infördes ändringar för flödesscheman i Tableau Cloud. Fliken Scheman i den vänstra navigeringsrutan har tagits bort och användare med behörigheter att schemalägga flödesuppgifter kan nu skapa anpassade scheman direkt från fliken Schemalagda uppgifter för flöden.

För att schemalägga flöden att köras vid en viss tidpunkt eller på återkommande basis kan du skapa schemalagda uppgifter. Schemalagda uppgifter är beroende av förkonfigurerade scheman. Scheman skapas av systemadministratören. För information om hur du skapar scheman på Tableau Server, se [Steg 3: Skapa scheman för flödesuppgifter](https://help.tableau.com/current/server/sv-se/prep_conductor_create_schedule_definitions.htm) i hjälpen för Tableau Server. Schemalagda uppgifter körs enligt den prioritet som anges i schemat. Det är bara administratörer som kan ändra schemaprioriteten. Mer information finns i [Hur schemalagda serverjobb prioriteras](https://help.tableau.com/current/server/sv-se/task_prioritization.htm).

Från och med version 2021.3 kan du länka flödeskörningar tillsammans när du schemalägger uppgifter för att köra flöden efter varandra. Mer information finns i [Schemalägg länkade uppgifter](#linked_tasks) i detta ämne.

Från och med version 2022.1 kan du också köra länkade uppgifter via REST API med de nya flödesmetoderna Fråga länkade uppgifter, Fråga enskilda länkade uppgifter samt Kör länkad uppgift nu. Mer information finns i [Flödesmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_flow.htm) i Tableau REST API-hjälpen.

**Köra flöden som inkluderar parametrar**

Från och med version 2021.4 kan du inkludera användarparametrar i dina flöden för att göra dina flöden mer dynamiska. När du kör flödet uppmanas du att ange dina parametervärden. När du ställer in flöden på ett schema anger du parametervärden vid den tidpunkten.

Du måste ange parametervärden för alla nödvändiga parametrar. För valfria parametrar kan du också ange dessa värden, eller också acceptera det aktuella (standard-) värdet för parametern. För mer information om att köra flöden med parametrar, se [Köra flöden enligt ett schema](https://help.tableau.com/current/prep/sv-se/prep_parameters.htm#run-flow-schedule) i hjälpen för Tableau Prep.

Från och med version 2023.2 av Tableau Prep Builder och Tableau Cloud kan du tillämpa datum- eller tidsystemparametrar på flödesutdatanamn för filer och publicerade datakällor. Starttiden läggs automatiskt till i flödesutdatanamnet.

**Obs!** Din administratör måste aktivera servern för flödesparametrar och platsinställningarna på din server innan du kan köra flöden som inkluderar parametrar i Tableau Server eller Tableau Cloud. Mer information finns i **Skapa och interagera med flöden på webben** i [Tableau Server](https://help.tableau.com/current/server/sv-se/web_author_flows.htm#flow-parameters)\- eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/web_author_flows.htm#flow-parameters)\-hjälpen.

## Schemalägga en flödesuppgift

1. Gör något av följande:
    - (version 2022.1 och senare) Från sidan Utforska, i vyn Lista, i menyn Åtgärder, välj Schemalägg flöde > Enkel uppgift. Om du väljer ett flöde i listan kan du också använda den övre åtgärdsmenyn.
        
        ![Schemalägg ett flöde för en enkel uppgift på fliken Utforska.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_schedule_tasks_explore.jpg)
    - Från sidan Översikt för flödet > fliken **Schemalagda aktiviteter**, klicka på **Ny aktivitet** eller klicka på listrutan och välj Enkel uppgift.
        
        ![Schemalägg ett flöde för en enkel uppgift på fliken Schemalagda uppgifter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_schedule_tasks_overview.jpg)
        
        Om utdatasteget inte har tilldelats någon uppgift kan du skapa en ny uppgift från sidan Översikt. Klicka på Skapa ny uppgift i fältet Schema på den sidan.
2. I dialogrutan **Ny uppgift**, på fliken Enkel uppgift (Ny uppgift i tidigare versioner) väljer du ett schema i listrutan.
    
    ![En listrutemeny med schemaläggningsalternativ för en ny uppgift.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_newtask2.png)
3. Välj något av följande alternativ:
    
    - Inkludera automatiskt alla utdatasteg för detta flöde:(standard) Välj det här alternativet för att inkludera alla nuvarande och framtida utdatasteg för detta flöde i den schemalagda uppgiften. När nya utdatasteg läggs till i flödet över tid inkluderas de automatiskt i schemat när det körs.
    - Välj de utdatasteg som ska ingå i den här uppgiften: Välj det här alternativet och välj manuellt de utdatasteg som ska ingå i den här schemalagda uppgiften. 
        
        Om du vill inkludera alla utdatasteg i flödesuppgiften markerar du kryssrutan bredvid Utdatasteg. Detta område kan inte redigeras om du har valt alternativknappen Inkludera automatiskt alla utdatasteg för detta flöde. Välj den andra alternativknappen för att aktivera det här avsnittet.
    
    ![Ett formulär för att skapa en uppgift som listar utmatningssteg, namn, platser och uppdateringstyper.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_newtask.png)
4. (version 2020.2.1 och senare) Välj en Uppdateringstyp. Mer information om dessa inställningar finns i [Uppdatera flödesdata med hjälp av inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm).
    
    **Obs!** Från och med version 2020.2.1 och senare måste, om en ingång är konfigurerad för att använda inkrementell uppdatering och är associerad med flera utdata, måste dessa utdata köras tillsammans och använda samma uppdateringstyp. Annars kommer flödet att misslyckas.
    
    - Fullständig uppdatering (standard): Uppdatera alla data och skapa eller lägg till data i tabellen baserat på flödesutmatningsinställningen.
    - Inkrementell uppdatering: Uppdatera endast de nya raderna och skapar eller lägger till data i tabellen baserat på flödesutmatningsinställningen. Alternativet för inkrementell uppdatering är endast tillgängligt när flödet har konfigurerats för att använda den här uppdateringstypen.
        
        **Obs!** Tableau Prep Conductor kör en fullständig uppdatering för alla utdata oavsett vilket körningsalternativ du väljer om inga befintliga utdata hittas. Efterföljande flödeskörningar använder den inkrementella uppdateringsprocessen och hämtar och bearbetar endast nya rader såvida inte inkrementella konfigurationsdata för uppdatering saknas eller om befintliga utdata har tagits bort.
        
        ![Menyn Ny uppgift med Fullständig uppdatering valt i listrutan Uppdateringstyp. ](/tableau/current/sv-se/server-linux/sv-se/Img/prep_incremental_server_task.png)
5. (Valfritt) Om du är flödesägaren väljer du Skicka e-post när det är klart och meddelar användarna att flödeskörningen är klar. Mer information om hur man skickar e-postaviseringar om flödeskörningar finns i [Meddela användare om slutförda flödeskörningar](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_subscribe_to_flow.htm).
6. (version 2021.4 och senare) Om dina flöden inkluderar parametrar så ange eventuella obligatoriska eller valfria parametervärden. Du måste ange obligatoriska värden om flödet ska kunna köras.
    
    ![Dialogrutan Ny uppgift är öppen och Nödvändiga parametrar är valt.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_parameters_schedule_task.png)
7. Klicka på **Skapa uppgift** för att skapa den schemalagda uppgiften.

## Schemalägg länkade uppgifter

_Stöds i Tableau Server och Tableau Cloud version 2021.3.0 och senare._

**Obs!** Från och med version 2022.1 är funktionen Länkade uppgifter aktiverad som standard. Server- och platsadministratörer kan stänga av denna funktion på sidan Inställningar och på flödesscheman i dialogrutan Scheman. I tidigare versioner måste serveradministratörer först aktivera denna funktion för att använda och hantera den. Mer information finns i [Steg 2: Konfigurera flödesinställningar för din Tableau Server](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_configure_server_site_settings.htm) och [Steg 3: Skapa scheman för flödesuppgifter](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_create_schedule_definitions.htm).

Schemalägg upp till 50 flöden att köras sekventiellt, det ena efter den andra, med hjälp av alternativet Länkade uppgifter. Ställ enkelt in din flödeslista genom att välja ditt schema och sedan välja de nedströmsflöden som ska köras i den ordning du väljer.

Flöden körs i den ordning som anges i listan. Använd menyn för att flytta runt flöden i listan eller lägga till nya flöden uppströms eller nedströms i listan när som helst.

Välj de utdata som du vill inkludera i flödeskörningen och konfigurera inställningarna att tala om för Tableau vad man ska göra med återstående flöden i schemat när föregående flödeskörning misslyckas.

![Fliken Länkade uppgifter för schemaläggning och automatisering av Tableau Prep-flödeskörningar.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks2.png)

1. Gör något av följande:
    - (version 2022.1 och senare) Från sidan Utforska > i vyn Lista > menyn Åtgärder, välj Schemaflöde > Länkad uppgift. Om du väljer flera flöden i listan kan du också använda den övre åtgärdsmenyn.
        
        ![Schemalägg ett flöde för en enkel uppgift på fliken Utforska.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_schedule_tasks_explore.jpg)
    - Från sidan Översikt för flödet > fliken **Schemalagda uppgifter**, klicka på **Ny Uppgift** och välj fliken Länkad uppgift eller klicka på listrutan och välj Länkad uppgift.
        
        ![Schemalägg ett flöde för en enkel uppgift på fliken Schemalagda uppgifter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_schedule_tasks_overview.jpg)
        
        Om utdatasteget inte har tilldelats någon uppgift kan du skapa en ny uppgift från sidan Översikt. Klicka på Skapa ny uppgift i fältet Schema på den sidan.
2. I dialogrutan **Ny uppgift**, på fliken Länkade uppgifter, väljer du ett schema i listrutan. Endast scheman som är aktiverade för länkade aktiviteter visas.
    
    ![En lista över möjliga scheman för uppgifter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks_schedule.png)
3. Klicka på listrutan Välj utdatasteg för att välja vilka flödesutdata som ska köras. Som standard ingår alla flödesutdata. För att välja specifika utdata, avmarkera kryssrutan Inkludera alla nuvarande och framtida utmatningssteg för detta flöde.
    
    Flödet där uppgiften initieras ställs automatiskt in som det första flödet som körs, men du kan använda menyn för att ändra körordningen efter att du har lagt till andra flöden i listan.
    
    ![Fliken Länkade uppgifter som visar hur du kan ordna om dina flödeskörningar och ställa in uppdateringstyp.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks3.png)
4. Välj din uppdateringstyp bland följande alternativ:
    
    **Obs!** Om en ingång är konfigurerad för att använda inkrementell uppdatering och den är associerad med flera utdata, måste dessa utdata köras tillsammans och även använda samma uppdateringstyp. Annars kommer flödet att misslyckas.
    
    - Fullständig uppdatering (standard): Uppdatera alla data och skapa eller lägg till data i tabellen baserat på flödesutmatningsinställningen.
    - Inkrementell uppdatering: Uppdatera endast de nya raderna och skapar eller lägger till data i tabellen baserat på flödesutmatningsinställningen. Alternativet för inkrementell uppdatering är endast tillgängligt när flödet har konfigurerats för att använda den här uppdateringstypen. Mer information finns i [Uppdatera flödesdata med hjälp av inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm).
        
        **Obs!** Tableau Prep Conductor kör en fullständig uppdatering för alla utdata oavsett vilket körningsalternativ du väljer om inga befintliga utdata hittas. Efterföljande flödeskörningar använder den inkrementella uppdateringsprocessen och hämtar och bearbetar endast nya rader såvida inte inkrementella konfigurationsdata för uppdatering saknas eller om befintliga utdata har tagits bort.
5. (Valfritt) Om du är flödesägaren väljer du Skicka e-post när det är klart och meddelar användarna att flödeskörningen är klar. Mer information om hur man skickar e-postaviseringar om flödeskörningar finns i [Meddela användare om slutförda flödeskörningar](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_subscribe_to_flow.htm).
6. Lägg till en datakvalitetsvarning. Du kan aktivera eller inaktivera övervakning av flödeskörning på flödesnivå om du vill generera en datakvalitetsvarning som visas för flödet om flödeskörningen misslyckas. Mer information om aktivering av datakvalitetsvarningar finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_dqw.htm?source=productlink#how-to-turn-on-a-monitoring-quality-warning).
    
    - Öppna menyn Fler åtgärder ![Ikon för menyn Fler åtgärder.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_moreoptions_icon.png "prep") intill flödets namn och välj Dataetiketter > Övervakning av flödeskörning.
    - I dialogrutan Övervakning av flödeskörning aktiverar eller inaktiverar du övervakning av flödeskörning och anger eventuellt ett varningsmeddelande om du vill upplysa användare av dina data om problem. Meddelandet kvarstår tills flödet körs framgångsrikt.
    
    ![Meny för att ställa in en datakvalitetsvarning.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks_dqw_menu.png)
    
    ![Dialogrutan Övervakning av flödeskörning.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks_dqw_flow_run_monitoring_page.png)
7. Ställ in övriga alternativ för flödesfel:
    - Stoppa återstående uppgifter: Välj det här alternativet för att förhindra att nedströmsuppgifter i listan köas för att köras.
    - E-posta mig: E-postaviseringar skickas automatiskt till flödesägaren och den länkade uppgiftsskaparen när flödet misslyckas, pausas eller avbryts.
8. (version 2021.4 och senare) Om dina flöden inkluderar parametrar så ange eventuella obligatoriska eller valfria parametervärden. Du måste ange obligatoriska värden om flödet ska kunna köras.
    
    ![Dialogrutan Ny uppgift med fliken Länkad uppgift vald. Alternativet Nödvändig parameter är öppet.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_parameters_linked_tasks.png)
9. Klicka på listrutan för den andra uppgiften för att lägga till ditt nästa flöde. Flöden som använder föregående flödes utdata visas automatiskt, eller klicka på Visa alla flöden för att se alla tillgängliga flöden.
    
    Välj ett eller flera flöden och klicka på Lägg till eller Lägg till nästa uppgift för att lägga till fler flödeskörningsuppgifter i listan.
    
    ![Fliken Länkade uppgifter som visar hur du kan lägga till fler flöden för de länkade uppgifterna.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks4.png)
    
    Om du inte har behörighet att köra flödet måste du kontakta flödesägaren för att bevilja behörighet innan du lägger till flödet i din lista.
    
    ![Fönstret Länkade uppgifter med ett felmeddelande om att behörighet från flödesägaren krävs för att köra det valda flödet.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks_no_permission.png)
10. Upprepa steg 3-5 för att konfigurera alternativen för flödeskörning.
    
    **Obs!** I version 2021.4 och tidigare klickar du på ikonen Redigera ![Pennikonen, som representerar redigeringsfunktionen.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks_edit_icon.png) bredvid ditt nya flöde för att utöka rutan Alternativ.
11. (Valfritt) Klicka på listrutan bredvid en numrerad uppgift för att öppna menyn i syfte att ändra ordningen på dina flödesuppgifter eller infoga nya uppgifter mellan befintliga uppgifter.
    
    ![En listrutemeny med alternativ för att ändra ordningen på dina uppgifter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks_move_menu.png)
12. Klicka på **Skapa uppgifter** för att skapa de schemalagda länkade uppgifterna.

### Vem kan göra detta?

- Serveradministratören kan göra detta på alla platser på servern. Platsadministratören kan göra detta på platser som denne har åtkomst till, om platsinställningarna för att tillåta användare att publicera och schemalägga uppgifter är aktiverade.
- För länkade uppgifter kan serveradministratören göra detta på alla platser där serverinställningarna för att tillåta användare att schemalägga länkade uppgifter är aktiverade. Platsadministratören kan göra detta på platser som denne har åtkomst till, om platsinställningarna för att tillåta användare att schemalägga länkade uppgifter är aktiverade.
- Flödesägare och projektledare med platsrollen Creator kan skapa flödesuppgifter för flöden respektive projekt som de äger.

Platsadministratörer, flödesägare och projektledare kan skapa flödesuppgifter för de flöden och projekt som de äger. Endast platsrollen Creator och högre kan skapa eller redigera en flödesuppgift.

Mer information finns i [Ange användarnas platsroller](https://help.tableau.com/current/online/sv-se/users_site_roles.htm) och [Äganderätt och behörigheter till innehåll](https://help.tableau.com/current/online/sv-se/permissions.htm)