---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df65996a32a25e4e6b178681810eaeefb49f0e8439b8e7353766f5ce3ae56994
title: Underhålla en distribuerad miljö
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/distrib_maint.md
canonical_url: https://help.tableau.com/current/server/sv-se/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 313f1e2311ff8dc461ff3089a9eb7ff69580f78dc58ad42d3e9233ca4aca3521
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Hoppa till huvudinnehåll](#main-content)

# Underhålla en distribuerad miljö

När du har konfigurerat en initial nod och en eller flera ytterligare noder för en distribuerad installation kan du genomföra alla efterföljande konfigurationer och uppdateringar från den initiala noden med TSM CLI, eller från en dator med en webbläsare och TSM-webbgränssnittet.

När du installerar ytterligare noder läggs de till efter datornamn. Om datornamnet på en nod ändras måste du ta bort och installera om noden. Mer information om hur du tar bort en nod finns i [Ta bort en nod](https://help.tableau.com/current/server/sv-se/distrib_worker_remove.htm).

Du kan övervaka statusen för Tableau Server-klustret på sidan TSM-status. Mer information finns i [Visa serverprocesstatus](https://help.tableau.com/current/server/sv-se/service_viewstatus.htm).

Ytterligare åtgärder som du kan behöva för att underhålla den distribuerade miljön:

## Andra artiklar i det här avsnittet