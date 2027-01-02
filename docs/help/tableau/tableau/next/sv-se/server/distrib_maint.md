---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed38feaddb378f66325ca1756b191e92f810eec6e423a8eda6b6240f6e91eca3
title: Underhålla en distribuerad miljö
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6c4f9db0170b1eba30ddb4a67ad8121444cd10e139665b3ff85832d58d96eba
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Hoppa till huvudinnehåll](#main-content)

# Underhålla en distribuerad miljö

När du har konfigurerat en initial nod och en eller flera ytterligare noder för en distribuerad installation kan du genomföra alla efterföljande konfigurationer och uppdateringar från den initiala noden med TSM CLI, eller från en dator med en webbläsare och TSM-webbgränssnittet.

När du installerar ytterligare noder läggs de till efter datornamn. Om datornamnet på en nod ändras måste du ta bort och installera om noden. Mer information om hur du tar bort en nod finns i [Ta bort en nod](https://help.tableau.com/v0.0/server/sv-se/distrib_worker_remove.htm).

Du kan övervaka statusen för Tableau Server-klustret på sidan TSM-status. Mer information finns i [Visa serverprocesstatus](https://help.tableau.com/v0.0/server/sv-se/service_viewstatus.htm).

Ytterligare åtgärder som du kan behöva för att underhålla den distribuerade miljön:

## Andra artiklar i det här avsnittet