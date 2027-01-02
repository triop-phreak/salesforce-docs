---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cba37378423d673b2b5d19f14f07ceffba6d3ef9f3f53c7a5d1fc3e6aae216e2
title: Firebird 3
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b49aafb9bc5ce393ddc5c52b28c88ba61791292f24119cf0ed67c56fc43b11b9
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Firebird 3

In dit artikel wordt beschreven hoe u Tableau verbindt met een Firebird-database en de databron instelt.

**Opmerking:** in versie 2020.1 is de Firebird-connector vervangen door de Firebird 3-connector. Als u een eerdere versie van Tableau gebruikt, gaat u naar de pagina [Tableau Help](https://www.tableau.com/nl-nl/support/help) en selecteert u de gewenste versie in de vervolgkeuzelijst aan de linkerkant. Ga vervolgens naar 'Firebird' voor informatie over die connector.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- Locatie van de database
- Gebruikersnaam en wachtwoord

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Firebird 3. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die als host fungeert voor de database.
    2. Voer de database in of blader naar de locatie van de database.
    3. Voer de gebruikersnaam en het wachtwoord in en selecteer vervolgens Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een tabel en sleep deze naar het canvas. Selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.

Vanaf 2019.2 ondersteunt de Firebird-connector geen aangepaste SQL-verbindingen meer.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Een Firebird-extract upgraden

Vanaf versie 10.5 heeft Tableau de indeling van extracten gewijzigd in de Hyper-indeling. Voor deze indelingswijziging moeten Firebird-extracten worden geopend en opgeslagen met een eerdere versie van Tableau, voordat ze kunnen worden gebruikt met de huidige versie van Tableau of kunnen worden geüpgraded naar de Hyper-indeling. Wanneer u het Firebird-extract opent en opslaat in een eerdere versie van Tableau, wordt het Firebird-extract geüpgraded naar een TDE-indeling. Voer de onderstaande stappen uit om een Firebird-extract te upgraden.

1. Download een eerdere versie van Tableau Desktop. Als u een eerdere versie van Tableau Desktop wilt downloaden, gaat u naar de Tableau-pagina [Alternatieve downloadsite](https://www.tableau.com/nl-nl/support/esdalt).
2. Installeer de eerdere versie van Tableau Desktop en gebruik deze om het Firebird-extract te openen.
3. Sla het extract op.
4. Open het geüpgradede Firebird-extract met de huidige versie van Tableau Desktop. Het extract zou naar behoren moeten werken.

**Opmerking:** Vanaf versie 10.5 gebruikt Tableau het .hyper-formaat. U kunt uw extract upgraden van een TDE- naar een HYPER-indeling door Data > Extract > Upgraden te selecteren. Zie [Extracten upgraden naar .hyper-indeling](https://help.tableau.com/v0.0/pro/desktop/nl-nl/extracting_upgrade.htm) voor meer informatie. Voor Tableau-versies 2024.3 en hoger kunt u .tde-bestanden niet meer gebruiken of upgraden.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/v0.0/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.