---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29ad6d4388919ea3f0594a68bae163d62b275d89b620b4988d5b8833da8acf8e
title: Serveruppgradering – inaktivera schemalagda uppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1380b37fac974b9fc79d862bea2f892b878f03f41f7dc4ec0787172dc9e0efb5
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – inaktivera schemalagda uppgifter

**Viktigt:** Vi rekommenderar starkt att du inaktiverar schemalagda uppgifter innan du utför en uppgradering. Detta omfattar alla uppdateringar av datainnehåll och bör göras innan du skapar säkerhetskopian före uppgraderingen. Detta kan kräva att du inaktiverar jobb som utlöses utanför Tableau Server, till exempel de som initieras via REST API-baserade extraktuppdateringar eller med tabcmd.

Gå igenom följande procedur för att inaktivera alla schemalagda extraktuppdateringar, flöden och prenumerationer.

1. [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server-linux/sv-se/sign_in_server_admin.htm) som administratör för Tableau Server.
2. Gå till sidan för serveromfattande scheman:
    
    - Klicka på sidan Scheman i den vänstra rutan på en Tableau-server där det bara finns en plats (standard).
    - På en Tableau Server med mer än en webbplats klickar du på Hantera alla webbplatser på listrutemenyn uppe till vänster i rutan och klickar sedan på Scheman.
3. Klicka på Markera alla på sidan Scheman.
4. Välj Inaktivera på menyn Åtgärder och klicka sedan på Inaktivera i den ruta som visas.

Fortsätt till: [Uppgradera en enskild server -- Kör installationsprogrammet](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-baseline-singlenode-setup.htm) eller [Uppgradering av flera noder – Kör installationsprogrammet](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-baseline-multinode-setup.htm)