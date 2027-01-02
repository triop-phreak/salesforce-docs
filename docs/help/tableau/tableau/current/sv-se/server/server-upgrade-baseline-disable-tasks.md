---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27b6cc41cc3b644219bd4e3ad9a9656279b302ebc152e06832ed19fa2a0ccf42
title: Serveruppgradering – inaktivera schemalagda uppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03ac85b717b15193f3dcdcca95ff6bfd7be43df2a77c39369be7d241f7ab38b3
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – inaktivera schemalagda uppgifter

**Viktigt:** Vi rekommenderar starkt att du inaktiverar schemalagda uppgifter innan du utför en uppgradering. Detta omfattar alla uppdateringar av datainnehåll och bör göras innan du skapar säkerhetskopian före uppgraderingen. Detta kan kräva att du inaktiverar jobb som utlöses utanför Tableau Server, till exempel de som initieras via REST API-baserade extraktuppdateringar eller med tabcmd.

Gå igenom följande procedur för att inaktivera alla schemalagda extraktuppdateringar, flöden och prenumerationer.

1. [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server/sv-se/sign_in_server_admin.htm) som administratör för Tableau Server.
2. Gå till sidan för serveromfattande scheman:
    
    - Klicka på sidan Scheman i den vänstra rutan på en Tableau-server där det bara finns en plats (standard).
    - På en Tableau Server med mer än en webbplats klickar du på Hantera alla webbplatser på listrutemenyn uppe till vänster i rutan och klickar sedan på Scheman.
3. Klicka på Markera alla på sidan Scheman.
4. Välj Inaktivera på menyn Åtgärder och klicka sedan på Inaktivera i den ruta som visas.

Fortsätt till: [Uppgradera en enskild server -- Kör installationsprogrammet](https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-singlenode-setup.htm) eller [Uppgradering av flera noder – Kör installationsprogrammet](https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-multinode-setup.htm)