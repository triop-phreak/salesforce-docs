---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 667d0b155249660ce6dfb5a25d82ab4ff15c3f1e1a5fc9d5161ce70cba190906
title: Data vernieuwen volgens een planning
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da462149b959327f6095a48c25628c52ac535b0dde99bffdc76d4629fc7d6b9c
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data vernieuwen volgens een planning

U kunt vernieuwingstaken plannen voor gepubliceerde geëxtraheerde databronnen en gepubliceerde werkmappen die verbinding maken met extracten.Nieuwe planningen kunnen door Tableau Server-beheerders worden gemaakt op de pagina Planningen.Zie [Een planning maken of wijzigen](https://help.tableau.com/current/server-linux/nl-nl/schedule_manage_create.htm) voor meer informatie.

Zie [](https://help.tableau.com/current/prep/nl-nl/prep_conductor_schedule_flow_task.htm)[Flowtaken plannen](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_schedule_flow_task.htm) voor informatie over het vernieuwen van flowuitvoer.

Om onnodige geplande vernieuwingen te voorkomen, kunt u overwegen om gebruikers de machtiging te geven om een extract op aanvraag te vernieuwen.Zie [Extracten vernieuwen](https://help.tableau.com/current/server/nl-nl/permissions_capabilities.htm) voor werkmappen of databronnen voor meer informatie.

1. Wanneer u bent aangemeld bij Tableau Server, selecteert u Verkennen in het linkernavigatiedeelvenster en selecteert u vervolgens, afhankelijk van het type inhoud dat u wilt vernieuwen, Alle werkmappen of Alle databronnen in het vervolgkeuzemenu.
2. Schakel het selectievakje in voor de werkmap of databron die u wilt vernieuwen en selecteer vervolgens Acties > Extracten vernieuwen.
3. Selecteer in het dialoogvenster Extracten maken het tabblad Aanbevolen en voer de volgende stappen uit:
    
    1. Selecteer de gewenste planning.
    2. Geef, indien beschikbaar, aan of u een volledige of incrementele vernieuwing wilt.
        
        Standaard wordt een volledige vernieuwing uitgevoerd.Incrementele vernieuwing is alleen beschikbaar als u dit in Tableau Desktop of Webauthoring in Tableau Server hebt geconfigureerd voordat u het extract publiceerde.Zie [Extracten vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm) in Tableau Help voor meer informatie.
    3. Klik op de knop Vernieuwing inplannen.
        
        ![Een dialoogvenster voor het plannen van extractvernieuwingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/schedule_add1.png)