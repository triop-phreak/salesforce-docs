---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c0febdd80d3a9e2328bf0a133dd9d29818b390775552c85efa13466af294824
title: "Stap 1 (nieuwe installatie): Tableau Server installeren met Tableau Prep Conductor"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4789d1923e319e6a2d2b3c5bdccee2a58eeb18ec28d7c297b6edea659044e79e
description: Install Tableau Server with Tableau Prep Conductor on a new installation.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 1 (nieuwe installatie): Tableau Server installeren met Tableau Prep Conductor

In dit onderwerp wordt beschreven hoe u Tableau Prep Conductor inschakelt bij een nieuwe installatie van Tableau Server.

Tableau Prep Conductor wordt alleen ondersteund in Tableau Server versie 2019.1 of hoger.

U hebt een licentie voor Tableau Prep Conductor via Databeheer, per implementatie. Een implementatie omvat een productie-installatie van Tableau Server met licentie en niet-productie-installaties van Tableau Server met licentie die de productie-installatie ondersteunen. Zie de [Tableau-implementatiegids](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_welcome.htm) voor meer informatie over de implementatie.

## Voor de installatie

De aanbevolen topologie voor een productie-installatie van Tableau Server is een speciaal toegewezen knooppunt voor het uitvoeren van flows. Als u momenteel een Tableau Server-installatie met één knooppunt wilt, raden wij u aan om een tweede knooppunt toe te voegen en deze speciaal toe te wijzen voor het uitvoeren van flows.

- Bekijk de hardwareaanbevelingen voor Tableau Server en Tableau Prep Conductor.
    - [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server/nl-nl/server_hardware_min.htm)\-installatie in Windows.
    - [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_hardware_min.htm)\-installatie in Linux.

## Tableau Server installeren en Tableau Prep Conductor inschakelen

Installeer Tableau Server aan de hand van de instructies in de volgende onderwerpen.

[Windows: Tableau Server installeren](https://help.tableau.com/current/server/nl-nl/jumpstart.htm)

[Linux: het onderwerp Tableau Server installeren](https://help.tableau.com/current/server-linux/nl-nl/jumpstart.htm)

Als u bij de stap **Activeren** komt, gebruik dan de Tableau Server-productcodes om Tableau Server te activeren.

Alle productcodes zijn beschikbaar via het [klantenportaal](http://customer.tableau.com/).

### Instellingen voor openbare gateways configureren

Als Tableau Server is ingesteld met een van de volgende opties:

- Loadbalancer om aanvragen over gateways te verdelen.
- Reverse proxy voor het verifiëren van externe (internet) clientaanvragen en het ontlasten van SSL-versleuteling.

U moet de volgende instellingen voor openbare gateways configureren:

`tsm configuration set -k gateway.public.host -v <name>` (Dit moet de URL zijn die uw gebruikers gebruiken om toegang te krijgen tot Tableau Server)

`tsm configuration set -k gateway.public.port -v 443`

Zie [Proxy's voor Tableau Server configureren](https://help.tableau.com/current/server/nl-nl/proxy.htm#configure-tableau-server-to-work-with-a-reverse-proxy-server) voor meer informatie over het configureren van gateway-instellingen.

### Tableau Prep Conductor inschakelen

Volg de volgende stappen om de Databeheer\-productcode voor uw Tableau Server toe te voegen. Voor dit proces moet u Tableau Server opnieuw opstarten.

**Opmerking:** als u kerngebaseerde licenties gebruikt, moet u zowel de Databeheer\-productcode als de Resource Core-productcode toepassen op uw Tableau-implementatie. Met de eerste code kunnen flows op Tableau Server worden uitgevoerd via Tableau Prep Conductor. Met de tweede code worden de extra kernen voor de Tableau Prep Conductor-knooppunten toegevoegd. Alle productcodes zijn beschikbaar via het [klantenportaal](http://customer.tableau.com/).

1. Als de computer waarop Tableau Server draait, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volg dan de procedure in het onderwerp [Productcodebewerkingen met forward-proxy configureren](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm) voordat u verdergaat.
2. Open TSM in een browser:
    
    `https://<tsm-computer-name>:8850`
3. Klik op het tabblad Configuratie op Licentieverlening en klik op Licentie activeren.
4. Voer de **Databeheer\-productcode** in of kopieer en plak deze en klik op **Activeren**.
5. Voer op de pagina Registreren uw informatie in de velden in en klik op Registreren.
6. Volg de aanwijzingen en start Tableau Server opnieuw nadat de registratie is voltooid.

### Controleren of Tableau Prep Conductor is ingeschakeld en actief is

Wanneer u de Databeheer\-productcode activeert, wordt er automatisch één instantie van Tableau Prep Conductor ingeschakeld op elk knooppunt waarop Backgrounder is ingeschakeld.

**Voer de volgende stappen uit om te controleren of het is ingeschakeld en actief is:**

1. Open een browser, voer de URL van Tableau Server in en voeg de speciale poort voor de TSM-webinterface toe. Hier volgen enkele voorbeelden van URL's:
    
    https://localhost:8850/ (als u rechtstreeks op de servercomputer werkt)
    
    https://MarketingServer:8850/ (als u de naam van de server kent)
    
    https://10.0.0.2:8850/ (als u het IP-adres van de server kent)
    
    Voer op de aanmeldingspagina die wordt weergegeven uw beheerdersgebruikersnaam en -wachtwoord in.
    
    **Opmerking:** Tableau Server maakt en configureert een zelfondertekend certificaat tijdens het installatieproces. Dit certificaat wordt gebruikt om het verkeer naar de TSM-webinterface te versleutelen. Omdat het een zelfondertekend certificaat is, wordt het certificaat standaard niet vertrouwd door uw browser. Daarom zal uw browser een waarschuwing weergeven over de betrouwbaarheid van het certificaat voordat u verbinding kunt maken.
2. Klik in de webinterface van Tableau Services Manager op het tabblad **Status** om de status te bekijken.
    
    - Als Tableau Prep Conductor is ingeschakeld en actief is, zou Tableau Prep Conductor in de lijst met processen op **Actief** moeten staan op ten minste één knooppunt. Als Tableau Prep Conductor niet is ingeschakeld, wordt Tableau Prep Conductor in de lijst met processen weergegeven, maar zonder statusinformatie voor de knooppunten.
        
        **Tableau Prep Conductor is niet ingeschakeld:**
        
        ![Tableau Prep Conductor is niet ingeschakeld](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_disabled_multinode.png)
    
    **Tableau Prep Conductor is ingeschakeld en actief. In de onderstaande afbeelding is Tableau Prep Conductor ingeschakeld op knooppunt 1 en knooppunt 3:**
    
    ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor is ingeschakeld en actief is.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_enabled_multinode.png)

## Een knooppunt toewijzen voor Tableau Prep Conductor

Schakel op het knooppunt dat u wilt toewijzen aan het uitvoeren van flows het Backgrounder-proces in, als dit nog niet is gebeurd. Het wordt aanbevolen om geen andere processen, zoals VizQL Server, op dit knooppunt uit te voeren.

Omdat u dit knooppunt toewijst voor het uitvoeren van flows, moet u Backgrounder zo configureren dat alleen flowtaken worden uitgevoerd. Standaard voert het Backgrounder-proces allerlei taken uit, waaronder flows, extractvernieuwingen en abonnementen. Zie [Knooppuntrollen in Tableau Server](https://help.tableau.com/current/server/nl-nl/server_node_roles.htm) voor meer informatie.

Voer de volgende tsm-opdrachten uit op dat toegewezen knooppunt zodat hierop alleen flowtaken worden uitgevoerd:

1. Voer de volgende opdracht uit om Backgrounders op dit knooppunt alleen flowtaken te laten uitvoeren.
    
    `tsm topology set-node-role -n node1 -r flows`
2. Stel de knooppuntrol op het eerste knooppunt in op geen flows. De backgrounder op dit knooppunt voert alle taken uit, behalve flows:
    
    `tsm topology set-node-role -n node1 -r no-flows`
3. Pas de wijzigingen toe en start Tableau Server opnieuw op:
    
    `tsm pending-changes apply`

### Installaties met meerdere knooppunten

Als u meer dan twee knooppunten in uw Tableau Server-installatie hebt, kunt u ervoor kiezen om andere knooppunten te configureren om alle andere taken dan flowtaken uit te voeren:

1. Beperk een knooppunt zodat hierop flows worden uitgesloten. Met de volgende opdracht wordt Tableau Prep Conductor van dit knooppunt verwijderd en voeren backgrounders op dit knooppunt geen flowtaken uit.
    
    `tsm topology set-node-role -n node1 -r no-flows`
2. Pas de wijzigingen toe en start Tableau Server opnieuw op:
    
    `tsm pending-changes apply`

## Volgende stap

[Stap 2: flowinstellingen configureren voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_configure_server_site_settings.htm)

### Wie kan dit doen?

Serverbeheerders kunnen Tableau Server installeren en Tableau Prep Conductor inschakelen.