---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27e66fee65bb396605ba3397c96795316a7b9ad8b408d853bd423ad1fedf847d
title: Job Miniaturen upgraden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_backgrounder_upgrade_thumbnails.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_backgrounder_upgrade_thumbnails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b3ba8f9d46f1fc93b750c7ec0ddd95fd275b0728d2468afbe123ce50969e3ab
description: Understand the Upgrade Thumbnails backgrounder job that refreshes higher-resolution thumbnails after upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Job Miniaturen upgraden

In Tableau Server versie 2019.1 en hoger gebruiken werkmappen en weergaven miniaturen met een hogere resolutie. Wanneer u een upgrade uitvoert naar Tableau Server versie 2019.1 of hoger, voert de Backgrounder de job Miniaturen upgraden in de wachtrij plaatsen en de job Miniaturen upgraden uit, waarmee miniaturen worden vernieuwd voor alle weergaven die sinds Tableau-versie 2018.2 niet zijn bewerkt of gepubliceerd en deze worden geconverteerd van miniatuurafbeeldingen met een lage resolutie (192 x 192 pixels) naar miniatuurafbeeldingen met hoge resolutie (300 x 300 pixels), zoals weergegeven in de onderstaande afbeelding.

**Opmerking:** vanaf Tableau Server-versie 2020.2 en hoger is de job Miniaturen upgraden standaard uitgeschakeld. Serverbeheerders kunnen tabcmd gebruiken om de job Miniaturen upgraden uit te voeren. Zie [upgradethumbnails](https://help.tableau.com/current/server-linux/nl-nl/tabcmd_cmd.htm#upgradethumbnails) voor meer informatie.

![Een heatmap van verschillende gezondheidsindicatoren per land.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_backgrounder_upgrade_thumnails.png)

Wanneer de taak Miniaturen upgraden de miniatuurafbeeldingen vernieuwt, wordt de wijzigingsdatum van de weergave gewijzigd zodat deze overeenkomt met de updatedatum van de miniatuur. De job Miniaturen upgraden wijzigt de wijzigingsdatum van werkmappen niet wanneer de miniaturen van de ingesloten weergave worden bijgewerkt.

Afhankelijk van het aantal werkmappen dat u hebt, kan de job Miniaturen upgraden enkele minuten tot enkele uren duren. Mogelijk merkt u dat het CPU-gebruik op Backgrounder-knooppunten hoger is dan normaal gedurende de tijd dat de job Miniaturen upgraden wordt uitgevoerd. Het kan u ook opvallen dat miniatuurafbeeldingen tot een week na de upgrade naar Tableau Server 2019.1 of hoger in lage resolutie kunnen verschijnen, terwijl de job Miniaturen upgraden alle miniatuurafbeeldingen verwerkt die in uw werkmappen worden gebruikt. We raden u aan te wachten tot de job Miniaturen upgraden is voltooid voordat u een back-up van Tableau Server maakt.

Na de eerste uitvoering van de job Miniaturen upgraden wordt deze volgens een vooraf gedefinieerd wekelijks schema uitgevoerd. De job Miniaturen upgraden wordt met de laagste prioriteit uitgevoerd en maakt één taak per werkmap in de tabel background\_jobs om miniaturen met een lage resolutie te upgraden. Miniaturen met een lage resolutie die door Tableau Desktop\-versie 2018.3 en lager naar Tableau Server zijn gepubliceerd, worden elke week automatisch opgeschoond wanneer de job Miniaturen upgraden wordt uitgevoerd.

## Problemen oplossen

U kunt de status van de job Miniaturen upgraden controleren met behulp van de [beheerweergave Achtergrondtaken voor niet-extracten](https://help.tableau.com/current/server-linux/nl-nl/adminview_backgrnd_nonextract.htm). De job Miniaturen upgraden kan de status Gelukt of Fout weergeven.

De job Miniaturen upgraden is mislukt of deze is voltooid maar sommige miniaturen hebben nog steeds een lage resolutie.

De job Miniaturen upgraden kan een foutstatus weergeven als uw referenties onjuist zijn. In dat geval worden de miniaturen van de werkmap nog steeds weergegeven in een vage, lage resolutie (192 x 192 pixels). Werk uw referenties bij en de job Miniaturen upgraden zal de miniaturen van de werkmap bijwerken de volgende keer dat deze wordt uitgevoerd.