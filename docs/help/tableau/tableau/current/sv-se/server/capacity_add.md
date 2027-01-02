---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e50b62d93224b3e898e836319228f6bb3a63c5d6bd00379120c68cafc524be99
title: Lägg till kapacitet i Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/sv-se/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf29605ab7eb48553e0c42fb8444e579baf91c2f1908942226022c6c89f04324
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till kapacitet i Tableau Server

Du kan behöva lägga till kapacitet i din Tableau Server\-installation så att du kan öka antalet användare (om du har en användarbaserad licens) eller antalet kärnor (om du har en kärnbaserad licens).

Tableau ger dig en ny produktnyckel som ökar kapaciteten i din befintliga Tableau Server-installation. Du måste aktivera den här nyckeln och använda den tillsammans med dina befintliga produktnycklar för att få den kombinerade kapacitet som du har en licens för. Varje funktion (t.ex. "Data Management") och licenstyp (t.ex. "Explorer") kräver en nyckel. Mer information om förhållandet mellan nycklar och licenser finns i [tsm licenses list](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMLicenseList).

Följ stegen nedan för att lägga till en produktnyckel i Tableau Server.

Om din Tableau-server inte är ansluten till Internet måste du aktivera offline. Mer information finns i [Aktivera Tableau Server offline](https://help.tableau.com/current/server/sv-se/activate_off.htm).

**Obs!** Om du har uppgraderat till Tableau Server version 2021.1 eller senare behöver du inte längre starta om Tableau Server när du lägger till kapacitet. Mer information finns i [Avbrottsfri licensiering](https://help.tableau.com/current/server/sv-se/license_zero_downtime.htm).

1. Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du fortsätter.
2. Öppna TSM i en webbläsare:
    
    `https://<tsm-computer-name>:8850`
3. Klicka på Licensiering på fliken Konfiguration och klicka på Aktivera licens:
    
    ![Sidan för licenskonfiguration som visar en lista över Tableau Server-licenser och deras upphörandedatum.](/tableau/current/sv-se/server/sv-se/Img/licensing.png)
4. Ange eller klistra in den nya produktnyckeln och klicka på **Aktivera**:
    
    ![En popup-ruta för licensaktivering med ett fält för en 20-siffrig Tableau Server-produktnyckel.](/tableau/current/sv-se/server/sv-se/Img/license-activate02_tsm.png)
5. När du har aktiverat licensen kan du bli ombedd att registrera dig hos Tableau. På sidan Registrera fyller du i dina uppgifter i fälten och klickar på Registrera.
    
    ![Ett registreringssteg i Tableau Server-aktiveringsguiden, med obligatoriska fält för att fylla i kontaktuppgifter, företagsinformation och regionala uppgifter.](/tableau/current/sv-se/server/sv-se/Img/install_02_register.png)

1. Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du fortsätter.
2. Kopiera produktnyckeln till datorn.
3. Kör följande kommando:
    
    `tsm licenses activate --license-key <license key>`
4. Efter aktiveringen av licensen kan det hända att du måste registrera Tableau Server. Det gör du genom att skapa en registreringsfil, som du sedan skickar som alternativ tillsammans med kommandot `tsm register`.
    
    1. Generera en mall som du kan redigera med följande kommando:
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. Redigera mallfilen för att skapa den färdiga registreringsfilen.
        
        Här visas ett exempel på en registreringsfil med rätt format:
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. När du har sparat ändringarna i filen skickar du den tillsammans med alternativet `--file` för att registrera Tableau Server:
        
        `tsm register --file /path/to/<registration_file>.json`
        
        Exempel:
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`