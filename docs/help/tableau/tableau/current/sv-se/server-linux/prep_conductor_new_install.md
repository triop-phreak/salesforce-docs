---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38b558192da128f920f4d783e7c608447f3ec180d510a8b29cbf8cc16a18cdd5
title: "Steg 1 (ny installation): Installera Tableau Server med Tableau Prep Conductor"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_conductor_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_conductor_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f0cbce38cea86d030ec2d0cb06b1681477a24dab49f58cc9fde455fe084b392
description: Install Tableau Server with Tableau Prep Conductor on a new installation.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 1 (ny installation): Installera Tableau Server med Tableau Prep Conductor

I det här avsnittet beskrivs hur du kan installera Tableau Prep Conductor i din nya Tableau Server-installation.

Tableau Prep Conductor stöds bara i Tableau Server-version 2019.1 eller senare.

Tableau Prep Conductor licensieras genom Data Management eller på driftsättningsbasis. En driftsättning inkluderar en licensierad Tableau Server-installation för produktionsmiljön och licensierade Tableau Server-installationer för användning utanför produktionsmiljön, som stödjer produktionsinstallationen. Mer information om driftsättning finns i [Tableau-driftsättningsguiden](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_welcome.htm).

## Innan du installerar

Den rekommenderade topologin för en Tableau Server-produktionsinstallation är en dedikerad nod för att köra flöden. Om du för närvarande planerar att ha en Tableau Server-installation med en enda nod rekommenderar vi att du lägger till en andra nod och dedikerar den till att köra flöden.

- Granska maskinvarurekommendationerna för Tableau Server och Tableau Prep Conductor.
    - [Minsta maskinvarukrav och rekommendationer för Tableau Server](https://help.tableau.com/current/server/sv-se/server_hardware_min.htm) installation i Windows.
    - [Minsta maskinvarukrav och rekommendationer för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_hardware_min.htm) installation i Linux.

## Installera Tableau Server och aktivera Tableau Prep Conductor

Använd instruktionerna i följande avsnitt för att installera Tableau Server.

[Windows: Installera Tableau Server](https://help.tableau.com/current/server/sv-se/jumpstart.htm)

[Linux: Installera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/jumpstart.htm)

När du kommer till steget **Aktivera** så aktivera Tableau Server med hjälp av Tableau Server-produktnycklarna.

Alla produktnycklar är tillgängliga från [kundportalen](http://customer.tableau.com/).

### Konfigurera inställningar för offentlig gateway

Om din Tableau Server har konfigurerats med något av följande:

- Belastningsutjämnare som ska distribuera begäranden via gatewayer.
- Omvänd proxy för att autentisera externa klientbegäranden (Internet) och avlastning av SSL-baserad kryptering.

Du måste konfigurera följande inställningar för offentlig gateway:

`tsm configuration set -k gateway.public.host -v <name>` (Detta bör vara den URL som dina användare använder för att få åtkomst till Tableau Server)

`tsm configuration set -k gateway.public.port -v 443`

Mer information om hur man konfigurerar gatewayinställningar finns i [Konfigurera proxy för Tableau Server](https://help.tableau.com/current/server/sv-se/proxy.htm#configure-tableau-server-to-work-with-a-reverse-proxy-server).

### Aktivera Tableau Prep Conductor

Använd följande steg för att lägga till produktnyckeln för Data Management i din Tableau Server. Den här processen kräver en omstart av Tableau Server.

**Obs!** När du använder kärnbaserad licensiering måste du använda både produktnyckeln för Data Management och resurskärnans produktnyckel i din Tableau-driftsättning. Den första nyckeln gör att flöden kan köras i Tableau Server via Tableau Prep Conductor och den andra nyckeln lägger till de ytterligare kärnorna för Tableau Prep Conductor-noderna. Alla produktnycklar är tillgängliga från [kundportalen](http://customer.tableau.com/).

1. Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med en proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du fortsätter.
2. Öppna TSM i en webbläsare:
    
    `https://<tsm-computer-name>:8850`
3. Klicka på Licensiering i fliken Konfiguration och klicka på Aktivera licens.
4. Ange eller klistra in **produktnyckeln för Data Management** och klicka på **Aktivera**.
5. På sidan Registrera fyller du i dina uppgifter i fälten och klickar på Registrera.
6. Följ anvisningarna och starta om Tableau Server när registreringen är klar.

### Verfiera att Tableau Prep Conductor är aktiverat och körs

När du aktiverar produktnyckeln för Data Management aktiveras automatiskt en enda instans av Tableau Prep Conductor på alla noder som har bakgrundsprocessor aktiverad.

**Använd följande steg för att verifiera att den är aktiverad och igång:**

1. Öppna en webbläsare och ange webbadressen för Tableau Server, och lägg till den dedikerade TSM-webb användargränssnittsporten. Här följer några exempel på hur webbadressen kan se ut:
    
    https://localhost:8850/ (om du arbetar direkt på serverdatorn)
    
    https://MarketingServer:8850/ (om du känner till serverns namn)
    
    https://10.0.0.2:8850/ (om du känner till serverns IP-adress)
    
    Ange administratörens användarnamn och lösenord på den inloggningssida som visas.
    
    **Obs!** Tableau Server skapar och konfigurerar ett självsignerat certifikat under installationsprocessen. Det här certifikatet används för att kryptera trafik till TSM-webb användargränssnittet. Eftersom det är ett självsignerat certifikat litar inte din webbläsare på det som standard. Därför kommer din webbläsare att visa en varning om certifikatets tillförlitlighet innan du tillåts ansluta.
2. Visa statusen genom att klicka på fliken**Status** i webbgränssnittet för Tableau Services Manager.
    
    - Om Tableau Prep Conductor har aktiverats och körs bör du kunna se Tableau Prep Conductor som **Aktiv** på minst en nod i listan med processer. Om Tableau Prep Conductor inte är aktiverat kommer du att se Tableau Prep Conductor i listan med processer, men utan någon statusinformation för någon av noderna.
        
        **Tableau Prep Conductor är inte aktiverat:**
        
        ![Tableau Prep Conductor är inte aktiverat](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_TPC_disabled_multinode.png)
    
    **Tableau Prep Conductor är aktiverat och körs. På bilden nedan är Tableau Prep Conductor aktiverat på nod1 och nod3:**
    
    ![Fliken Status i Tableau Services Manager-webbgränssnittet, som visar att Tableau Prep Conductor är aktiverat och körs.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_TPC_enabled_multinode.png)

## Dedikera en nod för Tableau Prep Conductor

På noden du planerar att dedikera för att köra flöden, aktivera bakgrundsprocessorn om den inte redan är aktiverad. Det rekommenderas att du inte kör andra processer som VizQL-server på denna nod.

Eftersom du dedikerar denna nod till att köra flöden måste du konfigurera bakgrundsprocessorn att endast köra flödesuppgifter. Som standard kör bakgrundsprocessorn uppgifter av alla typer, inklusive flöden, extraktuppdateringar och prenumerationer. Mer information finns i [Nodroller i Tableau Server](https://help.tableau.com/current/server/sv-se/server_node_roles.htm).

Kör följande tsm-kommandon på den dedikerade noden att enbart köra flödesuppgifter:

1. Kör följande kommando för att tillåta bakgrundsprocessorer på denna nod att endast köra flödesuppgifter.
    
    `tsm topology set-node-role -n node1 -r flows`
2. Ställ in nodrollen på den initiala noden till inga flöden. Bakgrundsprocessorn på denna nod kör alla jobb förutom flöden:
    
    `tsm topology set-node-role -n node1 -r no-flows`
3. Tillämpa ändringarna och starta om Tableau Server:
    
    `tsm pending-changes apply`

### Installationer på flera noder

Om du har fler än 2 noder i din Tableau Server-installation kan du välja att konfigurera andra noder för att köra alla andra uppgifter förutom flöden:

1. Begränsa en nod till att inte tillåta flöden. Det här kommandot tar bort Tableau Prep Conductor från denna nod och bakgrundsprocessorer på denna nod kommer inte att köra flödesuppgifter.
    
    `tsm topology set-node-role -n node1 -r no-flows`
2. Tillämpa ändringarna och starta om Tableau Server:
    
    `tsm pending-changes apply`

## Nästa steg

[Steg 2: Konfigurera flödesinställningar för din Tableau Server](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_configure_server_site_settings.htm)

### Vem kan göra detta?

Serveradministratörer kan installera Tableau Server och aktivera Tableau Prep Conductor.