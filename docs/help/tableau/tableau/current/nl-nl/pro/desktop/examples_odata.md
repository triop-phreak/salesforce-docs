---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3af2215f50f73c4e8fa5b6090d27f0ccce28305206e3e280c24c0ea3d8fed884
title: OData
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_odata.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_odata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36643442f66767b0f36367ca3d94605a588f21c41dfdac69839a8e129b5b6a9c
description: Connect Tableau to an OData data source (V1, V2, and V4).
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# OData

In dit artikel wordt beschreven hoe u Tableau verbindt met een OData-databron. Tableau maakt verbinding met OData V1, V2 en V4.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- URL van de server voor de data waarmee u verbinding wilt maken
- Aanmeldreferenties (gebruikersnaam en wachtwoord), indien nodig

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken OData. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    1. Typ in **Server** een van de onderstaande opties:
        - Een service-URL voor toegang tot alle feeds binnen de service.
        - Een feed-URL voor toegang tot een specifieke datafeed.
    2. Selecteer in de vervolgkeuzelijst **Verificatie** de verificatiemodus voor deze verbinding.
        
        - Als u Gebruikersnaam en wachtwoord selecteert, dient u ook een gebruikersnaam en wachtwoord te typen.
        
        - Anders selecteert u **Geen verificatie**.
    3. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
        
        Opmerking: als u de databron publiceert naar Tableau Server of Tableau Cloud, is de naam van de databron beperkt tot 255 tekens. Langere namen veroorzaken een `RepositoryException` fout.
    2. Selecteer het tabblad om uw analyse te starten.
        
        Nadat u het werkbladtabblad hebt geselecteerd, importeert Tableau de data door een extract te maken. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie over extracten.
        
        **Opmerking:** Tableau Desktop ondersteunt alleen extracten voor OData.

## Ondersteuning voor OData-connector

- De OData-connector ondersteunt alleen extracten. Dit betekent dat sommige OData V4-functionaliteit niet wordt ondersteund. Bijvoorbeeld interactieve query-argumenten zoals `$expand` of `$select`.
- Tableau ondersteunt de volgende OData-versies en -indelingen:
    - OData V1 en V2: we ondersteunen de OData XML/Atom-opmaak voor feedreacties.
    - OData V4 en V4.01: we ondersteunen de OData-JSON-opmaak voor feedreacties.
- Tableau gaat ervan uit dat metadatadocumenten voor alle ondersteunde OData-services de opmaak XML hebben.
- Eigenschappen met een collectiewaarde worden niet ondersteund. Tableau interpreteert deze als nullen.

**Opmerking:** Tableau kan niet garanderen dat het gebruik van een OData-service via externe partijen, zoals Intelex, of het gebruik van een feed, resulteert in een succesvolle verbinding en het ophalen van data. De klantenservice van Tableau biedt basisoplossingen voor het oplossen van problemen met OData-verbindingen via externe partijen. De klantenservice van Tableau heeft geen toegang tot de Apache Olingo-bibliotheek. Neem contact op met uw systeembeheerder voor uitgebreide probleemoplossing voor OData.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.