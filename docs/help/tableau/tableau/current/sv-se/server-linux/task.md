---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 744c770bdc48c1cd70cee4639a6323c1e6ef8475f077d188b6fe12620d75c7c5
title: Hantera uppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/task.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70b7a9de58e413c339cb321a0c578d706325abcdb9880fe14018eab097a68679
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
        
        ![En dialogruta för att ändra prioritet för en vald extraktuppdatering.](/tableau/current/sv-se/server-linux/sv-se/Img/sched5.png)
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
        
        ![Dialogrutan Ändra prioritet.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_schedule_tasks_change_priority.png)
    - Välj Ta bort för att ta bort schemat helt för de valda flödena.

## Se även

[Aktivera schemaläggning och felmeddelanden för uppdatering av extrakt](https://help.tableau.com/current/server-linux/sv-se/schedule_enable.htm)