---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30758926afa171641319ca996776b7d4598d7258cd1c71d5342cf6a86dc76bf1
title: Datakällan Prenumerationer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3550376b3d1a4ebc665fb7728408cc216864514bd138176d11fc3256af74a38c
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Hoppa till huvudinnehåll](#main-content)

# Datakällan Prenumerationer

Datakällan Prenumerationer innehåller information om prenumerationer på platsen, bland annat namnet på utvecklaren och mottagaren, innehållsobjekt, jobbstatus och scheman. Platsadministratörer kan använda dessa data för att förbättra visningsupplevelsen för användare som kommer åt innehåll via prenumerationer.

Från och med februari 2024 inkluderar datakällan Prenumerationer Tableau Pulse-information för platsen. Fälten ”Namn på prenumerantgrupp” och ”LUID för prenumerantgrupp” ingår i mappen Användare. Dessa fält visar gruppens namn och LUID när en användare följer ett mätvärde som en del av en grupp.

## Skapa anpassade vyer

Om du är platsadministratör eller har beviljats åtkomst till Admin Insights-projektet kan du komma åt Admin Insights-datakällorna direkt från Tableau Cloud med hjälp av Webbredigering eller via Tableau Desktop för att bygga anpassade vyer. Mer information om hur du ansluter till Admin Insights-datakällorna finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Exempel: Hur ofta får användare prenumerationer?

Använd följande steg för att skapa en vy som visar hur ofta användare får prenumerationer.

1. Anslut till datakällorna Prenumerationer och TS-händelser.
2. Välj Data > Redigera kombinationsrelationer.
3. I dialogrutan Kombinationsrelationer ställer du in den primära datakällan på Prenumerationer och väljer alternativknappen Anpassad.
4. Klicka på Lägg till.
5. I dialogrutan Lägg till/redigera fältmappning mappar du Prenumerantens e-postadress till Utförarens användarnamn och klickar på OK.
6. Klicka på OK för att stänga dialogrutan Kombinationsrelationer.
7. I rutan Data drar du Prenumerantens e-postadress, Ämne och Senast skickat (lokal) till hyllan Rader.
8. I rutan Data drar du Antal händelser till hyllan Kolumner.
9. Kontrollera att Objekt-LUID, Objekttyp och Utförarens användarnamn är länkfälten i rutan Data. Om det finns brutna länkar klickar du på ikonen bredvid fältnamnet för att länka de två datakällorna.
10. I rutan Data drar du Prenumerationsstatus till Färg på kortet Markeringar.

### Exempel: Vilka är de mest populära Pulse-mätvärdena?

Använd följande steg för att skapa en vy som visar de mest populära mätvärdena för Tableau Pulse.

1. Anslut till datakällan Prenumerationer.
2. I rutan Data drar du Objekttyp till hyllan Filter och markerar sedan kryssrutan Mätvärde i dialogrutan.
3. Dra Objekt-LUID och Objektnamn till hyllan Rader.
4. Dra CNT(LUID för prenumererande användare) till hyllan Kolumner.
5. I verktygsfältet väljer du Sortera fallande för att sortera X-axeln.
    
    **Obs!** Visualiseringen visar de användare som prenumererar individuellt. Om du vill visa användare som prenumererar efter grupp använder du fälten ”Namn på prenumerantgrupp” och ”LUID för prenumerantgrupp”.
6. Klicka på Analys > Skapa beräknat fält på menyn.
    
    1. Namn:
        
        Is Group Follow
    2. Beräkning:
        
        NOT ISNULL(Subscriber Group LUID)
7. I rutan Data drar du Ingår i grupp som följer till Färg på kortet Markeringar.
8. Dra Namn på prenumerantgrupp till Detalj på kortet Markeringar.
    
    > [!TIP]
    > 
    > **Tips:** Om du vet vilka användare som valt att följa ett mätvärde själv, i stället för att läggas till av andra, blir det lättare att identifiera de mätvärden som är naturligt populära.
9. Klicka på Analys > Skapa beräknat fält på menyn.
    
    1. Namn:
        
        User Self-Followed
    2. Beräkning:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. I rutan Data drar du Användaren följer själv till Färg på kortet Markeringar.

## Gör mer med data

Med Tableau Prep kan du koppla Prenumerationer till andra Admin Insights-datakällor i följande fält för att få en bättre överblick över platsen. Om du analyserar data från flera Tableau Cloud-platser måste du också koppla ”Plats-LUID = Plats-LUID”.

- Koppla Prenumerationer till TS-händelser för ”Prenumerantens e-postadress = Utförarens användarnamn”

Du hittar mer information i [Aggregera, koppla och förena data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm) i hjälpen för Tableau Prep.

## Dataschema

Följande tabell listar de fält som ingår i datakällan Prenumerationer. Varje rad med data motsvarar en kombination av prenumeration och mottagare.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Mapp</th><th>Fältnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>Sträng</td><td>LUID för det objekt som ingår i prenumerationen</td></tr><tr><td>Item Type</td><td>Sträng</td><td>Typ av objekt som ingår i prenumerationen, antingen en arbetsbok eller en vy.</td></tr><tr><td>Item Name</td><td>Sträng</td><td>Visningsnamn för det objekt som ingår i prenumerationen</td></tr><tr><td>Item Owner Email</td><td>Sträng</td><td>E-postadress till objektets ägare</td></tr><tr><td>Item Hyperlink</td><td>Sträng</td><td>Fullständig URL för objektet på platsen</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>Sträng</td><td>Villkor för när prenumerationer skickas, antingen Alltid eller När det finns data</td></tr><tr><td>Has Image Attached</td><td>Booleskt</td><td>Anger om en bild har bifogats prenumerationsmejlet</td></tr><tr><td>Has PDF Attached</td><td>Booleskt</td><td>Anger om en PDF-fil har bifogats prenumerationsmejlet</td></tr><tr><td>Is Extract Refresh Triggered</td><td>Booleskt</td><td>Anger om det dataextrakt som är kopplat till prenumerationen har uppdaterats</td></tr><tr><td>Schedule LUID</td><td>Sträng</td><td>LUID för schemat</td></tr><tr><td>Schedule Name</td><td>Sträng</td><td>Namn på schemat</td></tr><tr><td>Subject</td><td>Sträng</td><td>Ämne för prenumerationen</td></tr><tr><td>Subscription LUID</td><td>Sträng</td><td>LUID för prenumerationen</td></tr><tr><td>Subscription Status</td><td>Sträng</td><td>Status för prenumerationen, antingen aktiv eller inaktiverad.</td></tr><tr><td>Subscription ID</td><td>Nummer</td><td>ID för prenumerationen</td></tr><tr><td>Created At</td><td>Datum-tid</td><td>Datum och tid då prenumerationen skapades i UTC</td></tr><tr><td>Created At (Local)</td><td>Datum-tid</td><td>Datum och tid då prenumerationen skapades justerat med parametern Tidszon.</td></tr><tr><td>Last Sent</td><td>Datum-tid</td><td>Datum och tid då prenumerationen senast skickades i UTC</td></tr><tr><td>Last Sent (Local)</td><td>Datum-tid</td><td>Datum och tid då prenumerationen senast skickades justerat med parametern Tidszon.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>Sträng</td><td>E-postadress till den användare som skapade prenumerationen</td></tr><tr><td>Created By User LUID</td><td>Sträng</td><td>LUID för den användare som skapade prenumerationen</td></tr><tr><td>Subscriber Email</td><td>Sträng</td><td>E-postadress till den användare som tar emot prenumerationen</td></tr><tr><td>Subscriber User LUID</td><td>Sträng</td><td>LUID för den användare som tar emot prenumerationen</td></tr><tr><td>Subscriber Group Name</td><td>Sträng</td><td>Om användaren följer ett mätvärde som en del av en grupp är detta den gruppens namn.</td></tr><tr><td>Subscriber Group LUID</td><td>Sträng</td><td>Om användaren följer ett mätvärde som en del av en grupp är detta den gruppens LUID.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>Sträng</td><td>Dag i månaden då det här schemat körs</td></tr><tr><td>Day of Week</td><td>Sträng</td><td>Veckodag då det här schemat körs</td></tr><tr><td>Schedule Type</td><td>Sträng</td><td>Anger om schemat körs varje timme, dag, vecka eller månad.</td></tr><tr><td>Minute Interval</td><td>Sträng</td><td>Hur ofta schemat körs i minuter.</td></tr><tr><td>Start At Minute</td><td>Sträng</td><td>Tid på dagen när schemat startas</td></tr><tr><td>End At Minute</td><td>Sträng</td><td>Tid på dagen när schemat avslutas</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>Sträng</td><td>Uppgiftens LUID</td></tr><tr><td>Task ID</td><td>Nummer</td><td>Uppgiftens ID</td></tr><tr><td>Task Type</td><td>Sträng</td><td>Typ av bakgrundsjobb som är kopplat till den här uppgiften, till exempel extrakt, prenumeration eller Bridge-uppdatering.</td></tr><tr><td>Consecutive Failure Count</td><td>Nummer</td><td>Antal gånger uppgiften har misslyckats</td></tr><tr><td>Historical Queue Time</td><td>Nummer</td><td>Den tid som uppgiften stått i kö i sekunder.</td></tr><tr><td>Historical Run Time</td><td>Nummer</td><td>Hur lång tid det tog för uppgiften att slutföras i sekunder. Inkluderar inte kötid.</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>Datum-tid</td><td>Datum och tid då Admin Insights-datakällan senast publicerades i UTC</td></tr><tr><td>Number of Recipients</td><td>Nummer</td><td>Distinkt antal mottagare</td></tr><tr><td>Number of Subscriptions</td><td>Nummer</td><td>Distinkt antal prenumerationer</td></tr><tr><td>Timezone</td><td>Sträng</td><td>Anger tidszon för visning av datum. Det här fältet är ett heltalsvärde som används för att fastställa antalet timmar som skiljer det från UTC. Ingen hänsyn tas till sommartid.</td></tr></tbody></table>