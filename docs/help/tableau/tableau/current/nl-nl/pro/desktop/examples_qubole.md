---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05f06bd3c3f99d170e6ee8db8771a283f13c4bdf9386c081e74794f2be58ba8f
title: Qubole Presto (verouderd)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88af7cc8cabe2aa7a7b191f523732fd5babfaf9bd9fe7f59ffd1b7ad7776f530
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Qubole Presto (verouderd)

In dit artikel wordt beschreven hoe u Tableau verbindt met Qubole Presto en de databron configureert.

**Belangrijk:** vanaf 2026.2 is de Qubole Presto-connector verouderd en deze wordt in een toekomstige release buiten gebruik gesteld.U kunt de connector blijven gebruiken totdat deze buiten gebruik wordt gesteld.Zodra de connector buiten gebruik is gesteld, wordt deze verwijderd uit de gebruikersinterface van Tableau en werken alle databronnen die de connector gebruiken niet meer zoals verwacht.Normaal gesproken wordt een verouderde connector binnen 1 à 2 releases na de veroudering buiten gebruik gesteld.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Eindpunt: URL van het eindpunt op basis van de regio waar u het Qubole-account hebt
- Catalogusnaam ('hive' is de standaard)
- Clusterlabel
- Wachtwoord (API-token)
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Qubole Presto.Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen.Ga dan als volgt te werk:
    
    1. Ga naar het Eindpunt.
        
        **Opmerking:** Geavanceerde gebruikers kunnen extra eigenschappen gebruiken in het veld **Eindpunt**, bijvoorbeeld: `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        Zie de sectie "Extra eigenschappen’ (optioneel)" van het onderwerp [De JDBC-verbindingsreeks instellen](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) op de Qubole-website voor meer informatie.
    2. Voer de Catalogusnaam in.
    3. Voer het Clusterlabel in.
    4. Voer het Wachtwoord in, wat een API-token is.
    5. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    6. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer onder Schema een schema of gebruik het tekstvak om op naam naar een schema te zoeken.
    3. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.