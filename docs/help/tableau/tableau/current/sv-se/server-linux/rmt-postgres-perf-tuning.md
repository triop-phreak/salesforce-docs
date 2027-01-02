---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f60cdc64a42e59d098f0f8b945ca4113a7e460a0247b3867714008223275079e
title: Maskinvaruändringar i RMT Server – Justering av PostgreSQL-databasen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e659376563c207031f4bd438363b4395a0a53a752c9bac904447a48e1e9ca7f
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Maskinvaruändringar i RMT Server – Justering av PostgreSQL-databasen

Ibland kan du behöva uppgradera eller ändra maskinvaran på den dator där RMT Server finns installerad. När du utför maskinvaruändringar, särskilt av minne och processor är det bra att justera den underliggande PostgreSQL-databasen som finns installerad med RMT Server.

När du installerar RMT Server konfigurerar installationsprorgammet PostgreSQL-databasen för att optimera användning av tillgänglig maskinvara i datorn. Exempel på optimeringar kan vara hantering av buffert- och cachestorlek. När du ändrar maskinvaran på din dator kan det påverka prestandan.

Använd följande steg för att se till att konfigurationen uppdateras så den speglar maskinvaruändringarna:

1. Anslut till RMT Server som en användare med fullständig sudo-åtkomst.
2. Gå till master-katalogen och kör följande kommando:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    Du bör se ett meddelande som indikerar att konfigurationsfilen har uppdaterats. Meddelandet anger också att omstart av tjänsten PostgreSQL krävs innan ändringarna tillämpas. Servern behöver inte stängas av för att uppdatera konfigurationsfilen.
3. Starta om databasen PostgreSQL. Du kan göra detta efter arbetstid när Resource Monitoring Tool inte används.