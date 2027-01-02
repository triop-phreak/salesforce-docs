---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99e431635e5928a9a16eadf8a72b6e2e2bad9563285c892baa3f34e38fe08e53
title: Så här fungerar Tableau Server-uppgraderingar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 542a60f85a4cb2b90d4e0bb3b0abfe4cd3e3c3137608be81ffafbf8fbbf1a721
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[Hoppa till huvudinnehåll](#main-content)

# Så här fungerar Tableau Server-uppgraderingar

När du uppgraderar från Tableau Server 2018.2 eller senare så vill du inte avinstallera föregående version. Uppgraderingsprocessen är utformad för att installera en ny version sida vid sida med din befintliga version och därefter växla från den tidigare versionen till den nya.

När du gör en TSM-till-TSM-uppgradering (version 2018.2.x till en senare version) måste du lämna din befintliga version vara kvar och köras till strax innan du uppgraderar med uppgraderingsskriptet. Du kan inte uppgradera om du avinstallerar den befintliga versionen före uppgradering. Detta minskar stilleståndstiden för dina slutanvändare eftersom du installerar den nya versionen medan den befintliga versionen körs. Den enda gången servern inte körs är under perioden uppgraderingsskriptet uppgraderas till den nya versionen.

Efter att du installerat den nya versionen och uppgraderat så kan du avinstallera den tidigare versionen när du vill. Du kan lämna den äldre versionen installerad men en anledning att avinstallera är att frigöra diskutrymme som används av filer som är specifika för den äldre versionen. En förklaring av skillnaden mellan att avinstallera Tableau Server och att fullständigt ta bort alla aspekt av Tableau Server finns i [Avinstallera Tableau Server](https://help.tableau.com/current/server/sv-se/uninstall_server.htm).

Uppgradering av Tableau Server kräver att du stoppar och startar om servern som en del i uppgraderingsprocessen. Under stopp/omstart kommer Tableau Server inte att vara tillgänglig.