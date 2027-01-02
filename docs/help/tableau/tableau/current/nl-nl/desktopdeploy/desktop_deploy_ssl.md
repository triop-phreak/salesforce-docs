---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1ee4244f0e0ed31a6908057664898766626b11ea8ee6d83523b6fdad333409d
title: SSL configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4be1ed2c47b9e1997992f3532694fdd4c40c49f05d324371bac178a6315b620
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# SSL configureren

Optioneel kunt u SSL-versleuteling (Secure Socket Layer) configureren om Tableau Desktop en Prep Builder te verbinden met een server die SSL gebruikt. U moet ervoor zorgen dat het vereiste rootcertificaat is geïnstalleerd op de computer waarop Tableau Desktop en Prep zijn geïnstalleerd.

**Belangrijk:** Tableau voert een upgrade uit van OpenSSL 3.1.0 naar OpenSSL 3.4.0. Deze wijziging wordt in juni 2025 doorgevoerd voor Tableau Cloud en versie 2025.2.0 voor Tableau Desktop en Prep. Tableau Server gaat vanaf versie 2025.3 OpenSSL 3.4.0 gebruiken. Deze wijziging is belangrijk omdat OpenSSL 3.4.0 standaard gebruikmaakt van Level-2-beveiliging, waarvoor sleutels van 2048 bits of langer nodig zijn. Tableau adviseert al jaren om sleutels van deze lengte te gebruiken, maar als u kiest voor Level-1-beveiliging, moet u nieuwe sleutelparen genereren en implementeren. Als u sleutels van 2048 bits of langer gebruikt zoals aanbevolen, hoeft u geen actie te ondernemen. Zie [Een SSL-sleutel genereren](https://help.tableau.com/current/server/nl-nl/ssl_cert_create.htm#generate-a-key) in de Help van Tableau Server voor meer informatie over het genereren van sleutels.

Werk samen met uw IT-afdeling of systeembeheerder om deze stappen te voltooien.

Zie [Externe SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config.htm) voor informatie over het configureren van Tableau Server om SSL-versleuteling te gebruiken.

## SSL configureren voor Tableau Desktop en Tableau Prep Builder

**Windows**

1. Kopieer het certificaatbestand (.crt) naar de computer waarop Tableau Desktop of Tableau Prep Builder draait.
2. Dubbelklik op het certificaatbestand, klik op Certificaat installeren en klik vervolgens op **Volgende**.
3. Selecteer Plaats alle certificaten in het volgende archief.
    
    Blader om Vertrouwde instanties voor rootcertificering te selecteren en klik vervolgens op OK > Volgende > Afronden.
4. Controleer of het SSL-certificaatketenbestand is geconfigureerd in Tableau Server.
5. Wacht tot het certificaat klaar is met importeren en klik vervolgens op OK.
6. Controleer of er geen dubbele certificaten voor Tableau Server CA in het Windows-certificaatarchief aanwezig zijn.
    
    1. Typ `certmgr` in het startmenu en open vervolgens Computercertificaten beheren.
    2. Navigeer naar Vertrouwde instanties voor rootcertificering\> Certificaten.
    3. Als er dubbele certificaten voor Tableau Server zijn, open deze dan allemaal en controleer het serienummer op het tabblad Details.
    4. Verwijder alle Tableau Server-certificaten met serienummers die niet overeenkomen met het juiste Tableau Server-certificaat.
    5. Volg stappen 3 en 4 voor eventuele dubbele Tableau Server-certificaten in Intermediaire certificeringsinstanties > Certificaten.

**Mac**

1. Controleer of het SSL-certificaatketenbestand is geconfigureerd in Tableau Server.
2. Voeg het rootcertificaat toe aan de sleutelketen van uw computer om ervoor te zorgen dat de certificeringsinstantie door uw computer wordt vertrouwd. Zie [Certificaten toevoegen aan een sleutelketen met behulp van Sleutelketentoegang op de Mac](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac) op de Apple Support-site.
    
    **Disclaimer:** hoewel we er alles aan doen om te zorgen dat deze links naar externe websites accuraat, actueel en relevant zijn, kan Tableau geen verantwoordelijkheid aanvaarden voor de nauwkeurigheid of actualiteit van pagina's die door externe providers worden onderhouden. Neem contact op met de externe site voor antwoorden op vragen over de inhoud op de site.