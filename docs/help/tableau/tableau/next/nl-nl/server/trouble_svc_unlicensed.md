---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f031cf810fd6045fd3f6429a639a61762410e2ad4b58b018d9d8226136b5edf4
title: Een niet-gelicentieerd Server-proces afhandelen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 591f02fe5c2032f82ed55327542d34b95591bdcd6a0c4ccfec9292cd58020b38
description: Handle an unlicensed server process on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een niet-gelicentieerd Server-proces afhandelen

Er zijn verschillende statusindicatoren op de Tableau Server-statuspagina waarmee u de status van Tableau Server-processen kunt begrijpen. Een oranje statusvak, 'Zonder licentie', geeft aan dat een van de serverprocessen de licentiegegevens van Tableau Server niet kan ophalen.

In de onderstaande afbeelding is een van de VizQL-processen niet gelicentieerd:

![Een tabel die de huidige status van Tableau Server-processen weergeeft.](/tableau/next/nl-nl/server/nl-nl/Img/server_status_orange.png)

Er kunnen verschillende redenen zijn waarom een proces geen toegang heeft tot licentiegegevens. Er kunnen bijvoorbeeld netwerkproblemen zijn waardoor een proces dat op een extra knooppunt wordt uitgevoerd, niet kan communiceren met de licentieservice op het eerste knooppunt. Of het kan zijn dat het niet-gelicentieerde proces meer verzoeken ontvangt dan het op een bepaald moment kan verwerken en het licentieverzoek niet kan verwerken. De impact op gebruikers hangt af van welk proces zijn licentie niet kan bevestigen en of er andere instanties van het proces op een van de serverknooppunten aanwezig zijn. In het geval van het hierboven genoemde niet-gelicentieerde VizQL-proces kunnen sommige gebruikers mogelijk toegang krijgen tot weergaven, terwijl anderen dat niet kunnen.

Om het probleem op te lossen, [stopt](https://help.tableau.com/v0.0/server/nl-nl/cli_stop_tsm.htm#stop) en [start](https://help.tableau.com/v0.0/server/nl-nl/cli_start_tsm.htm#start) u Tableau Server.