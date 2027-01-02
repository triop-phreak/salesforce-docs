---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bbb2ece444d944fb3e07ac8b38593c0aea3acd27057c85e55790784dbfd5ae9
title: Hantera uppgifter
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/task.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d95f895848e8399fd44842a020a0127fb0b8d25ec30749619561edc6193c378
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera uppgifter

Administratörer kan ändra prioritet för schemalagda extraktuppdateringar i förhållande till andra serveruppgifter, uppdatera utdrag manuellt eller ta bort deras scheman. De kan även ändra prioriteten för flödesscheman.

## Hantera uppdateringsuppgifter

1. Logga in på platsen som har de scheman du vill hantera och klicka sedan på Uppgifter.
2. Välj en eller flera schemalagda extraktuppdateringar.
3. Gör något av följande på menyn Åtgärder:
    
    - Välj Ändra schema och välj ett nytt schema från listan.
    - Välj Kör nu för att uppdatera manuellt.
        
        **OBS!** Om ett extrakt inte har en schemalagd uppdatering kan du begära att uppdatera den på sidan Dataanslutningar.
    - Välj Ändra prioritet och ange ett nummer mellan 1 och 100 för att flytta extraktet uppåt eller nedåt i prioritetslistan.
        
        ![En dialogruta för att ändra prioritet för en vald extraktuppdatering.](/tableau/next/sv-se/server/sv-se/Img/sched5.png)
    - Välj Ta bort för att helt ta bort schemat för de valda datakällorna.

## Hantera flödesuppgifter

Administratörer kan ändra frekvensen för ett flödesschema, ändra prioriteten och redigera ett schema för ett flöde eller köra flödet manuellt, allt från sidan Uppgifter.

1. Logga in på platsen som har de scheman du vill hantera och klicka sedan på Uppgifter.
2. Välj ett eller flera flöden som du vill hantera på fliken Flöde.
3. Gör något av följande på menyn Åtgärder:
    
    - Välj Kör nu för att köra flödena manuellt.
    - Välj Redigera uppgift för att redigera flödesuppgiften.
    - Välj Ändra schema, välj ett nytt schema i listan och välj sedan Ändra frekvens.
    - Välj Ändra prioritet och ange ett nummer mellan 1 och 100 för att flytta flödeskörningen uppåt eller nedåt i prioritetslistan.
        
        ![Dialogrutan Ändra prioritet.](/tableau/next/sv-se/server/sv-se/Img/prep_schedule_tasks_change_priority.png)
    - Välj Ta bort för att ta bort schemat helt för de valda flödena.

## Se även

[Aktivera schemaläggning och felmeddelanden för uppdatering av extrakt](https://help.tableau.com/v0.0/server/sv-se/schedule_enable.htm)