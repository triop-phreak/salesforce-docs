---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77ace0621f5886242967eeb3af8139372ad3f346c579f8bf0a4635e3c8eb0224
title: Logga in till administrationsdelen av Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed2bed541bf3deff68667a7052b63fba02b31aa0104834bebe846d9b724580f3
description: Sign in to the Tableau Server admin area as a server administrator.
---
[Hoppa till huvudinnehåll](#main-content)

# Logga in till administrationsdelen av Tableau Server

Som serveradministratör på Tableau Server kan du komma åt administratörsinställningarna för att konfigurera platser, användare, projekt och för att utföra andra innehållsrelaterade uppgifter.

Om du vill ändra serverinställningar som processor, cachelagring, autentisering, distribuerad driftsättning och andra relaterade konfigurationer kan du läsa [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm).

Om du kör Tableau Desktop och vill logga in på Tableau Server för att publicera eller få tillgång till innehåll och datakällor kan du läsa [Logga in på Tableau Server i Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm).

Så här loggar du in på administratörssidorna för Tableau Server:

1. Öppna webbläsaren och ange serverns URL.Här följer några exempel på hur URL:en kan se ut:
    
    `http://localhost/` (om du arbetar direkt på serverdatorn)
    
    `http://MarketingServer/` (om du känner till serverns namn)
    
    `http://10.0.0.2/` (om du känner till serverns IP-adress)
    
    Om servern _inte_ använder port 80 måste du inkludera portnumret i URL:en, som i följande exempel:
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... där `8000` eller `8080` eller `8888` är den port du konfigurerade.
    
    Tableau Server visar en av följande sidor beroende på om [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm) är konfigurerade:
    
    - När inga identitetspooler är konfigurerade visas en sida ett användarnamn och lösenord kan anges.
        
        ![Tableau-inloggningsskärmen med fält för användarnamn och lösenord.](/tableau/current/sv-se/server-linux/sv-se/Img/idpools_no_landing_page.png)
    
    - När identitetspooler är konfigurerade visas landningssidan för Tableau Server med primära (initial pool (TSM-konfigurerad)) och sekundära (identitetspooler) inloggningsalternativ.
        
        ![Landningssidan för Tableau-inloggning med separata alternativ för huvudentreprenörer och konsulter att logga in.](/tableau/current/sv-se/server-linux/sv-se/Img/idpools_landing_page.png)
2. Ange inloggningsuppgifterna för serveradministratören som du skapade när du installerade Tableau Server.
    
    Du kommer sedan till standardplatsens huvudsida och är redo att skapa användare och platser samt hantera innehåll.

## Återställ serveradministratörskontot och lösenordet

Om du har förlorat lösenordet för det ursprungliga serveradministratörskontot kör du följande kommandon:

1. [tsm reset](https://help.tableau.com/current/server-linux/sv-se/cli_reset_tsm.htm).
2. `tabcmd initialuser`.Se [initialuser](https://help.tableau.com/current/server-linux/sv-se/tabcmd_cmd.htm#initialu).

## Andra artiklar i det här avsnittet