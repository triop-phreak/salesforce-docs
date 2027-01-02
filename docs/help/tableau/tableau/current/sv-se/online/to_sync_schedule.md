---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95c74b4af9e9ba46e70cfaf904f2b88a1962ac33948b3002719d5d57b30ef0c3
title: Konfigurera ett uppdateringsschema för ett privat nätverk
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd9f666dd231e2a9d394e99ecba5b4a3e4e144d14519245a60474855bf20a34d
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera ett uppdateringsschema för ett privat nätverk

Det här avsnittet beskriver hur ägaren av en Tableau-datakälla kan konfigurera och justera uppdateringsscheman för datakällor som ansluter till data i ett privat nätverk. Uppdateringsscheman för datakällor som ansluter till data i privata nätverk använder Tableau Bridge. De uppgifter som beskrivs i det här avsnittet förutsätter att Bridge redan har konfigurerats och underhålls av platsadministratören. Kommentarer finns för eventuella undantag.

Konfigurationen av uppdateringsscheman för virtuella anslutningar tas inte upp i det här avsnittet. Mer information om virtuella anslutningar finns i [Schemalägg extraktuppdateringar för en virtuell anslutning](https://help.tableau.com/current/online/sv-se/dm_vconn_extract.htm).

**Obs!**

- Bridge har stöd för att hålla data uppdaterade i datakällor som är inbäddade i arbetsböcker. Läs mer i [Använda inbäddade datakällor](https://help.tableau.com/current/online/sv-se/to_bridge_eds.htm).
- Information om hur du konfigurerar uppdateringsscheman för privata molnbaserade datakällor finns i [Ansluta till privata molndata](https://help.tableau.com/current/online/sv-se/to_bridge_vpc.htm).

## Uppdateringsscheman för Bridge jämfört med äldre Bridge-scheman

För datakällor som konfigurerats att använda extraktanslutningar använder Bridge uppdateringsscheman för att hålla data uppdaterade.

Det finns två typer av uppdateringsscheman som du kan konfigurera för Bridge: 

- Uppdateringsscheman för Bridge
- Äldre Bridge-scheman: För att ge kunderna mer tid att migrera från äldre scheman har utfasningen av äldre Bridge-scheman skjutits upp till version 2025.2. Fram tills dess kommer Tableau att ha fortsatt stöd för äldre scheman. Mer information om hur du migrerar till Bridge-uppdateringsscheman finns i avsnittet [Migrera från äldre Bridge-scheman till uppdateringsscheman för Bridge](#migrate) nedan.  
    **Obs!** Äldre Bridge-scheman har inte stöd för uppdateringar av virtuella anslutningar.

Vilket schema du använder kan bero på olika faktorer, t.ex. vilken version det ursprungliga schemat skapades i och vilken typ av underliggande data som datakällan ansluter till. Sammanfattningsvis handlar uppdateringsscheman för Bridge om att överlåta arbetet med klienthanteringen till platsadministratören och att låta dig arbeta med datakällorna direkt i Tableau Cloud.

#### Version

Från och med Bridge 2021.4.3 kan extraktuppdateringar för filbaserade publicerade datakällor använda Bridge-uppdateringsscheman. Uppdateringsscheman för Bridge för filbaserade datakällor kräver att minst en Bridge-klient med version 2021.4.3 (eller senare) konfigureras och läggs till i klientpoolen av platsadministratören.

Från och med Bridge 2024.2.1 kan extraktuppdateringar för filbaserade inbäddade datakällor använda Bridge-uppdateringsscheman. Bridge-uppdateringsscheman för filbaserade inbäddade datakällor kräver att minst en Bridge-klient med version 2024.2.1 (eller senare) konfigureras och läggs till i en namngiven pool av platsadministratören.

Scheman som skapats för filbaserade datakällor som skapades före Bridge 2021.4.3 använder äldre Bridge-scheman som standard. Äldre Bridge-scheman kan omvandlas till uppdateringsscheman för Bridge.

### Jämföra scheman

I följande tabell beskrivs skillnaderna mellan Bridge-uppdateringsscheman och äldre Bridge-scheman.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Uppdateringsschema för Bridge</th><th style="font-weight: bold;">Äldre Bridge-schema</th></tr><tr><td><strong>Datatyper som stöds</strong></td><td><p>Relationsdata</p><p>Fildata</p><p>Lokala data</p><p>Privata molndata</p></td><td><p>Relationsdata</p><p>Fildata</p><p>Lokala data</p></td></tr><tr><td><strong>Frågetyper som stöds</strong></td><td><p>Publicerade datakällor</p><p>Live och extrakt</p><p>Inbäddade datakällor</p><p>Virtuella anslutningar</p><p>Inkrementell uppdatering</p></td><td><p>Publicerade datakällor</p><p>Live och extrakt</p></td></tr><tr><td><strong>Schemahantering</strong></td><td><p>Sidan Datakälla</p><p>Arbetsbok (endast liveanslutningar)</p><p>Hantering av driftsatta scheman</p><p>Integrerat med Tableau Cloud-scheman för större kontroll och delad synlighet</p></td><td><p>Sidan Datakälla</p><p>Endast tillgänglig för användare som är inloggade på Bridge-klienten</p></td></tr><tr><td><strong>Ytterligare funktionsstöd</strong></td><td><p>Stöder poolning för att belastningsutjämna arbetsbelastningar</p><p>Tillgänglig övervakning: <a href="https://help.tableau.com/current/online/sv-se/server_backgrounder_job_management.htm" target="_blank">Jobb</a>, <a href="https://help.tableau.com/current/online/sv-se/adminview_insights.htm" target="_blank">Admin Insights</a> och <a href="https://help.tableau.com/current/online/sv-se/adminview_backgrnd.htm">Administratörsvyer</a>.</p><p>REST API:&nbsp;<a href="https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">Kör extraktuppdatering nu</a></p><p>REST&nbsp;API: <a href="https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#update_data_source_now" target="_blank">Uppdatera datakälla nu</a></p></td><td>Stöds inte</td></tr></tbody></table>

## Hantera scheman

Även om schemaläggningsuppgifterna är exakt likadana kan du konfigurera ett uppdateringsschema för Bridge för en datakälla som ansluter till data i ett privat nätverk från någon av två inmatningskontexter. i samband med publiceringen av datakällan från Tableau Desktop eller när som helst efter publiceringen.

### Konfigurera ett schema

I de flesta fall skapar du ett schema när du publicerar datakällan från Tableau Desktop.

**Obs!** Schemalagda extrakt av publicerade datakällor har inte stöd för flera pooler. Flera pooler kan krävas när du har en anslutning i en datakälla till flera datakällor som finns på två eller flera nätverksplatser.

1. Skapa din datakälla i Tableau Desktop.
2. Välj Server > Publicera datakälla för att påbörja publiceringsprocessen. Om du inte redan har loggat in på Tableau Cloud uppmanas du att göra det.
3. I dialogrutan Publicera datakällan till Tableau Cloud konfigurerar du de olika alternativen för datakällan och klickar på knappen Publicera. Detta öppnar ett webbläsarfönster till Tableau Cloud.
    
    **Obs!** Dialogrutans beteende varierar beroende på vilka data som datakällan är ansluten till och hur du har konfigurerat datakällan. Antingen publiceras ett extrakt direkt eller så visas alternativ som låter dig välja om du vill göra det. Om alternativ visas väljer du att publicera ett extrakt.
4. Klicka på knappen Schemalägg extraktuppdatering i dialogrutan Publicering slutförd.
    
    ![En dialogruta som bekräftar en lyckad datapublicering och uppmanar dig att schemalägga en extraktuppdatering.](/tableau/current/sv-se/online/sv-se/Img/bridge_online_publish_done_schedule.png)
5. Konfigurera ett schema för uppdateringen i dialogrutan Skapa extraktuppdatering. Mer information om hur du konfigurerar schemat finns i [Schemalägga uppdateringar på Tableau Cloud](https://help.tableau.com/current/online/sv-se/schedule_add.htm)
    
    ![En dialogruta för extraktskapande, med alternativ för att välja uppdateringstyp, frekvens och tidszon.](/tableau/current/sv-se/online/sv-se/Img/bridge_schedule_integ.png)
6. Klicka på knappen Skapa.

### Lägga till eller uppdatera ett befintligt schema

Om du av någon anledning inte kan schemalägga en uppdatering när datakällan publiceras kan du lägga till ett nytt schema eller uppdatera ett befintligt när du vill i efterhand.

1. Logga in på Tableau Cloud och gå till datakällan.
2. Klicka på fliken Extraktuppdateringar på sidan Datakälla.
3. Gör något av följande:
    
    1. Om du vill skapa ett nytt schema klickar du på Ny extraktuppdatering och konfigurerar ett schema för uppdateringen.
    2. Om du vill uppdatera ett befintligt schema markerar du kryssrutan bredvid schemat, klickar på menyn Åtgärder och väljer Ändra frekvens för att konfigurera om schemat.
4. Klicka på knappen Skapa.

### Ändra anslutningstyp för uppdatering

Som standard används Bridge av Tableau Cloud när en publicerad datakälla har minst ett offentligt moln och en lokal anslutning.

Se [Ändra anslutningstypen för en uppdatering för att använda Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_sync_signout_unlink.htm#use_cloud) för mer information om hur anslutningstypen redigeras.

## Alternativ: Hantera äldre Bridge-scheman

Om du vill kan du använda det äldre Bridge-schemat för att hålla data uppdaterade.

**Obs!**

- **Viktigt:** Stöd för äldre Bridge-scheman tas bort i version 2025.2. För att garantera en smidig övergång rekommenderar vi att du använder uppdateringsscheman för Bridge. Mer information finns i [Migrera från äldre Bridge-scheman till uppdateringsscheman för Bridge](#migrate).
- Uppdateringsscheman för Bridge har större flexibilitet, stöd för fler typer av datakällor och mycket enklare administration av Tableau Bridge.
- För att äldre Bridge-scheman ska fungera måste du bädda in dina inloggningsuppgifter för databasen i anslutningen via Bridge-klienten. Mer information finns i [Bädda in eller uppdatera inloggningsuppgifter för databasen](https://help.tableau.com/current/online/sv-se/to_sync_client_settings.htm#embed-credentials).
- Tiden som visas i klienten och i Tableau Cloud när du använder ett äldre Bridge-schema är tiden i tidszonen för den dator som klienten körs på.

### Migrera från äldre Bridge-scheman till uppdateringsscheman för Bridge

Uppdateringsscheman för filbaserade datakällor som skapats före Bridge 2021.4.3 använder äldre Bridge-scheman som standard. Du kan migrera äldre Bridge-scheman om du vill använda uppdateringsscheman för Bridge för att hålla data uppdaterade. Uppdateringsscheman för Bridge körs på Bridge-klienter som hanteras av platsadministratören och använder pooler med tillgängliga klienter för att köra uppdateringarna.

1. Se till att du har en namngiven pool som har minst en klient tilldelad till sig. Pooler används för att distribuera (eller belastningsutjämna) dataaktualitetsuppgifter mellan de tillgängliga klienterna. Med pooler kan du också öronmärka klienter för att hålla specifika data uppdaterade och upprätthålla säkerheten centralt.
2. Ange domänerna för de privata nätverksplatserna som du vill göra tillgängliga för Bridge för Tableau Clouds räkning i den poolen. Mer information finns i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#configure-pooling).
3. Kontrollera att klienten har konfigurerats för att köras i serviceläge och inte programläge. (Mer information: [Linux](https://help.tableau.com/current/online/sv-se/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#application--versus-service-mode)).
4. I det äldre schemat går du till den publicerade datakällan och klickar på fliken Extraktuppdateringar för att visa Bridge-schema (äldre).
    
    ![](/tableau/current/sv-se/online/sv-se/Img/bridge_legacy_convert.png)
5. Använd åtgärdsmenyn för att ta bort alla äldre scheman.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/bridge_extract_legacy.png)
6. Klicka på Redigera anslutning på fliken Anslutningar och ange sedan användarnamnet och lösenordet för anslutningen.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/bridge_edit_conn_legacy.png)
7. Du måste markera Inbäddat lösenord i anslutning och Privat nätverk för alla publicerade datakällor.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/bridge_embed_legacy.png)
8. Klicka på Ny extraktuppdatering på fliken Extraktuppdateringar för att schemalägga en uppdatering av den namngivna poolen.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/bridge_new_legacy.png)
9. Klicka på Skapa för att lägga till den nya schemalagda uppdateringen. Det nya schemat visas som Schema istället för Äldre Bridge-schema.
10. Fortsätt den här processen för alla äldre Bridge-scheman som du kör på platsen. Du hittar en lista över alla aktuella äldre Bridge-scheman genom att logga in i Bridge-klienten på klientens dator. Alla aktiva äldre Bridge-scheman visas på klienten.

### Konfigurera ett äldre Bridge-schema

**Viktigt:** Stöd för äldre Bridge-scheman tas bort i version 2025.2. För att garantera en smidig övergång rekommenderar vi att du använder uppdateringsscheman för Bridge. Mer information finns i [Migrera från äldre Bridge-scheman till uppdateringsscheman för Bridge](#migrate).

Precis som med arbetsflöden för uppdateringsscheman för Bridge konfigurerar du vanligtvis ett äldre Bridge-schema när du publicerar datakällan från Tableau Desktop.

1. Skapa din datakälla i Tableau Desktop.
2. Välj Server > Publicera datakälla för att påbörja publiceringsprocessen. Om du inte redan har loggat in på Tableau Cloud uppmanas du att göra det.
3. I dialogrutan Publicera datakällan till Tableau Cloud konfigurerar du de olika alternativen för datakällan och klickar på knappen Publicera. Detta öppnar ett webbläsarfönster till Tableau Cloud.
4. Klicka på knappen Schemalägg extraktuppdatering i dialogrutan Publicering slutförd. Dialogrutan Skapa extraktuppdatering, där du konfigurerar äldre Bridge-scheman, visas.
5. Konfigurera schemat genom att följa stegen i dialogrutan Skapa extraktuppdatering.
    
    ![En Tableau Bridge-listrutemeny med alternativet att schemalägga med Bridge.](/tableau/current/sv-se/online/sv-se/Img/bridge_schedule_leg_moved.png)
    
    **Obs!** 
    
    - **För att uppdatera under en specifik tidsperiod på valda dagar:** Välj Varje timme, ange tidsintervallet under dagen med hjälp av listmenyerna Från och Till och välj sedan veckodagar.
        
        För att optimera prestanda på servern distribueras uppdateringsuppgifter inom ett intervall på upp till fem minuter från den tid på dygnet du anger. Om du till exempel anger ett timschema kan en händelse som ställs in till 1:00 köras när som helst mellan 1:00 och 1:05.
    - **Fullständig eller inkrementell uppdatering:** Om möjligt anger du om du vill ha en fullständig eller inkrementell uppdatering. Som standard kör Tableau Cloud en fullständig uppdatering. Inkrementell uppdatering är endast tillgänglig om du konfigurerade datakällan för en inkrementell uppdatering i Tableau Desktop före publicering. Mer information finns i [Uppdatera extrakt](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm) i hjälpen för Tableau Server.
6. Klicka på knappen Skapa.

### Lägga till ett nytt eller uppdatera ett befintligt äldre Bridge-schema

**Viktigt:** Stöd för äldre Bridge-scheman tas bort i version 2025.2. För att garantera en smidig övergång rekommenderar vi att du använder uppdateringsscheman för Bridge. Mer information finns i [Migrera från äldre Bridge-scheman till uppdateringsscheman för Bridge](#migrate).

Om du inte kan schemalägga en uppdatering när du publicerar datakällan kan du lägga till ett nytt eller uppdatera ett befintligt äldre Bridge-schema när du vill i efterhand. Ny (för platser som inte har migrerats)

1. Logga in på Tableau Cloud och gå till datakällan.
2. Klicka på fliken Extraktuppdateringar på sidan Datakälla.
3. Gör något av följande:
    
    1. Om du vill konfigurera ett nytt äldre Bridge-schema öppnar du åtgärdsmenyn för datakällan, väljer Schemalägg med äldre Bridge, konfigurerar schemat och klickar sedan på knappen Schemalägg uppdatering.
        
        ![En listrutemeny med alternativ för en produkt som ägs av Neil.](/tableau/current/sv-se/online/sv-se/Img/bridge_schedule_leg_menu.png)
    2. Om du vill uppdatera ett befintligt äldre Bridge-schema markerar du kryssrutan bredvid det befintliga schemat, klickar på åtgärdsmenyn för datakällan och väljer Ändra schema. I det här arbetsflödet kan du inte välja att köra uppdateringen på en annan klient. Om du behöver ändra klient som utför uppdateringen, läs [Ändra klienten som genomför det äldre Bridge-schemat](#change-computer). Klicka på knappen Ändra schema när du är klar.

### Andra hanteringsåtgärder för ett äldre Bridge-schema

#### Lägga till ett nytt eller uppdatera ett befintligt schema från klienten

Om du, inte platsadministratören, hanterar de ”namngivna” klienterna, kan du lägga till ett nytt eller uppdatera ett befintligt äldre Bridge-schema direkt från Bridge-klienten.

1. Öppna Windows systemfält och klicka på Bridge-ikonen för att öppna klienten.
2. Hovra över datakällan och klicka på schemaikonen. När du gör det öppnas ett webbläsarfönster med sidan Datakälla i Tableau Cloud.
3. Konfigurera schemat genom att upprepa steg 2–3 i avsnittet [Lägga till ett nytt eller uppdatera ett befintligt äldre Bridge-schema](#Add) ovan.

#### Lägga till en ny dator (klient) för att utföra en schemalagd uppdatering

Du måste ange en dator i dialogrutan för schemaläggning när du schemalägger en uppdatering. Den dator som du anger är Bridge-klienten som uppdateringen körs på.

I det äldre Bridge-schemat visas de klienter som du är inloggad på.

![Tableau Bridge-uppdatering av datakällan, med en listruta för att välja en dator i ditt nätverk där en Bridge-klient är installerad.](/tableau/current/sv-se/online/sv-se/Img/bridge_schedule_leg_client.png)

Om den klient som du vill välja inte är tillgänglig i listrutan kan det bero på något av följande: 

- Du är inte inloggad på klienten.
- Klienten är inte rätt registrerad eller ansluten till platsen. Gå till och öppna klienten och kontrollera att den visas med en grön statusindikator eller med statusen ”Ansluten”.
- Platsadministratören hanterar alla klienter i organisationen. När äldre Bridge-scheman används måste datakällans ägare och användaren som är inloggad på klienten vara samma. Om platsadministratören är inloggad på klienten måste han eller hon omtilldela ägarskapet för datakällan till sig själv för att kunna schemalägga en uppdatering.

#### Avbryta en pågående uppdatering

Ibland kan du behöva avbryta en pågående uppdatering. Du kan bara avbryta en uppdatering för en datakälla som använder det äldre Bridge-schemat.

1. Öppna Windows systemfält och klicka på Bridge-ikonen för att öppna klienten.
2. Klicka på knappen Avbryt uppdatering. När du gör det avbryts den pågående uppdateringen.
    
    ![Ett Tableau Bridge-fönster med alternativ för plats, beställningar och läge.](/tableau/current/sv-se/online/sv-se/Img/bridge_cancelrefresh.png)

**Obs!** En klient kan köra en äldre Bridge-uppdatering i taget. Om du behöver köra fler än en äldre Bridge-uppdatering samtidigt hör du med platsadministratören om det finns möjlighet att konfigurera fler klienter på olika datorer för att köra extraktuppdateringarna.

#### Ändra klienten som genomför det äldre Bridge-schemat

Om du arbetar med ett äldre Bridge-schema och vill köra uppdateringen från en annan plats eller dator måste du konfigurera ett nytt uppdateringsschema. Du kan bara schemalägga en uppdatering från en klient som du är inloggad på.

Om du vill konfigurera ett nytt äldre Bridge-schema läser du [Konfigurera ett äldre Bridge-schema](#Set). När du har konfigurerat ett nytt uppdateringsschema tar du bort det tidigare schemat som är identiskt med det nya.

**Viktigt:** Om datakällan kräver databasinloggningsuppgifter för att komma åt underliggande data måste du bädda in inloggningsuppgifterna igen genom att gå tillbaka till klienten och redigera anslutningsinformationen. Du kan använda alternativet Testa anslutning på klienten för att kontrollera om datakällan kan komma åt underliggande data.

#### Ta bort en klient från en plats

När du har ändrat klient som genomför det äldre Bridge-schemat kan det vara en bra idé att ta bort klienten permanent från platsen om den inte längre används för andra uppdateringsrelaterade aktiviteter.

1. Logga in till Tableau Cloud.
2. Klicka på din profilbild eller dina initialer längst upp till höger och välj Mina kontoinställningar.
3. Klicka på Ta bort under Anslutna klienter bredvid den klient som du vill ta bort från platsen.

## Verifiera en tidigare eller kommande uppdatering

Du kan kontrollera när en tidigare uppdatering kördes eller ta reda på när nästa uppdatering sker.

1. Logga in på Tableau Cloud och gå till datakällan.
2. Klicka på fliken Extraktuppdateringar på sidan Datakälla.
3. Titta i kolumnerna Senast uppdaterad och Nästa uppdatering bredvid schemat.

## Ta bort ett uppdateringsschema

1. Logga in till Tableau Cloud och gå till den datakälla vars uppdateringsschema du vill ta bort.
2. Klicka på fliken Extraktuppdateringar på sidan Datakälla.
3. Markera kryssrutan bredvid det schema som du vill ta bort och välj Åtgärder > Ta bort.