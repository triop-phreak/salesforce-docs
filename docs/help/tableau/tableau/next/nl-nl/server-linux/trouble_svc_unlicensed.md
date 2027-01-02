---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8ea0c24add5e9f1f97934db47176772ccd01ceccdd2373299bf8a07616a98bb
title: Een niet-gelicentieerd Server-proces afhandelen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94a75871dc6f90303b17363feff5f5b951ecdb65d7f211aacf10a506069c437b
description: Handle an unlicensed server process on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een niet-gelicentieerd Server-proces afhandelen

Er zijn verschillende statusindicatoren op de Tableau Server-statuspagina waarmee u de status van Tableau Server-processen kunt begrijpen. Een oranje statusvak, 'Zonder licentie', geeft aan dat een van de serverprocessen de licentiegegevens van Tableau Server niet kan ophalen.

In de onderstaande afbeelding is een van de VizQL-processen niet gelicentieerd:

![Een tabel die de huidige status van Tableau Server-processen weergeeft.](/tableau/next/nl-nl/server-linux/nl-nl/Img/server_status_orange.png)

Er kunnen verschillende redenen zijn waarom een proces geen toegang heeft tot licentiegegevens. Er kunnen bijvoorbeeld netwerkproblemen zijn waardoor een proces dat op een extra knooppunt wordt uitgevoerd, niet kan communiceren met de licentieservice op het eerste knooppunt. Of het kan zijn dat het niet-gelicentieerde proces meer verzoeken ontvangt dan het op een bepaald moment kan verwerken en het licentieverzoek niet kan verwerken. De impact op gebruikers hangt af van welk proces zijn licentie niet kan bevestigen en of er andere instanties van het proces op een van de serverknooppunten aanwezig zijn. In het geval van het hierboven genoemde niet-gelicentieerde VizQL-proces kunnen sommige gebruikers mogelijk toegang krijgen tot weergaven, terwijl anderen dat niet kunnen.

Om het probleem op te lossen, [stopt](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_stop_tsm.htm#stop) en [start](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_start_tsm.htm#start) u Tableau Server.