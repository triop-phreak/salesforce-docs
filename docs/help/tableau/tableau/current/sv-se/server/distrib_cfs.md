---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc8783e9531639242af67ff372087f6439deec74f82fc9e944ce1d31e3731d13
title: Konfigurera klientfiltjänsten
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/distrib_cfs.md
canonical_url: https://help.tableau.com/current/server/sv-se/distrib_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c2b4fd512d7d77514aed81188651040fb3249a7b948f969177d64ae28822889
description: Configure the Client File Service on additional nodes to manage shared files in a cluster.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera klientfiltjänsten

Klientfiltjänsten (CFS) hanterar de flesta delade filerna i ett kluster med flera noder. Till exempel autentiseringsrelaterade certifikat, nycklar och filer (OpenID, ömsesidig SSL, SAML och Kerberos) och anpassningsfiler hanteras av CFS.

En instans av CFS finns konfigurerad på den inledande noden när du först installerar Tableau Services Manager (TSM) och Tableau Server. Du kan och bör konfigurera ytterligare instanser på andra noder.

Om en nod, i ett kluster, kör din enda instans av CFS och misslyckas, förloras alla filer som hanteras av CFS. Du måste då fylla på CFS för dessa filer genom att importera certifikat och anpassade bilder på nytt samt göra eventuella relaterade konfigurationsändringar.En lista med filer som hanteras av klientfiltjänsten (CFS) finns i [Klientfiltjänst (CFS) för Tableau Server](https://help.tableau.com/current/server/sv-se/server_process_cfs.htm).

Ha dessa begränsningar och rekommendationer i åtanke:

- Det måste finnas minst en instans av CFS för varje Tableau Server-installation. Du kan inte ta bort alla instanser av CFS.
- Vi rekommenderar att du inte konfigurerar mer än en instans på en nod. Ytterligare instanser ger inga fördelar utan slösar bara på resurser.
- Vi rekommenderar att du konfigurerar en CFS-instans på varje nod där du distribuerar Coordination Service. På så sätt får du redundans och kan skydda Tableau Server mot oväntade fel om en nod skulle misslyckas.

Den här artikeln förklarar hur du lägger till eller tar bort en instans av CFS. Du kan inte konfigurera CFS från webbgränssnittet. Du måste använda CLI om du vill lägga till eller ta bort CFS. Proceduren är samma som du använder för att lägga till en process till en nod.

## Konfigurera CFS på ytterligare noder

1. Öppna en kommandotolk som administratör på den initiala noden.
2. Leta upp nod-ID för den nod du lägger till CFS till:
    
    `tsm topology list-nodes -v`
3. Lägg till CFS till noden genom att specificera noden, processen och en enskild instans.
    
    Till exempel lägger följande kommando till en CFS-instans till node2:
    
    `tsm topology set-process -n node2 -pr clientfileservice -c 1`
    
    Om du försöker lägga till en CFS-instans till en nod som redan har konfigurerats med CFS får du ett felmeddelande om att det redan finns en instans på den noden.
    
    Du lägger till CFS till fler noder genom att upprepa det här steget för varje nod.
4. Använd ändringarna:
    
    `tsm pending-changes apply`