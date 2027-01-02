---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88608fdc227d03f5941ed3bc7321824d393094aa3459bfca6d928c526c59f59a
title: "Steg 3: Skapa scheman för flödesuppgifter"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e21cfce9f28a56474530d4f1eb5055868f352dd355578cce6f85117779542efe
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 3: Skapa scheman för flödesuppgifter

## Skapa ett nytt schema:

1. På fliken **Scheman** klickar du på **Nytt schema**.
    
    ![Fliken Scheman i Tableau Server eller Tableau Cloud, med knappen Nytt schema.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_schedules.png)
2. Ange följande information i dialogrutan **Nytt schema** och klicka på **Skapa**.
    
    - **Namn:** Ange ett beskrivande namn på schemat. Vanligtvis innehåller detta en beskrivning av schemafrekvensen.
    - **Typ**: Välj flöde som typ av uppgift.
    - **Prioritet:** Du kan definiera en standardprioritet från 1 till 100, där 1 är den högsta prioriteten. Detta värde kommer att tilldelas uppgifterna som standard. Om två uppgifter väntar i kön körs den med högre prioritet först. Om det inte finns någon tilldelad uppgiftsprioritet får de 0 som standard, vilket är den högsta prioriteten. Det är bara administratörer som kan ändra uppgiftsprioriteten. Mer information finns i [Hur schemalagda serverjobb prioriteras](https://help.tableau.com/current/server/sv-se/task_prioritization.htm).
    - **Körning:** Välj om ett schema ska köras parallellt eller seriellt. Scheman som körs parallellt körs i alla tillgängliga bakgrundsprocessor-processer så att de kan slutföras snabbare.
    - Länkade uppgifter (version 2021.3 och senare): Markera kryssrutan om schemat kan användas för att schemalägga flöden för att köras efter varandra. Länkade uppgifter kräver en parallell körningsmetod.
        
        Från och med version 2022.1 aktiveras det här alternativet som standard. I tidigare versioner måste serveradministratören först aktivera länkade aktiviteter för servern innan du kan konfigurera scheman för att stödja länkade aktiviteter. Mer information finns i [Steg 2: Konfigurera flödesinställningar för din Tableau Server](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_configure_server_site_settings.htm).
    - **Frekvens:** Du kan definiera ett schema per timme, dag, vecka eller månad.
        
        ![Dialogrutan Skapa schema i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_new_schedule.png)

## Nästa steg

[Steg 4: Godkännandelista med in- och utdataplatser](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_configure_network_shares.htm)

### Vem kan göra detta?

Tableau Server-administratörer kan skapa och ändra scheman. Scheman skapas på servernivå och tillämpas på alla platser på en server.