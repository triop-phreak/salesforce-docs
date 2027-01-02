---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca7a50b30ded42367c6d6842698bd2b9d0d33cbde7d894fd7dc32314422a542e
title: Logga in på webbgränssnittet för Tableau Services Manager
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1f08442fff5888db6b7a2888ba9726270ac12a7193568a449bd3b6456c2cafc
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[Hoppa till huvudinnehåll](#main-content)

# Logga in på webbgränssnittet för Tableau Services Manager

Det här ämnet förklarar hur du loggar in på webbgränssnittet för Tableau Service Manager (TSM). TSM-webbsidorna används för att konfigurera inställningar för Tableau Server som användarautentisering, serverprocesser, cachelagring och andra serverrelaterade inställningar. Du kan även konfigurera TSM från ett kommandoradsskal. Se [tsm-kommandoradsreferens](https://help.tableau.com/current/server-linux/sv-se/tsm.htm).

> [!IMPORTANT]
> 
> **Viktigt:** Att logga in på TSM är _inte_ detsamma som att logga in på Tableau Server. TSM används för att konfigurera servern och kräver ett konto med administratörsbehörigheter på den dator som kör TSM. Beroende på hur ditt företag är organiserat kan TSM-administratören vara en användare som inte har något Tableau Server-konto. En Tableau Server-administratör har tillgång till administratörssidorna för att skapa och redigera webbplatser, användare, produkter och andra innehållsrelaterade uppgifter. Se [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server-linux/sv-se/sign_in_server_admin.htm) för information om hur du loggar in på Tableau Server som Tableau Server-administratör.

Om du kör Tableau Desktop och vill logga in på Tableau Server för att publicera eller få tillgång till innehåll och datakällor kan du läsa [Logga in på Tableau Server i Desktop](https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm).

## Krav

- Det konto du använder för att logga in på TSM måste ha behörighet att utföra ändringar på den lokala datorn där Tableau Server finns installerad.
    
    Specifikt måste det konto du använder för att logga in på TSM vara medlem i TSM-auktoriseringsgruppen som skapades vid initieringen. Standardnamnet på [TSM-behörighetsgrupp](https://help.tableau.com/current/server-linux/sv-se/tsm_overview.htm#TSM) är `tsmadmin`.
    
    Om du vill visa användarkonton i TSM-auktoriseringsgruppen kan du köra följande kommando i Bash-skalet. Exemplet använder standardgruppnamnet `tsmadmin`:
    
    `grep tsmadmin /etc/group`
    
    Om användarkontot inte ingår i gruppen kör du följande kommando för att lägga till användaren i gruppen `tsmadmin`:
    
    `sudo usermod -G tsmadmin -a <username>`
    
    Tableau Server på Linux förlitar sig på PAM för kärnautentiseringsscenarion. Mer information om PAM-integrering för TSM-administration finns i [TSM-autentisering](https://help.tableau.com/current/server-linux/sv-se/tsm_overview.htm#Authenti).
- Om du kör en distribuerad produktionssättning av Tableau Server så anger du värdnamn eller IP-adress för den dator som kör den ursprungliga noden. De inloggningsuppgifter du anger måste ha administratörsåtkomst till den dator som kör den ursprungliga noden, som det anges ovan.
- Ange ett HTTPS-protokoll i server-URL:en. Tableau Server installerar ett självsignerat certifikat som en del av installationsprocessen. Därmed måste protokollet anges som `https`. Mer information om det självsignerade certifikatet och certifikatförtroende för TSM-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/current/server-linux/sv-se/tsm_overview.htm#Connecti).
- Ange port för TSM-webbgränssnittet (`8850`) i URL:en.
- Om du har en lokal brandvägg öppnar du port 8850. Läs mer i [Konfigurera en lokal brandvägg](https://help.tableau.com/current/server-linux/sv-se/config_firewall_linux.htm).
- Du måste ange värdnamn eller IP-adress för den dator som kör TSM. Om du inte konfigurerat en belastningsutjämnare eller proxylösning framför Tableau Server anger du inte adress för belastningsutjämnare eller proxy,
- Av säkerhetsskäl bör du inte publicera TSM-porten (`8850` som standard) på internet.

## Logga in på TSM-webbgränssnittet

1. Öppna en webbläsare och ange URL för Tableau Server och lägg till den dedikerade porten för TSM-webbgränssnittet.
    
    Här följer några exempel på hur URL:en kan se ut:
    
    `https://localhost:8850/` (om du arbetar direkt på serverdatorn)
    
    `https://MarketingServer:8850/` (om du känner till serverns namn)
    
    `https://10.0.0.2:8850/` (om du känner till serverns IP-adress)
2. Ange administratörens användarnamn och lösenord på den inloggningssida som visas.
    
    **Obs!** Tableau Server skapar och konfigurerar ett självsignerat certifikat under installationsprocessen. Det här certifikatet användes för att kryptera trafik till TSM-webbgränssnittet. Eftersom det är ett självsignerat certifikat litar inte din webbläsare på det som standard. Därför kommer din webbläsare att visa en varning om certifikatets tillförlitlighet innan du tillåts ansluta.
    
    ![inloggningssidan för Tableau Services Manager. kräver ett kontot med lokala administratörsbehörigheter](/tableau/current/sv-se/server-linux/sv-se/Img/login-tsm-gui.png)