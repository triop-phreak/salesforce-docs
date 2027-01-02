---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 730212b88d20a17923c18ab156a9850b0019c437e2e2fbca334dc3f3bebdafa4
title: Data vernieuwen volgens een planning
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/schedule_add.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8ac628845638a6c11539fcf36eece9d10e23b6c16e0e81b0e119f111f4e0877
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data vernieuwen volgens een planning

U kunt vernieuwingstaken plannen voor gepubliceerde geëxtraheerde databronnen en gepubliceerde werkmappen die verbinding maken met extracten.Nieuwe planningen kunnen door Tableau Server-beheerders worden gemaakt op de pagina Planningen.Zie [Een planning maken of wijzigen](https://help.tableau.com/v0.0/server/nl-nl/schedule_manage_create.htm) voor meer informatie.

Zie [](https://help.tableau.com/current/prep/nl-nl/prep_conductor_schedule_flow_task.htm)[Flowtaken plannen](https://help.tableau.com/v0.0/server/nl-nl/prep_conductor_schedule_flow_task.htm) voor informatie over het vernieuwen van flowuitvoer.

Om onnodige geplande vernieuwingen te voorkomen, kunt u overwegen om gebruikers de machtiging te geven om een extract op aanvraag te vernieuwen.Zie [Extracten vernieuwen](https://help.tableau.com/current/server/nl-nl/permissions_capabilities.htm) voor werkmappen of databronnen voor meer informatie.

1. Wanneer u bent aangemeld bij Tableau Server, selecteert u Verkennen in het linkernavigatiedeelvenster en selecteert u vervolgens, afhankelijk van het type inhoud dat u wilt vernieuwen, Alle werkmappen of Alle databronnen in het vervolgkeuzemenu.
2. Schakel het selectievakje in voor de werkmap of databron die u wilt vernieuwen en selecteer vervolgens Acties > Extracten vernieuwen.
3. Selecteer in het dialoogvenster Extracten maken het tabblad Aanbevolen en voer de volgende stappen uit:
    
    1. Selecteer de gewenste planning.
    2. Geef, indien beschikbaar, aan of u een volledige of incrementele vernieuwing wilt.
        
        Standaard wordt een volledige vernieuwing uitgevoerd.Incrementele vernieuwing is alleen beschikbaar als u dit in Tableau Desktop of Webauthoring in Tableau Server hebt geconfigureerd voordat u het extract publiceerde.Zie [Extracten vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm) in Tableau Help voor meer informatie.
    3. Klik op de knop Vernieuwing inplannen.
        
        ![Een dialoogvenster voor het plannen van extractvernieuwingen.](/tableau/next/nl-nl/server/nl-nl/Img/schedule_add1.png)