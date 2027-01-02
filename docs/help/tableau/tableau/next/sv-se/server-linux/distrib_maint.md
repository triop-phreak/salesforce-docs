---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aff4ad1a609b7abad1dcba26410673c2794a625d235cdf30d706516fb38c78a3
title: Underhålla en distribuerad miljö
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7bfe621786e142f9d901782c7bc38a08125fd4b2dff469adf5a4e79538dbbd8
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Hoppa till huvudinnehåll](#main-content)

# Underhålla en distribuerad miljö

När du har konfigurerat en initial nod och en eller flera ytterligare noder för en distribuerad installation kan du genomföra alla efterföljande konfigurationer och uppdateringar från den initiala noden med TSM CLI, eller från en dator med en webbläsare och TSM-webbgränssnittet.

När du installerar ytterligare noder läggs de till efter datornamn. Om datornamnet på en nod ändras måste du ta bort och installera om noden. Mer information om hur du tar bort en nod finns i [Ta bort en nod](https://help.tableau.com/v0.0/server-linux/sv-se/distrib_worker_remove.htm).

Du kan övervaka statusen för Tableau Server-klustret på sidan TSM-status. Mer information finns i [Visa serverprocesstatus](https://help.tableau.com/v0.0/server-linux/sv-se/service_viewstatus.htm).

Ytterligare åtgärder som du kan behöva för att underhålla den distribuerade miljön:

## Andra artiklar i det här avsnittet