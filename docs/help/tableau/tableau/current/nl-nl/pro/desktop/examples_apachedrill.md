---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eaa5c77d2f3b312e3c5d01d2dd35de2aaaceed8e0832a21a101b13144c1dbad0
title: Apache Drill
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 079f21829a38b45d93daaca2abad821388a0533ddf888dbc912c71feb1d1951e
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Apache Drill

In dit artikel wordt beschreven hoe u Tableau verbindt met Apache Drill-data en hoe u de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Type verbinding:
    
    - Direct: servernaam
    - Zookeeper: quorum en cluster-ID
- Verificatie:
    
    - Geen verificatie
    - Gebruikersnaam en wachtwoord

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau op en selecteer onder Verbinding maken Apache Drill. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Selecteer de Verbindingsmethode:
        
        - Direct: voer de Servernaam in.
        - Zookeeper: voer de quorum en cluster-ID in.
    2. Selecteer de Verificatiemethode:
        
        - Geen verificatie
        - Gebruikersnaam en wachtwoord: voer een gebruikersnaam en wachtwoord in.
    3. Selecteer Aanmelden.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer onder Schema een schema uit de vervolgkeuzelijst.
    3. Selecteer onder Tabel een tabel en sleep deze naar het canvas.
        
        Zie [Joins maken van uw data](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.htm) voor informatie over het verbinden met meer dan één tabel.
    4. Selecteer het tabblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.