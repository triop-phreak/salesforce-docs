---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16a8edde64ac93305c182aec3b90681812e728ad24572cce7cf59c8125c6987a
title: Capaciteit toevoegen aan Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/nl-nl/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: abdc2bd05c4dd2d5033f3c3c6092925d326bec65c8bba87e96bb2b57168e359e
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Capaciteit toevoegen aan Tableau Server

Mogelijk moet u capaciteit toevoegen aan uw Tableau Server\-installatie zodat u het aantal gebruikers (als u een rolgebaseerde licentie hebt) of het aantal kernen (als u een kerngebaseerde licentie hebt) kunt vergroten.

Tableau zal u voorzien van een nieuwe productcode die capaciteit toevoegt aan de bestaande Tableau Server-installatie. U moet deze code activeren en samen met uw bestaande productcode(s) gebruiken om de gecombineerde capaciteit te krijgen waarvoor u een licentie hebt. Elke functie (bijv. "Databeheer") en licentietype (bijvoorbeeld "Explorer") vereist een code. Zie de [tsm licenses list](https://help.tableau.com/current/server/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) voor meer informatie over de relatie tussen codes en licenties.

Volg de onderstaande stappen om een productcode toe te voegen Tableau Server.

Als uw Tableau Server niet met internet is verbonden, moet u een offline activering uitvoeren. Zie [Tableau Server offline activeren](https://help.tableau.com/current/server/nl-nl/activate_off.htm).

**Opmerking:** Als u een upgrade hebt uitgevoerd naar Tableau Server versie 2021.1 of hoger, hoeft u Tableau Serverniet langer opnieuw te starten wanneer u capaciteit toevoegt. Zie [Zero Downtime-licentieverlening](https://help.tableau.com/current/server/nl-nl/license_zero_downtime.htm) voor meer informatie.

1. Als de computer waarop Tableau Server draait, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volg dan de procedure in het onderwerp [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm) voordat u verdergaat.
2. Open TSM in een browser:
    
    `https://<tsm-computer-name>:8850`
3. Klik op het tabblad Configuratie op Licentieverlening en klik op Licentie activeren:
    
    ![Pagina met licentieconfiguratie met een lijst met Tableau Server-licenties en de vervaldatums ervan.](/tableau/current/nl-nl/server/nl-nl/Img/licensing.png)
4. Voer de nieuwe productcode in of kopieer en plak deze en klik op **Activeren**:
    
    ![Pop-upvenster voor activering van licentie met een veld voor het invoeren van een 20-cijferige Tableau Server-productsleutel.](/tableau/current/nl-nl/server/nl-nl/Img/license-activate02_tsm.png)
5. Nadat u de licentie hebt geactiveerd, wordt u mogelijk gevraagd om te registreren bij Tableau. Voer op de pagina Registreren uw informatie in de velden in en klik op Registreren.
    
    ![Registratiestap van de activeringswizard voor Tableau Server, met verplichte velden voor het invullen van contactgegevens, bedrijfsgegevens en regionale gegevens.](/tableau/current/nl-nl/server/nl-nl/Img/install_02_register.png)

1. Als de computer waarop Tableau Server draait, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volg dan de procedure in het onderwerp [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm) voordat u verdergaat.
2. Kopieer de productcode naar de computer.
3. Voer de volgende opdracht uit:
    
    `tsm licenses activate --license-key <license key>`
4. Nadat u de licentie hebt geactiveerd, moet u Tableau Server mogelijk registreren. Hiervoor maakt u een registratiebestand en geeft u dit als optie door met de opdracht `tsm register`.
    
    1. Genereer een bewerkbare sjabloon door de volgende opdracht uit te voeren:
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. Bewerk het sjabloonbestand om een voltooid registratiebestand te maken.
        
        Hier is een voorbeeld van een registratiebestand in de vereiste opmaak:
        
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
    3. Nadat u de wijzigingen in het bestand hebt opgeslagen, geeft u dit door met de optie `--file` om Tableau Server te registreren:
        
        `tsm register --file /path/to/<registration_file>.json`
        
        Bijvoorbeeld:
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`