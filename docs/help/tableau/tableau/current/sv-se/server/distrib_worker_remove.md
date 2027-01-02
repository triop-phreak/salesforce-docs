---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 046d7ae79bcef0d2fd13eaa61f6a348dd17a832bd052567d077e6cb76f299835
title: Ta bort en nod
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/distrib_worker_remove.md
canonical_url: https://help.tableau.com/current/server/sv-se/distrib_worker_remove.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b73a375924ca32801c19e97081ac70b2a933d295a274cb19f92d3660999597f3
description: Remove an unneeded node from a Tableau Server installation to free resources.
---
[Hoppa till huvudinnehåll](#main-content)

# Ta bort en nod

Om installationen av Tableau Server innehåller en nod som du inte längre behöver kan du ta bort den för att förenkla installationen och frigöra maskinvaruresurserna på noden.

**Obs!** Om du har installerat en Tableau Resource Monitoring Tool\-agent på den här noden måste du ta bort den från Resource Monitoring Tool Master Server-miljön. Du hittar mer information i [Topologiändringar i Tableau Server](https://help.tableau.com/current/server/sv-se/rmt-tableau-server-topology-changes.htm).

## Förutsättningar för att ta bort en nod

Det finns förhandskrav som du måste uppfylla innan en nod kan tas bort från ditt Tableau Server-kluster. Om noden har en av flera begränsningar måste dessa åtgärdas innan du kan ta bort den. Begränsningarna inkluderar att bekräfta att noden har lagts till med minst en process, och att den inte inkluderar någon process som inte även är installerad på en annan nod.

Om någon av följande konfigurationsbegränsningar gäller måste åtgärder vidtas innan noden kan tas bort:

- Om noden precis har lagts till med hjälp av webbgränssnittet måste du tillämpa väntande ändringar innan den kan tas bort. Om du lade till noden med kommandoraden måste du konfigurera den med minst en process innan den kan tas bort.
- Om noden innehåller den enda instansen med lagringsplats måste du flytta lagringsplatsen till en annan nod. Se [Flytta processen för lagringsplatser](https://help.tableau.com/current/server/sv-se/distrib_rep_move.htm).
- Om noden kör den enda instansen av fillagringen måste du flytta den till en annan nod. Läs mer i [Flytta fillagringsprocessen](https://help.tableau.com/current/server/sv-se/distrib_de_move.htm).
- Om noden kör en instans av samordningstjänsten måste du driftsätta en ny som inte inkluderar noden. Se [Driftsätta en ensemble för samordningstjänst](https://help.tableau.com/current/server/sv-se/distrib_ha_zk.htm).
- Om noden kör av meddelandetjänsten måste du flytta den till en annan nod. Se [Flytta meddelandetjänstprocessen](https://help.tableau.com/current/server/sv-se/distrib_msg_svc_move.htm).

> [!IMPORTANT]
> 
> **Viktigt:** Använd inte skriptet `tableau-server-obliterate``.cmd` för att ta bort en nod. Ta först bort noden med TSM UI eller kommandot tsm topology remove-nodes. Detta lämnar resten av klustret i ett gott skick. Om du vid ett senare tillfälle vill lägga till noden i klustret igen kan du köra skriptet `tableau-server-obliterate``.cmd` på noden för att helt ta bort Tableau. Efter att Tableau har tagits bort från noden ska du starta om datorn och sedan lägga till noden igen med de vanliga stegen som används för att lägga till och konfigurera en nod. Se [Ta bort Tableau Server från datorn](https://help.tableau.com/current/server/sv-se/remove_tableau.htm) för mer information om hur du kör skriptet.

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850
    
    Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server/sv-se/sign_in_tsm.htm).
2. Klicka på fliken Konfiguration och klicka på Ta bort nod under noden du vill ta bort.
    
    ![Knappen för nodborttagning.](/tableau/current/sv-se/server/sv-se/Img/tsm-remove-node-btn.png)
    
    Ett meddelande visas om du inte kan ta bort noden på grund av en konfigurationsbegränsning (till exempel om noden har en fillagringsprocess som måste inaktiveras först). Gå igenom **kraven** ovan om du vill veta mer.
    
    **Obs!** Om du just har lagt till noden och inte har konfigurerat den måste du först tillämpa väntande ändringar innan du kan ta bort noden.
3. Klicka på Väntande ändringar längst upp till höger och Tillämpa ändringarna och starta om.

Använd kommandot `[tsm topology remove-nodes](https://help.tableau.com/current/server/sv-se/cli_topology_tsm.htm#TSMRemoveNodes)` för att ta bort en nod från ett kluster.

Om du vill ta bort en nod från ett kluster måste den ha konfigurerats med en process någon gång tidigare. Om du lade till en nod med CLI och vill ta bort den men har inte konfigurerat några processer måste du lägga till en process på den, köra kommandot `[tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply)` och därefter ta bort noden. Du kanske lägger till en instans av klusterstyrenheten i noden: `tsm topology set-process -n <nodeID> -pr clustercontroller -c 1`.

Om du tar bort en nod som du har lagt till med hjälp av webbanvändargränssnittet läggs klusterstyrenheten till automatiskt så att du inte behöver lägga till denna innan du tar bort noden.

1. Öppna en kommandotolk som administratör på den initiala noden.
2. Leta upp ID:t för den nod du ändrar:
    
    `tsm topology list-nodes -v`
3. Ta bort en nod med kommandot remove-nodes.
    
    Till exempel, för att ta bort `node2` från ett befintligt kluster:
    
    `tsm topology remove-nodes --node-names "node2"`
    
    Ett meddelande visas om du inte kan ta bort noden på grund av en konfigurationsbegränsning (till exempel om noden har en fillagringsprocess som måste inaktiveras först). Gå igenom **kraven** ovan om du vill veta mer.
4. Använd ändringarna:
    
    `tsm pending-changes apply`