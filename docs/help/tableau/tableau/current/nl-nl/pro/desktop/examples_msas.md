---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52467409e3dbd7fd6a34d4b7aba5b98cd93ccb9037776d172658a2aadbb7f741
title: Microsoft Analysis Services
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_msas.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_msas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1090a5d51d0c9de0acdb4e2855fdce3266e92462cea3ab81106fde5a1e393354
description: Connect Tableau to a Microsoft Analysis Services database and set up the data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Microsoft Analysis Services

In dit onderwerp wordt beschreven hoe u Tableau verbindt met een Microsoft Analysis Services-database en een databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Voor een extern kubusbestand: servernaam of URL als u verbinding maakt met de server via HTTP
- Voor een lokaal kubusbestand: bestandsnaam
- Verificatiemethode: Windows-verificatie of gebruikersnaam en wachtwoord

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Microsoft SQL Server Analysis Services (SSAS). Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Selecteer of u verbinding wilt maken met een extern kubusbestand op een server of met een lokaal kubusbestand.
        
        Om verbinding te maken met een extern kubusbestand, selecteert u Server en voert u de naam van de server in het tekstvak in. Als u verbinding maakt met de server via HTTP, kunt u de URL als servernaam invoeren.
        
        Om verbinding te maken met een lokaal kubusbestand, selecteert u Lokaal kubusbestand en dan Bladeren om naar het kubusbestand op uw computer te gaan.
    2. Selecteer hoe u zich bij de server wilt aanmelden. Geef op of u Windows-verificatie of een specifieke gebruikersnaam en wachtwoord wilt gebruiken. Als de kubus met een wachtwoord is beveiligd en u zich niet in een Kerberos-omgeving bevindt, moet u uw gebruikersnaam en wachtwoord invoeren.
        
        Geef op of u Windows-verificatie of een specifieke gebruikersnaam en wachtwoord wilt gebruiken.
    3. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een database.
    3. Selecteer een kubus uit de database.
    4. Selecteer het tabblad om uw analyse te starten.

## Onverenigbare meetwaarden en dimensies

Wanneer u weergaven bouwt in Tableau met een Microsoft Analysis Services-kubus, ziet u mogelijk dat sommige velden grijs zijn gehighlight of dat er een waarschuwingssymbool op een veld in de weergave wordt weergegeven met de melding 'Deze meetwaarde is niet compatibel met een of meer dimensies in deze weergave'. Dit komt doordat het mogelijk is dat er meetwaarden en dimensies zijn die niet veel zin hebben als ze samen in de weergave worden geplaatst. U kunt bijvoorbeeld een meetwaarde hebben voor Sales Quota. Het heeft geen zin om die meetwaarde te gebruiken tegenover een dimensie die producten bevat als die producten geen verkoopquota hebben.

![Er wordt een meldingspictogram weergegeven naast het veld in het deelvenster Rijen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/msas1.png)

Met Tableau kunt u bepalen welke dimensies en meetwaarden u op zinvolle manieren samen kunt gebruiken, door niet-gerelateerde dimensies en metingen grijs te highlighten. In het laatste voorbeeld worden de afmetingen van de producten grijs gehighlight wanneer we Sales Quota op een schap plaatsen. Gehighlighte dimensies worden niet uitgeschakeld en kunnen nog steeds aan de weergave worden toegevoegd. Wanneer u een onverenigbare meetwaarde aan de weergave toevoegt, wordt de meetwaarde gemarkeerd met een waarschuwingssymbool. Zie [Kubusdatabronnen](https://help.tableau.com/current/pro/desktop/nl-nl/cubes.htm) voor meer informatie over het werken met kubussen.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.