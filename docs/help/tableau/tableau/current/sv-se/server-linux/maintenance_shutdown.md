---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5ec0a345cf1dc2bb6412c2b0ef9431bf51a77adb1eb7038e880a69ca7fd7e1b
title: Stänga av eller starta om Tableau Server-datorn
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b453442b94f14cd6a4192c477ec20b8c1c1bce074b53d66158f8426077ccfce
description: Stop or restart the computer running Tableau Server safely.
---
[Hoppa till huvudinnehåll](#main-content)

# Stänga av eller starta om Tableau Server-datorn

Som bästa praxis ska du _alltid_ stoppa Tableau Server innan du stänger av eller startar om datorn det körs på. Detta gäller oavsett om du kör Tableau på virtuella datorer eller på särskilt avsedd maskinvara. Du ska aldrig stänga av en dator utan att första stoppa Tableau Server. Om du stänger av datorn när Tableau är igång kan det uppstå problem när du startar om Tableau Server och du kan få oväntade resultat.

För säkerhets skull ska du följa de här stegen, oavsett om du har en skriptbaserad process för nedstängningen av systemen eller om du stänger av datorerna manuellt:

1. Stoppa Tableau Server.
    
    Du kan göra detta antingen från kommandoraden med kommandot `[tsm stop](https://help.tableau.com/current/server-linux/sv-se/cli_stop_tsm.htm)` eller från TSM-webbgränssnittet genom att klicka på Tableau Server körs och välja Stoppa Tableau Server.
    
    **Obs!** Vissa TSM-processer fortsätter att köras även efter att du har stoppat Tableau Server. Detta är normalt och du kan nu stänga av datorn. De tjänster som körs har utformats för att stänga av sig själva när datorn stängs av.
2. När Tableau har stoppats kan du stänga av datorn.
3. När du är redo kan du starta om datorn. Detta kan vara när du har genomfört planerat underhåll eller efter ett längre avbrott.
4. Starta Tableau Server.
    
    Du kan göra detta antingen från kommandoraden med kommandot `[tsm start](https://help.tableau.com/current/server-linux/sv-se/cli_start_tsm.htm)` eller från TSM-webbgränssnittet genom att klicka på Tableau Server har stoppats och välja Starta Tableau Server.
    
    TSM startas automatiskt när datorn startas så du kan köra tsm-kommandon även om Tableau Server har stoppats.