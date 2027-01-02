---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0633f47f9b9718d128abe3feecf4de84c323ef3a2c62feba8230ec01e71f2aa2
title: Splunk JDBC
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1ca9584adec2301ab879cdef540d7df62125683e1cca4544d8af98766b93237
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Splunk JDBC

**Opmerking:** in plaats van deze connector raden wij u aan de [Splunk JDBC-connector op Tableau Exchange](https://exchange.tableau.com/products/931 "Link naar informatie over de Splunk JDBC-connector op Tableau Exchange") te gebruiken.Volg de instructies op de Exchange-pagina om verbinding te maken met behulp van de Splunk-connector.

In dit artikel wordt beschreven hoe u Tableau verbindt met Splunk-data en een databron instelt met de Splunk JDBC-connector.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Server-URL, inclusief de naam van de database, als er meerdere databases zijn
- Gebruikersnaam en wachtwoord
- Toegangstoken
- HTTPEventCollectorToken

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Splunk JDBC.Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen.Ga dan als volgt te werk:
    
    1. Voer de URL van de server in.U moet HTTPS gebruiken om verbinding te maken met Splunk-data.
    2. Voer uw gebruikersnaam en wachtwoord in.
    3. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Voer onder Opgeslagen zoekopdracht een opgeslagen zoeknaam in het tekstvak in of selecteer een opgeslagen zoekopdracht uit de lijst en sleep deze naar het vak bovenaan de pagina met databronnen.
    3. Selecteer het tabblad om uw analyse te starten.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/v0.0/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.