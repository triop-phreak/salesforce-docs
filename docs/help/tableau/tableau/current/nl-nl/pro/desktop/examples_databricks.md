---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f8dd9f9699396f2f5e5b61f1ceca9c0a71d0c7449854f88a90e28f1ba8aee93
title: Databricks
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a36bc48a76e317235625c3df5d7895e42b4fca9531dc8bdf12483dbfb7300cc
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databricks

In dit artikel wordt beschreven hoe u Tableau verbindt met een Databricks-database en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- HTTP-pad naar de databron
- Verificatiemethode:
    - Databricks-login (aanbevolen)
    - Persoonlijk toegangstoken
    - Service-principal
- Referenties die moeten worden gebruikt met de door u gekozen verificatiemethode:
    - Databricks-inloggegevens (OAuth)
    - Wachtwoord voor persoonlijk toegangstoken
    - Client-ID en geheim van service-principal
- Verbindingsgegevens ophalen voor een Databricks-computerresource.
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Databricks. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de hostnaam van de server in.
    2. Voer het HTTP-pad naar de databron in.
    3. Selecteer de verificatiemethode: Databricks-login (aanbevolen), Persoonlijk toegangstoken of Service-principal.
        
        Opmerking: Basisverificatie met een Databricks-gebruikersnaam en -wachtwoord heeft in juli 2024 het einde van de levensduur bereikt. Zie [Einde levensduur voor door Databricks beheerde wachtwoorden](https://docs.databricks.com/en/security/auth/password-deprecation.html) (in het Engels) voor meer informatie.
    4. Voer de referenties in voor de door u gekozen verificatiemethode:
        
        - Om in te loggen bij Databricks, meldt u zich aan met uw geconfigureerde OAuth-toepassing. Zie [Databricks-aanmelding via Tableau Server configureren](https://docs.databricks.com/en/integrations/configure-oauth-tableau.html) (in het Engels) voor meer informatie.
        - Voor een persoonlijk toegangstoken typt u het betreffende **wachtwoord**. (Zie [Persoonlijke toegangstokens](https://docs.databricks.com/aws/en/dev-tools/auth/pat) op de Databricks-website voor informatie over toegangstokens.)
        - Geef een client-ID en geheim op voor de service-principal. (Zie [Service-principals beheren](https://docs.databricks.com/aws/en/admin/users-groups/manage-service-principals) op de Databricks-website (in het Engels) voor meer informatie over het beheren van Databricks-service-principals.)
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

## Best practices en probleemoplossing voor Databricks

Voor meer informatie over het optimaliseren van uw werkmappen, verbindingen en algemene Tableau-prestaties is er een schat aan advies beschikbaar in [Werkmapprestaties optimaliseren](https://help.tableau.com/current/pro/desktop/nl-nl/performance_tips.htm).

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- Zie [Tableau en Databricks verbinden](https://docs.databricks.com/user-guide/bi/tableau.html) in de Databricks-documentatie voor informatie over best practices en probleemoplossing bij het gebruik van Tableau met Databricks-clusters.