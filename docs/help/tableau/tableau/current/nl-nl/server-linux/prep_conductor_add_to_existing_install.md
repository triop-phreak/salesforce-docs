---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46642b22444d7a3d0120dbd304d6b5f8096d1b6edcea4662cdd8d45656df3f7d
title: "Stap 1 (bestaande installatie): Tableau Prep Conductor inschakelen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_add_to_existing_install.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_add_to_existing_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ee90d62f60961d4fdde7d43a773353aef52cf8953bfa9368b286ef9d44a6c2e
description: Enable Tableau Prep Conductor on an existing Tableau Server installation.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 1 (bestaande installatie): Tableau Prep Conductor inschakelen

In dit onderwerp wordt beschreven hoe u Tableau Prep Conductor inschakelt in uw huidige installatie van Tableau Server.

Tableau Prep Conductor wordt alleen ondersteund in Tableau Server versie 2019.1 of hoger. Als u Tableau Server 2018.3 of lager gebruikt, moet u eerst Tableau Server upgraden naar versie 2019.1 voordat u Tableau Prep Conductor inschakelt in uw Tableau Server-installatie.

U hebt een licentie voor Tableau Prep Conductor via Databeheer, per implementatie, die gebruiker- of kerngebaseerd is. Een implementatie omvat een productie-installatie van Tableau Server met licentie en niet-productie-installaties van Tableau Server met licentie die de productie-installatie ondersteunen. Zie de [Tableau-implementatiegids](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_welcome.htm) voor meer informatie over de implementatie.

In dit onderwerp wordt beschreven hoe u Tableau Prep Conductor inschakelt in uw huidige installatie van Tableau Server.

## Voordat u een upgrade uitvoert

### Voorbereiden op de upgrade:

- [Wat u moet weten voordat u gaat upgraden](https://help.tableau.com/current/server/nl-nl/upgrade_know_before.htm)
- [Licenties voor Tableau Prep Conductor](https://help.tableau.com/current/prep/nl-nl/prep_conductor_licensing.htm)
- [Hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server/nl-nl/server_hardware_min.htm)

### Instellingen voor openbare gateways configureren

Als Tableau Server is ingesteld met een van de volgende opties:

- Loadbalancer om aanvragen over gateways te verdelen.
- Reverse proxy voor het verifiëren van externe (internet) clientaanvragen en het ontlasten van SSL-versleuteling.

U moet de volgende instellingen voor openbare gateways configureren:

`tsm configuration set -k gateway.public.host -v <name>` (Dit moet de URL zijn die uw gebruikers gebruiken om toegang te krijgen tot Tableau Server)

`tsm configuration set -k gateway.public.port -v 443`

Zie [Proxy's voor Tableau Server configureren](https://help.tableau.com/current/server/nl-nl/proxy.htm#configure-tableau-server-to-work-with-a-reverse-proxy-server) voor meer informatie over het configureren van gateway-instellingen.

## Tableau Server-installaties met gebruikersgebaseerde licenties

De aanbevolen topologie voor een productie-installatie van Tableau Server is een speciaal toegewezen knooppunt voor het uitvoeren van flows. Zie [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server/nl-nl/server_hardware_min.htm) voor meer informatie.

### Tableau Server-installaties met één knooppunt

Als u momenteel een Tableau Server-installatie met één knooppunt gebruikt, raden wij u aan een tweede knooppunt toe te voegen en dit speciaal toe te wijzen voor het uitvoeren van flows.

1. Voer een upgrade uit voor uw huidige Tableau Server-installatie met behulp van de informatie in de onderstaande onderwerpen:
    
    - [Windows](https://help.tableau.com/current/server/nl-nl/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/nl-nl/upgrade.htm)
        
        Als u bij de stap **Activeren** komt, gebruik dan de Tableau Server-productcodes om Tableau Server te activeren.
        
        Alle productcodes zijn beschikbaar via het [klantenportaal](http://customer.tableau.com/).
2. Voeg na het voltooien van de installatie de Databeheer\-productcode toe om Tableau Prep Conductor in te schakelen op uw knooppunt. De Databeheer\-productcode is, net als uw andere serversleutels, beschikbaar via de [klantenportaal](http://customer.tableau.com/).
    
    - Klik in de webinterface van Tableau Services Manager op het tabblad **Configuratie** op **Licenties** en klik op **Licentie activeren**.
    - Voer de nieuwe productcode in of kopieer en plak deze en klik op **Activeren**.
    - Voer op de pagina **Registreren** uw informatie in de velden in en klik op **Registreren**.
3. U wordt gevraagd de server opnieuw op te starten. Start de server opnieuw op en controleer of Tableau Prep Conductor is ingeschakeld en actief is.
    
    - Klik in de webinterface van Tableau Services Manager op het tabblad **Status** om de status te bekijken. Als Tableau Prep Conductor is ingeschakeld en actief is, zou Tableau Prep Conductor in de lijst met processen moeten worden weergegeven als **Actief**. Als Tableau Prep Conductor niet is ingeschakeld, wordt Tableau Prep Conductor in de lijst met processen weergegeven, maar zonder statusinformatie.
        
        **Tableau Prep Conductor is niet ingeschakeld:**
        
        ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor niet is ingeschakeld.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_disabled_singlenode.png)
        
        **Tableau Prep Conductor is ingeschakeld en actief:**
        
        ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor is ingeschakeld en actief is.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_enabled_singlenode.png)
4. Voeg een tweede knooppunt toe aan de Tableau Server-installatie. Het installatieprogramma schakelt bepaalde vereiste processen, zoals de clustercontroller, in. Schakel het Backgrounder-proces in, omdat dit vereist is om geplande flowtaken uit te voeren. Wanneer u het Backgrounder-proces inschakelt, schakelt het installatieprogramma automatisch één instantie van Tableau-data-engine en Tableau Prep Conductor in op het knooppunt. Voeg geen andere processen toe aan dit knooppunt.
5. Voer de volgende opdrachten uit om dit knooppunt toe te wijzen voor flowtaken. Zie [Knooppuntrollen in Tableau Server](https://help.tableau.com/current/server/nl-nl/server_node_roles.htm) voor meer informatie over knooppuntrollen.
    
    - Haal de nodeID voor het speciaal toegewezen knooppunt op om de lijst met services op elk knooppunt te bekijken:
        
        `tsm topology list-nodes -v`.
    - Stel de knooppuntrol voor het speciaal toegewezen knooppunt in met behulp van de nodeID die u hebt opgehaald door de hierboven beschreven opdracht uit te voeren:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Pas de wijzigingen toe en start de server opnieuw op:
        
        `tsm pending-changes apply`.
    - Controleer de status om er zeker van te zijn dat alle processen actief en correct geconfigureerd zijn:
        
        `tsm status -v`.

U hebt Tableau Prep Conductor toegevoegd aan uw Tableau Server-installatie.

### Tableau Server-installaties met meerdere knooppunten

1. Voer een upgrade uit voor uw huidige Tableau Server-installatie met behulp van de informatie in de onderstaande onderwerpen:
    
    - [Windows](https://help.tableau.com/current/server/nl-nl/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/nl-nl/upgrade.htm)
        
        Als u bij de stap **Activeren** komt, gebruik dan de Tableau Server-productcodes om Tableau Server te activeren.
        
        Alle productcodes zijn beschikbaar via het [klantenportaal](http://customer.tableau.com/).
2. Voeg na het voltooien van de installatie de Databeheer\-productcode toe om Tableau Prep Conductor in te schakelen. Tableau Prep Conductor wordt automatisch ingeschakeld op de knooppunten waarop u het Backgrounder-proces al hebt ingeschakeld. De Databeheer\-productcode is, net als uw andere serversleutels, beschikbaar via de [klantenportaal](http://customer.tableau.com/).
    
    - Klik in de webinterface van Tableau Services Manager op het tabblad **Configuratie** op **Licenties** en klik op **Licentie activeren**.
    - Voer de nieuwe productcode in of kopieer en plak deze en klik op **Activeren**.
    - Voer op de pagina **Registreren** uw informatie in de velden in en klik op **Registreren**.
3. U wordt gevraagd de server opnieuw op te starten. Start de server opnieuw op en controleer of Tableau Prep Conductor ingeschakeld en actief is.
    
    - Klik in de webinterface van Tableau Services Manager op het tabblad **Status** om de status van alle processen te bekijken. Als Tableau Prep Conductor is ingeschakeld en actief is, zou Tableau Prep Conductor in de lijst met processen moeten worden weergegeven als **Actief**. Als Tableau Prep Conductor niet is ingeschakeld, wordt Tableau Prep Conductor in de lijst met processen weergegeven, maar zonder statusinformatie.
        
        **Tableau Prep Conductor is niet ingeschakeld:**
        
        ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor niet is ingeschakeld.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_disabled_multinode.png)
        
        **Tableau Prep Conductor is ingeschakeld en actief:**
        
        ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor is ingeschakeld en actief is.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_enabled_multinode.png)
4. Voeg een nieuw knooppunt toe aan uw Tableau Server-installatie. Het installatieprogramma schakelt bepaalde vereiste processen, zoals de clustercontroller, in. Schakel het Backgrounder-proces in, omdat dit vereist is om geplande flowtaken uit te voeren. Wanneer u het Backgrounder-proces inschakelt, schakelt het installatieprogramma automatisch één instantie van Tableau-data-engine en Tableau Prep Conductor in op het knooppunt. Voeg geen andere processen toe aan dit knooppunt.
    
    **Opmerking:** het speciaal toegewezen knooppunt telt mee voor het totaalaantal van het coördinatieservice-ensemble. Mogelijk moet u een coördinatieservice implementeren op het nieuwe knooppunt, afhankelijk van het totaalaantal knooppunten in uw cluster, waaronder het nieuwe toegewezen knooppunt. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server/nl-nl/distrib_ha_zk.htm) voor meer informatie.
5. Voer de volgende opdracht uit om dit knooppunt speciaal toe te wijzen voor het uitvoeren van bewerkingen die verband houden met de flow. Zie [Knooppuntrollen in Tableau Server](https://help.tableau.com/current/server/nl-nl/server_node_roles.htm) voor meer informatie over knooppuntrollen.
    
    - Haal de nodeID voor het speciaal toegewezen knooppunt op om de lijst met services op elk knooppunt te bekijken:
    - `tsm topology list-nodes -v`.
    - Stel de knooppuntrol voor het speciaal toegewezen knooppunt in met behulp van de nodeID die u hebt opgehaald door de hierboven beschreven opdracht uit te voeren:
    - `tsm topology set-node-role -n <nodeID> -r flows`.
    - Pas de wijzigingen toe en start de server opnieuw op:
    - `tsm pending-changes apply`.
    - Controleer de status om er zeker van te zijn dat alle processen actief en correct geconfigureerd zijn:
    - `tsm status -v`.
6. Mogelijk is Tableau Prep Conductor op dit moment ingeschakeld op andere knooppunten. Standaard voert het Backgrounder-proces op een knooppunt allerlei taken uit, waaronder flowtaken. Als u Tableau Prep Conductor en flowtaken wilt beperken tot alleen bepaalde knooppunten, kunt u de Backgrounder-processen configureren om een van de volgende handelingen uit te voeren:

- Als alleen flowtaken moeten worden uitgevoerd: `tsm topology set-node-role -n <nodeID> -r flows`.
- Als alle andere taken behalve flows moeten worden uitgevoerd: `tsm topology set-node-role -n <nodeID> -r no-flows`.

U hebt Tableau Prep Conductor toegevoegd aan uw Tableau Server-installatie.

## Tableau Server-installaties met kerngebaseerde licenties

De aanbevolen topologie voor een productie-installatie van Tableau Server is een speciaal toegewezen knooppunt voor het uitvoeren van flows. Zie [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server/nl-nl/server_hardware_min.htm) voor meer informatie.

Databeheer voor kerngebaseerde licenties omvat productcodes die Tableau Prep Conductor voor uw Tableau Server-installatie inschakelen, en Tableau Prep Conductor-kernen die in eenheden van vier worden geleverd. De Tableau Prep Conductor-kernen moeten worden toegepast op het knooppunt dat is toegewezen voor het uitvoeren van de flows. Deze productcodes zijn, net als uw andere serversleutels, beschikbaar via de [klantenportaal](http://customer.tableau.com/).

Zie [Licenties voor Tableau Prep Conductor voor Tableau Server](https://help.tableau.com/current/prep/nl-nl/prep_conductor_licensing.htm) voor meer informatie over Tableau Prep Conductor-licenties.

### Tableau Server-installaties met één knooppunt

Als u momenteel een Tableau Server-installatie met één knooppunt gebruikt, raden wij u aan een tweede knooppunt toe te voegen en dit speciaal toe te wijzen voor het uitvoeren van flows.

1. Voer een upgrade uit voor uw huidige Tableau Server-installatie met behulp van de informatie in de onderstaande onderwerpen:
    
    - [Windows](https://help.tableau.com/current/server/nl-nl/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/nl-nl/upgrade.htm)
2. Activeer de productcodes. Hiermee wordt Tableau Prep Conductor automatisch ingeschakeld op de knooppunten waarop u het Backgrounder-proces al hebt ingeschakeld. Wanneer u kerngebaseerde licenties gebruikt, moet u zowel de Databeheer\-productcode als de Resource Core-productcode toepassen op uw Tableau-implementatie. Met de eerste code kunnen flows op Tableau Server worden uitgevoerd via Tableau Prep Conductor. Met de tweede code worden de extra kernen voor de Tableau Prep Conductor-knooppunten toegevoegd. Alle productcodes zijn beschikbaar via het [klantenportaal](http://customer.tableau.com/).
    
    - Klik in de webinterface van Tableau Services Manager op het tabblad **Configuratie** op **Licenties** en klik op **Licentie activeren**.
    - Voer de nieuwe productcode in of kopieer en plak deze en klik op **Activeren**.
    - Voer op de pagina **Registreren** uw informatie in de velden in en klik op **Registreren**.
3. U wordt gevraagd de server opnieuw op te starten. Start de server opnieuw op en controleer of Tableau Prep Conductor ingeschakeld en actief is.
    
    - Klik in de webinterface van Tableau Services Manager op het tabblad **Status** om de status te bekijken. Als Tableau Prep Conductor is ingeschakeld en actief is, zou Tableau Prep Conductor in de lijst met processen moeten worden weergegeven als **Actief**. Als Tableau Prep Conductor niet is ingeschakeld, wordt Tableau Prep Conductor in de lijst met processen weergegeven, maar zonder statusinformatie.
        
        **Tableau Prep Conductor is niet ingeschakeld:**
        
        ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor niet is ingeschakeld.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_disabled_singlenode.png)
        
        **Tableau Prep Conductor is ingeschakeld en actief:**
        
        ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor is ingeschakeld en actief is.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_enabled_singlenode.png)
4. Voeg een tweede knooppunt toe aan de Tableau Server-installatie. Het installatieprogramma schakelt bepaalde vereiste processen, zoals de clustercontroller, in. Schakel het Backgrounder-proces in, omdat dit vereist is om geplande flowtaken uit te voeren. Wanneer u het Backgrounder-proces inschakelt, schakelt het installatieprogramma automatisch één instantie van Tableau-data-engine en Tableau Prep Conductor in op het knooppunt. Voeg geen andere processen toe aan dit knooppunt.
    
    > [!IMPORTANT]
    > 
    > **Belangrijk:** het aantal fysieke kernen op deze machine moet gelijk zijn aan of kleiner zijn dan het aantal Tableau Prep Conductor-kernen dat u hebt gekocht. Als u bijvoorbeeld vier Tableau Prep Conductor-kernen hebt aangeschaft, kan uw knooppunt maximaal vier fysieke kernen hebben. Zie [Licenties voor Tableau Prep Conductor voor Tableau Server](https://help.tableau.com/current/prep/nl-nl/prep_conductor_licensing.htm) om te begrijpen hoe Tableau Prep Conductor-licenties werken.
5. Voer de volgende opdrachten uit om dit knooppunt speciaal toe te wijzen voor flowtaken. Zie [Knooppuntrollen in Tableau Server](https://help.tableau.com/current/server/nl-nl/server_node_roles.htm) voor meer informatie over knooppuntrollen.
    
    - Haal de nodeID voor het speciaal toegewezen knooppunt op om de lijst met services op elk knooppunt te bekijken:
        
        `tsm topology list-nodes -v`.
    - Stel de knooppuntrol voor het speciaal toegewezen knooppunt in met behulp van de nodeID die u hebt opgehaald door de hierboven beschreven opdracht uit te voeren:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Pas de wijzigingen toe en start de server opnieuw op: `tsm pending-changes apply`.
    - Controleer de status om er zeker van te zijn dat alle processen actief en correct geconfigureerd zijn:
        
        `tsm status -v`.

U hebt Tableau Prep Conductor toegevoegd aan uw Tableau Server-installatie.

### Tableau Server-installaties met meerdere knooppunten

1. Voer een upgrade uit voor uw huidige Tableau Server-installatie met behulp van de informatie in de onderstaande onderwerpen:
    
    - [Windows](https://help.tableau.com/current/server/nl-nl/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/nl-nl/upgrade.htm)
2. Activeer de productcodes. Hiermee wordt Tableau Prep Conductor automatisch ingeschakeld op de knooppunten waarop u het Backgrounder-proces al hebt ingeschakeld. Wanneer u kerngebaseerde licenties gebruikt, moet u zowel de Databeheer\-productcode als de Resource Core-productcode toepassen op uw Tableau-implementatie. Met de eerste code kunnen flows op Tableau Server worden uitgevoerd via Tableau Prep Conductor. Met de tweede code worden de extra kernen voor de Tableau Prep Conductor-knooppunten toegevoegd. Alle productcodes zijn beschikbaar via het [klantenportaal](http://customer.tableau.com/).
    
    - Klik in de webinterface van Tableau Services Manager op het tabblad **Configuratie** op **Licenties** en klik op **Licentie activeren**.
    - Voer de nieuwe productcode in of kopieer en plak deze en klik op **Activeren**.
    - Voer op de pagina **Registreren** uw informatie in de velden in en klik op **Registreren**.
3. U wordt gevraagd de server opnieuw op te starten. Start de server opnieuw op en controleer of Tableau Prep Conductor ingeschakeld en actief is.
    
    - Klik in de webinterface van Tableau Services Manager op het tabblad **Status** om de status te bekijken. Als Tableau Prep Conductor is ingeschakeld en actief is, zou Tableau Prep Conductor in de lijst met processen moeten worden weergegeven als **Actief**. Als Tableau Prep Conductor niet is ingeschakeld, wordt Tableau Prep Conductor in de lijst met processen weergegeven, maar zonder statusinformatie.
        
        **Tableau Prep Conductor is niet ingeschakeld:**
        
        ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor niet is ingeschakeld.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_disabled_multinode.png)
        
        **Tableau Prep Conductor is ingeschakeld en actief:**
        
        ![Het tabblad Status van de webinterface van Tableau Services Manager geeft aan dat Tableau Prep Conductor is ingeschakeld en actief is.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_TPC_enabled_multinode.png)
4. Voeg een nieuw knooppunt toe aan uw Tableau Server-installatie. Voor productie-installaties van Tableau Server wordt een speciaal toegewezen knooppunt aanbevolen om flowgerelateerde bewerkingen uit te voeren. Het installatieprogramma schakelt bepaalde vereiste processen, zoals de clustercontroller, in. Schakel het Backgrounder-proces in, omdat dit vereist is om geplande flowtaken uit te voeren. Wanneer u het Backgrounder-proces inschakelt, schakelt het installatieprogramma automatisch één instantie van Tableau-data-engine in op het knooppunt. Voeg geen andere processen toe aan dit knooppunt.
    
    **Opmerking:** het speciaal toegewezen knooppunt telt mee voor het totaalaantal van het coördinatieservice-ensemble. Mogelijk moet u een coördinatieservice implementeren op het nieuwe knooppunt, afhankelijk van het totaalaantal knooppunten in uw cluster, waaronder het nieuwe toegewezen knooppunt. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server/nl-nl/distrib_ha_zk.htm) voor meer informatie.
    
    > [!IMPORTANT]
    > 
    > **Belangrijk:**  
    > Het aantal fysieke kernen op deze machine moet gelijk zijn aan of kleiner zijn dan het aantal Tableau Prep Conductor-kernen dat u hebt gekocht. Als u bijvoorbeeld vier Tableau Prep Conductor-kernen hebt aangeschaft, kan uw knooppunt maximaal vier fysieke kernen hebben. Zie [Licenties voor Tableau Prep Conductor voor Tableau Server](https://help.tableau.com/current/prep/nl-nl/prep_conductor_licensing.htm) om te begrijpen hoe Tableau Prep Conductor-licenties werken.
5. Voer de volgende opdrachten uit om dit knooppunt speciaal toe te wijzen voor flowtaken. Hiermee wordt Tableau Prep Conducter ingeschakeld op het nieuwe knooppunt. Zie [Knooppuntrollen in Tableau Server](https://help.tableau.com/current/server/nl-nl/server_node_roles.htm) voor meer informatie.
    
    - Haal de nodeID voor het speciaal toegewezen knooppunt op om de lijst met services op elk knooppunt te bekijken:
        
        `tsm topology list-nodes -v`.
    - Stel de knooppuntrol voor het speciaal toegewezen knooppunt in met behulp van de nodeID die u hebt opgehaald door de hierboven beschreven opdracht uit te voeren:
        
        `tsm topology set-node-role -n nodeID -r flows`.
    - Pas de wijzigingen toe en start de server opnieuw op:
        
        `tsm pending-changes apply`.
    - Controleer de status om er zeker van te zijn dat alle processen actief en correct geconfigureerd zijn:
        
        `tsm status -v`.
6. Mogelijk is Tableau Prep Conductor op dit moment ingeschakeld op andere knooppunten met een Backgrounder-proces. Standaard voert het Backgrounder-proces op een knooppunt allerlei taken uit, waaronder flowtaken. Als u Tableau Prep Conductor en flowbewerkingen wilt beperken tot alleen bepaalde knooppunten, kunt u de Backgrounder-processen configureren om een van de volgende handelingen uit te voeren:
    
    - Als alleen flowtaken moeten worden uitgevoerd:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Als alle andere taken behalve flows moeten worden uitgevoerd:
        
        `tsm topology set-node-role -n <nodeID> -r no-flows`.

## Volgende stap

[Stap 2: flowinstellingen configureren voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_configure_server_site_settings.htm).

### Wie kan dit doen?

Tableau Server-beheerders kunnen Tableau Server installeren of upgraden en Tableau Prep Conductor inschakelen in Tableau Server.