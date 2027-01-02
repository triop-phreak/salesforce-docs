---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c5693e9ea62bd351729221ad595f8ca4dd80ffe0bd02118f654b9902d879b38
title: Automatisera uppdateringsuppgifter
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/extract_refresh.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6422fd04bd6ddb15fd32d30b6102fbb2775dea44640e312376e9f87527744e1b
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Automatisera uppdateringsuppgifter

Du kan koppla extraktuppdateringsuppgifter till scheman i Tableau Server för att automatisera uppdateringsutdrag. Du kan också automatisera extraktuppdateringar med tabcmd, ett kommandoradsverktyg som du kan ladda ner och använda med Tableau Server. Mer specifikt kan du använda kommandot `refreshextracts` i kombination med andra kommandon i ditt eget skript. Exempel:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Obs!** När en extraktuppdatering utförs av extrakt som skapats i Tableau 10.4 eller tidigare (dvs. ett .tde-extrakt) uppgraderas extraktet automatiskt till ett .hyper-extrakt. Även om det finns många fördelar med att uppgradera till ett .hyper-extrakt kan användarna inte öppna extraktet med tidigare versioner av Tableau Desktop. Mer information finns i [Extraktuppgradering till .hyper-format](https://help.tableau.com/v0.0/server/sv-se/extracting_upgrade.htm). 

## Anmärkningar

- Delintervallet omvandlas automatiskt till UTC. I miljöer med andra tidszoner än UTC kan du omvandla delintervallet med UTC som utgångspunkt.

Information om nerladdning av tabcmd-verktyget finns i [tabcmd](https://help.tableau.com/v0.0/server/sv-se/tabcmd.htm).