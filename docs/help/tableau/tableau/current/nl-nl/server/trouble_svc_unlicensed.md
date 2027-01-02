---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99d2ac49f90936b8ddd1f4e204c363b592e4a94a1618606b88f5e764e9e23bda
title: Een niet-gelicentieerd Server-proces afhandelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6c5e21e2b7c343a8f2b158c03a739b46aac86b5d019d4df727f2a40e8459f60
description: Handle an unlicensed server process on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een niet-gelicentieerd Server-proces afhandelen

Er zijn verschillende statusindicatoren op de Tableau Server-statuspagina waarmee u de status van Tableau Server-processen kunt begrijpen. Een oranje statusvak, 'Zonder licentie', geeft aan dat een van de serverprocessen de licentiegegevens van Tableau Server niet kan ophalen.

In de onderstaande afbeelding is een van de VizQL-processen niet gelicentieerd:

![Een tabel die de huidige status van Tableau Server-processen weergeeft.](/tableau/current/nl-nl/server/nl-nl/Img/server_status_orange.png)

Er kunnen verschillende redenen zijn waarom een proces geen toegang heeft tot licentiegegevens. Er kunnen bijvoorbeeld netwerkproblemen zijn waardoor een proces dat op een extra knooppunt wordt uitgevoerd, niet kan communiceren met de licentieservice op het eerste knooppunt. Of het kan zijn dat het niet-gelicentieerde proces meer verzoeken ontvangt dan het op een bepaald moment kan verwerken en het licentieverzoek niet kan verwerken. De impact op gebruikers hangt af van welk proces zijn licentie niet kan bevestigen en of er andere instanties van het proces op een van de serverknooppunten aanwezig zijn. In het geval van het hierboven genoemde niet-gelicentieerde VizQL-proces kunnen sommige gebruikers mogelijk toegang krijgen tot weergaven, terwijl anderen dat niet kunnen.

Om het probleem op te lossen, [stopt](https://help.tableau.com/current/server/nl-nl/cli_stop_tsm.htm#stop) en [start](https://help.tableau.com/current/server/nl-nl/cli_start_tsm.htm#start) u Tableau Server.