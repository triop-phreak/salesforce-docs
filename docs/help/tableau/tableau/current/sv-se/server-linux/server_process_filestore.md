---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1500cbd7f2bf2b442e4c427ddfc147eb6786d587e2ffc3b687c7fe9e6d66f09f
title: Fillagring för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7410419ae57c1c26164ce887660db9e64f8ac68fb0ebf4d8d761e46e240d3f43
description: Understand the Tableau Server File Store process for storing extracts.
---
[Hoppa till huvudinnehåll](#main-content)

# Fillagring för Tableau Server

I det här avsnittet beskrivs processen Fillagring när den har konfigurerats att köras lokalt i Tableau Server. Observera dock att Fillagring kan köras både lokalt och externt med Tableau Server. Mer information om extern fillagring med Tableau Server finns i [Extern fillagring på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage.htm).

Tableau Server-processen File Store kontrollerar lagringen av extrakt. När Fillagring har installerats installeras även en instans av Data Engine om noden inte redan har en instans av datamotorn. I högtillgängliga miljöer ser File Store till att extrakt synkroniserasmed andra fillagernoder så att de är tillgängliga om en fillagringsnod slutar köras.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen File Store visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapats av processen File Store finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Stängningskommandot

Dom du vill eller behöver ta bort en fillagerinstans måste du först stänga ner fillagret med kommandot `tsm topology filestore decommission` . Om du inte stänger ner fillagret innan du försöker ta bort det kommer du att se ett meddelande om detta. Stängning försätter fillagerinstansen i skrivskyddat läge och kopierar alla unika data i instansen till andra fillager i klustret. Medan en fillagerinstans stängs ner visas detta på statussidan. När allt unikt innehåll har kopierats till andra fillagernoder visas den nedstängda noden som redo att tas bort.

### Stänga fillager när det ligger på samma plats som administrationsstyrenheten

Tableau-säkerhetskopiering går snabbast när en instans av fillagret finns på samma nod som TSM-administrationsstyrenheten. Om du tar bort en instans av fillagret som ligger på samma plats som styrenheten får du en varning om hur prestandan för säkerhetskopieringar påverkas.