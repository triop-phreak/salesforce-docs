---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e937f9d6a5b9991c9f878a7039a7cff7437f1f6aa2c0647f4397eab03bb4c2c8
title: Maskinvaruändringar i RMT Server – Justering av PostgreSQL-databasen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f390be0533d69b6e5e5cafdc6282cf53c88fdb54559ac8b2b888586149a5e89e
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Maskinvaruändringar i RMT Server – Justering av PostgreSQL-databasen

Ibland kan du behöva uppgradera eller ändra maskinvaran på den dator där RMT Server finns installerad. När du utför maskinvaruändringar, särskilt av minne och processor är det bra att justera den underliggande PostgreSQL-databasen som finns installerad med RMT Server.

När du installerar RMT Server konfigurerar installationsprorgammet PostgreSQL-databasen för att optimera användning av tillgänglig maskinvara i datorn. Exempel på optimeringar kan vara hantering av buffert- och cachestorlek. När du ändrar maskinvaran på din dator kan det påverka prestandan.

Använd följande steg för att se till att konfigurationen uppdateras så den speglar maskinvaruändringarna:

1. Öppna en PowerShell-kommandotolk. Kör som administratör.
2. Gå till förhandskrav-katalogen under Tableau Resource Monitoring Tool. Standardsökvägen är: _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_.
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. Kör följande kommando:
    
    `.\tunePostgres.psl`
    
    Du bör se ett meddelande som indikerar att konfigurationsfilen har uppdaterats. Meddelandet anger också att omstart av tjänsten PostgreSQL krävs innan ändringarna tillämpas. Servern behöver inte stängas av för att uppdatera konfigurationsfilen.
4. Starta om databasen PostgreSQL. Du kan göra detta efter arbetstid när Resource Monitoring Tool inte används.