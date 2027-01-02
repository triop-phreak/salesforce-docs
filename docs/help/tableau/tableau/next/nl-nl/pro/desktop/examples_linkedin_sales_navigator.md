---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2215eb4c2e203a0b935c4b247d80c7d05a17cb4b9c19bea9f031d6086884c5e2
title: LinkedIn Sales Navigator (verouderd)
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e3226438c7066f7ebe3e13f1de2ffaaa24131dda01b49247b93ca52e0f626de
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# LinkedIn Sales Navigator (verouderd)

In dit onderwerp wordt beschreven hoe u Tableau verbindt met een LinkedIn Sales Navigator-database en de databron instelt.

> [!WARNING]
> 
> **Waarschuwing:** de LinkedIn Sales Navigator-connector wordt vanaf release 2026.3 (herfst 2026) buiten gebruik gesteld. De-connector is sinds release 2023.1 verouderd. U kunt de connector blijven gebruiken totdat deze buiten gebruik wordt gesteld. Zodra de connector buiten gebruik is gesteld, wordt deze verwijderd uit de gebruikersinterface van Tableau en werken alle databronnen die de connector gebruiken niet meer zoals verwacht.

**Opmerking:** Microsoft heeft de LinkedIn Sales-API beperkt, waardoor ons vermogen om een vervangende connector te ontwikkelen eveneens beperkt is. Zie deze Microsoft-documentatie voor meer informatie.

## Voordat u begint

Voordat u begint, moet u het e-mailadres of telefoonnummer en het wachtwoord voor het LinkedIn Sales Navigator-account verzamelen.

U hebt een Sales Navigator Enterprise-abonnement en Sales Navigator-beheerders- of rapportagemachtigingen nodig. Een rapporterende gebruiker neemt geen Sales Navigator-rol in het contract in.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken LinkedIn Sales Navigator. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Selecteer Aanmelden om u te verifiëren bij LinkedIn in uw standaardbrowser.
    2. Voer uw e-mailadres of telefoonnummer en uw wachtwoord voor het LinkedIn Sales Navigator-account in.
    3. Selecteer Aanmelden.
    4. Sluit het browservenster wanneer u daarvoor een melding krijgt.
    5. Selecteer het volgende in het dialoogvenster LinkedIn Sales Navigator-verbinding:
    
    - Contracten: aangepast of allemaal
    - Datumbereik: relatief of vast
    
    7. Selecteer Verbinding maken.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met de toegang tot LinkedIn. Neem contact op met uw netwerk- of databasebeheerder.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een standaardverbinding of maak uw eigen aangepaste verbinding.
        
        Onder Standaardverbindingkunt u kiezen uit een lijst met vooraf gedefinieerde selecties van tabellen en joins die veelvoorkomende scenario's en gebruikscases vertegenwoordigen. U kunt onder Tabel ook een tabel selecteren of op naam naar een tabel zoeken.
    3. Sleep de standaardverbinding of -tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.

## Versnellers gebruiken

Met een versneller kunt u snel informatieve dashboardontwerpen maken die specifiek zijn afgestemd op belangrijke bedrijfsstatistieken in Tableau Desktop en Tableau Cloud. Zie [Versnellers gebruiken om data snel te visualiseren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/accelerators.htm) voor meer informatie.

## De selectie van het datumbereik kan de prestaties beïnvloeden

Het is verleidelijk om zoveel mogelijk data te verzamelen wanneer u een analyse uitvoert. Tableau weet niet hoeveel data een bepaald datumbereik bevat totdat de data worden opgehaald. Daarom is het verstandig om eerst het datumbereik te beperken en pas uit te breiden nadat u de prestaties hebt geëvalueerd.

## LinkedIn Sales Navigator-data vernieuwen

Nadat u op het werkbladtabblad hebt geklikt, importeert Tableau de data door een extract te maken. Tableau Desktop ondersteunt alleen extracten voor LinkedIn Sales Navigator. Het kan enige tijd duren voordat het eerste extract is gemaakt.

Om te vernieuwen selecteert u Data > \[naam van databron\] > Extraheren > Vernieuwen.