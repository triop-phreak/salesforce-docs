---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac4209df137c338c683c0e6b72989d72a90583c6b3ad5a7df4ce971d8d3ffd67
title: Schemalägg extraktuppdateringar för en virtuell anslutning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/online/sv-se/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 338a8c3997ef81efe5ee70c6602ffcabaa61deedc22be4c0676a1dcded88c39d
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Schemalägg extraktuppdateringar för en virtuell anslutning

En av fördelarna med virtuella anslutningar är att du kan återanvända samma extrakt flera gånger, minska dataspridningen och ta bort överflödiga extraktuppdateringar. För att säkerställa att allt innehåll som använder en virtuell anslutning har uppdaterade extrakt kan du skapa ett uppdateringsschema för extraktuppdatering gällande tabellerna i anslutningen efter att den har publicerats.

Du kan även schemalägga extraktuppdateringar av datakällor och arbetsböcker som använder virtuella anslutningar. Se [Schemalägg uppdateringar i Tableau Cloud](https://help.tableau.com/current/online/sv-se/schedule_add.htm) och [Uppdatera data med ett schema](https://help.tableau.com/current/server/sv-se/schedule_add.htm) (Tableau Server).

## Extrahera tabeller

Se [Extrahera tabelldata](https://help.tableau.com/current/online/sv-se/dm_vconn_create_conn.htm#vconn_extract_table_data).

## Schemalägg extraktuppdateringar på Tableau Cloud

1. Gå till sidan virtuell anslutning. (Klicka på Virtuella anslutningar i listrutan, på Startsidan eller sidan Utforska, och välj sedan den virtuella anslutningen.)
2. Överst på sidan ska du se rubriken Data är extrakt. Om det står Data är live ska du uppdatera webbläsaren.
3. Välj fliken Schemalagda uppgifter och klicka på +Ny uppgift.
4. Dialogrutan Skapa schemalagd uppgift öppnas. Dialogrutan Skapa schemalagd uppgift ser annorlunda ut i Tableau Server och Tableau Cloud. Om du använder Tableau Server, se [Schemalägg extraktuppdateringar för en virtuell anslutning](https://help.tableau.com/current/server/sv-se/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-server) i produkthjälpen för Tableau Server.
5. Välj Uppdateringsfrekvens med hjälp av listrutorna för Upprepas, Varje och Klockan. Använd knapparna under På för att välja veckodagar.
6. I händelse av att flera tabeller använder extrakt väljer du Beroende eller Oberoende.
    - Beroende betyder att inget av extrakten kommer att uppdateras om en eller flera tabellers extraktuppdateringsjobb misslyckas.
    - Oberoende betyder att framgången eller misslyckandet med en tabells extraktjobb inte påverkas av att andra tabellers extrakt uppdateras eller inte.
7. Välj Uppdateringstyp. Du kan konfigurera typen av extrakt i redigeraren för virtuella anslutningar. Mer information finns i avsnittet Inkrementella extrakt på sidan [Skapa en virtuell anslutning](https://help.tableau.com/current/online/sv-se/dm_vconn_create_conn.htm#incremental-extract).
    - Fullständiga betyder att fullständiga extraktuppdateringsjobb kommer att köras på alla extrakt i den virtuella anslutningen, oavsett om de är konfigurerade för fullständig extraktuppdatering eller inkrementell extraktuppdatering.
    - Inkrementella betyder att inkrementella extraktuppdateringsjobb kommer att köras på alla inkrementella extrakt i den virtuella anslutningen. För alla andra extrakt i den virtuella anslutningen kommer fullständiga extraktuppdateringsjobb att köras.
8. Välj Lägg till eller redigera tabeller och välj de tabeller du vill uppdatera.
9. Välj OK.
10. Välj Tillämpa.
![](/tableau/current/sv-se/online/sv-se/Img/dm_vconn_online_extract_sched.png)

Virtuella anslutningar som ansluter till privata nätverksdata använder Tableau Bridge för att hålla data uppdaterade. Mer information finns i [Konfigurera och hantera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

## Tidsgräns för extraktuppdateringar

För att tidskrävande uppdateringsuppgifter inte ska lägga beslag på alla systemresurser eller hindra andra extrakt på platsen från att uppdateras finns det en tidsgräns på två timmar för extraktuppdateringar för virtuella anslutningar. Mer information om tidsgränsen för uppdateringsuppgifter och förslag på hur du kommer tillrätta med de här felen finns i [Tidsgräns för extraktuppdateringar](https://help.tableau.com/current/online/sv-se/schedule_add.htm#timeout). Från och med Tableau Cloud från juni 2024 och Tableau Server 2024.2 har virtuella anslutningar stöd för inkrementell uppdatering av tabellextrakt. Innan den versionen hade virtuella anslutningar bara stöd för fullständiga uppdateringar.

## Vem kan göra detta?

För att publicera en virtuell anslutning eller ange behörigheter måste du

- ha inloggningsuppgifter till den databas som den virtuella anslutningen ansluter till, samt
- vara server- eller platsadministratör eller Creator.

## Nästa steg

När du har schemalagt extraktuppdateringar för en virtuell anslutning kan du [Använda en virtuell anslutning](https://help.tableau.com/current/online/sv-se/dm_vconn_use.htm)