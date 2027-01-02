---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05dcc811c34730d68807e621891e8184e976c0152c91e719c9ea8fe0deaa845c
title: Microsoft Access
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/examples_access.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49c349d99f85d626809ceebe9fc7d4b191089e54daad4e8357da6792956e65dc
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Microsoft Access

In dit artikel wordt beschreven hoe u Tableau met een Microsoft Access-bestand (\*.mdb, \*.accdb) verbindt en hoe u de databron instelt. Tableau ondersteunt alle Access-datatypen, behalve OLE-object en hyperlink.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Access-bestandsnaam.
- Als het bestand met een wachtwoord is beveiligd, hebt u het wachtwoord van de database nodig.
- Als het bestand een beveiliging van werkgroep heeft, hebt u de referenties voor de werkgroepbeveiliging nodig:
    
    - Naam werkgroepbestand
    - Gebruiker
    - Wachtwoord

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau op en selecteer onder Verbinden Microsoft Access. Selecteer vervolgens het Access-bestand waarmee u verbinding wilt maken en selecteer Aanmelden.
    
    - Met een wachtwoord beveiligd: als het Access-bestand met een wachtwoord is beveiligd, selecteert u Databasewachtwoord, en voert u vervolgens het wachtwoord in.
    - Beveiliging van werkgroep: als het Access-bestand is beveiligd met een beveiliging van werkgroep, selecteert u Werkgroepbeveiliging. Vervolgens voert u de naam van het Werkgroepbestand, de Gebruiker, en het Wachtwoord in de overeenkomstige tekstvelden in.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken. De standaardnaam wordt automatisch gegenereerd op basis van de bestandsnaam.
    2. Sleep een tabel naar het canvas. U kunt een tabel of query slepen.
    3. Selecteer het tabblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/public/desktop/nl-nl/customsql.htm) voor meer informatie.

**Opmerking**: Als het Access-bestand kolommen bevat die breder zijn dan 254 tekens, kan Tableau deze velden niet gebruiken. Verwijder de kolommen uit de tabel of pas ze aan, zodat ze binnen 254 tekens passen voordat u verbinding maakt met Tableau.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/public/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.