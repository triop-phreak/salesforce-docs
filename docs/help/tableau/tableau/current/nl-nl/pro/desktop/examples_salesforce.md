---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b79c0754b3ce52d60f3fca958be54b8fded1aebb293dd90a16a438926a3ab9c1
title: Salesforce CRM
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe6b92f86d377ef20a475a68943973fc2e0ff15a624a211b29090ab12f28375e
description: Connect Tableau to Salesforce.com CRM data using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Salesforce CRM

In dit artikel wordt beschreven hoe u Tableau verbindt met Salesforce.com-data en een databron instelt.

**Opmerkingen**:  
\- In Tableau Desktop wordt OAuth gebruikt voor alle aanmeldingen.Aanmelden met gebruikersnaam en wachtwoord is geen beschikbare optie.  
\- Tableau Prep Builder biedt ondersteuning voor het verbinden met Salesforce.com-data.Niet alle in dit artikel beschreven connectoropties worden echter ondersteund.Zie [Verbinding maken met Salesforce-data](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm#salesforce_data) in de helpfunctie van Tableau Prep Builder voor informatie over wat er wordt ondersteund door Tableau Prep Builder.  
\- Bij gebruik van de Salesforce CRM-connector kunnen alleen extracten van Tableau Desktop, Tableau Server en Tableau Cloud worden gebruikt.  

## Voordat u verbinding maakt

Verzamel de volgende verbindingsgegevens voordat u begint:

- Referenties voor het aanmelden bij het Salesforce-domein (Salesforce.com of een aangepast domein) met behulp van OAuth

## Aanbeveling

### Een aangepaste OAuth-client instellen om het IT-beleid van uw bedrijf te gebruiken

Met een aangepaste OAuth-client kunt u uw OAuth-configuratie volledig beheren op basis van uw eigen IT-beleid.De optie om uw eigen OAuth-client te gebruiken, zorgt ervoor dat u niet langer gebonden bent aan de releasecycli van Tableau en het rotatieschema voor de OAuth-client van Tableau.Zie [Aangepaste OAuth configureren voor een site](https://help.tableau.com/current/server/nl-nl/config_oauth_sfdc.htm#configure-custom-oauth-for-a-site) voor meer informatie over het configureren van een eigen OAuth-client.

## Verbinding maken en de databron instellen

1. Start Tableau, klik onder Verbinden \> Met een server op Meer... en selecteer Salesforce.Ga dan als volgt te werk:
    
    1. Controleer of de instantie-URL correct is.Standaard is dit login.salesforce.com.
    2. Klik op Aanmelden.U wordt automatisch doorgestuurd naar de hierboven vermelde URL.
    3. Voer uw aanmeldreferenties voor Salesforce.com in.
    4. Selecteer Inloggen.
    5. Selecteer in het dialoogvenster Toegang verlenen de optie Toestaan.
        
        Als de verbinding niet tot stand komt, controleer dan of de verificatie-informatie correct is.Als de verbinding nog steeds mislukt, kan uw computer de server niet vinden of hebt u mogelijk geen toestemming voor toegang tot de data.Neem contact op met uw netwerkbeheerder of Salesforce-beheerder.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een standaardverbinding of maak uw eigen aangepaste verbinding.
        
        Onder Standaardverbinding kunt u een selectie maken uit een lijst met vooraf gedefinieerde query's die veelgebruikte objecten vertegenwoordigen. Deze kunt u naar het canvas slepen.U kunt ook onder Tabel een enkele tabel selecteren, die alle aangepaste objecten bevat die uw bedrijf heeft gemaakt, en deze naar het canvas slepen.
    3. Selecteer het tabblad om uw analyse te starten.

### Verbinding maken met een sandbox of een aangepast domein

U kunt er ook voor kiezen om verbinding te maken met een ander domein, zoals een sandbox om nieuwe functies uit te proberen of met een aangepaste installatie die niet op het hoofddomein van Salesforce wordt gehost.

1. Klik Aanmelden zoals hierboven aangegeven om naar de pagina login.salesforce.com te gaan.
2. Klik Aangepast domein gebruiken.
3. Geef uw nieuwe sandbox of aangepaste domein op in de volgende indeling `[domain]--[sandbox name].sandbox`.Bijvoorbeeld `mycustomdomain4--qa.sandbox`.

### Werken met een subset van kolommen

Vanaf Tableau Desktop\-versie 2020.1 kunt u met een subset van kolommen werken.

Als u een subset van kolommen wilt selecteren om mee te werken, dubbelklikt u op Nieuwe aangepaste SQL en gebruikt u deze syntaxis:

`SELECT <_column1_, _column2_, […]_columnN_> FROM <_table_>`

Om bijvoorbeeld met drie kolommen uit de tabel Org te werken, Accountvertegenwoordiger, Afdeling en Kostencode, kunt u het volgende typen:

`SELECT AccountRep, Department, CostCode from Org`

Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

### Salesforce-data vernieuwen

Nadat u op het werkbladtabblad hebt geklikt, importeert Tableau de data door een extract te maken.

**Opmerking:** Het maken van het eerste extract kan enige tijd duren, afhankelijk van de hoeveelheid opgenomen data.

Na het eerste extract kunt u een volledige of incrementele vernieuwing van het extract uitvoeren.Incrementele vernieuwingen voor Salesforce-data omvatten elk Salesforce-object dat is toegevoegd of gewijzigd sinds de laatste incrementele vernieuwing.De geretourneerde resultaten zijn beperkt tot de afgelopen 30 dagen.

Om te vernieuwen, selecteert u Data\> \[naam van databron\] > Extract\> Vernieuwen (incrementeel) | Vernieuwen (volledig).

**Opmerking:** De optie voor incrementele vernieuwing ondersteunt geen aangepaste SQL.

## Versnellers gebruiken

Met een versneller kunt u snel informatieve dashboardontwerpen maken die specifiek zijn afgestemd op belangrijke bedrijfsstatistieken in Tableau Desktop en Tableau Cloud. Zie [Versnellers gebruiken om data snel te visualiseren](https://help.tableau.com/current/pro/desktop/nl-nl/accelerators.htm) voor meer informatie.

## Joins gebruiken in Salesforce

Wanneer u de databron configureert op de pagina Databron en een tabel naar het canvas sleept, wordt de lijst met tabellen gefilterd waaruit u kunt kiezen voor het maken van joins.U kunt joins maken voor alle tekenreeksvelden en voor velden die beperkte verwijzingen tussen tabellen zijn.(Alleen linker- en binnenste joins worden ondersteund.)U kunt de joins ook later toevoegen.Zie [Joins maken van uw data](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.htm) voor meer informatie.

Salesforce-verbindingen ondersteunen geen niet-equi-joins en u dient de gelijkheidsoperator (=) te gebruiken.

### Beperkingen van joins op basis van meerdere databases met Salesforce

Salesforce ondersteunt ook het combineren van tabellen vanuit verschillende databases met behulp van een join op basis van meerdere databases.Zie de sectie "Tabellen uit verschillende databases combineren" in [Joins maken van uw data](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.htm) voor meer informatie.

Als er een Salesforce-verbinding in uw databron met meerdere verbindingen is opgenomen, ondersteunt de databron de volgende functies niet:

- Liveverbindingen
- Extractfilters
- Incrementele updates van het extract
- Uw data bekijken in het dataraster

## Problemen met Salesforce-verbindingen oplossen

Tableau maakt gebruik van de verschillende API's voor force.com om verbinding te maken met data van Salesforce.com, Force.com en Database.com.Deze diensten kennen een aantal beperkingen wat betreft het type data en de hoeveelheid data waartoe u op een bepaald moment toegang hebt.Als u problemen ondervindt bij het maken van een verbinding, kunt u mogelijk een oplossing vinden aan de hand van de volgende lijst met veelvoorkomende beperkingen.

### Configuratie van bedrijfsaccount en gebruikersprofiel

Om Tableau verbinding te laten maken met Salesforce-data, moeten de volgende zaken zijn ingeschakeld in het account van uw bedrijf en in uw gebruikersprofiel:

- OAuth voor aanmelden
- REST API voor verkrijgen van metadata
- BULK API voor downloaden van objecten
- REST API voor downloaden van objecten die de BULK API niet ondersteunt
- Replicatie SOAP API's voor het ophalen van wijzigingen in de data

Om de prestaties te optimaliseren en ervoor te zorgen dat de API's voor al hun klanten beschikbaar zijn, verdeelt Salesforce.com de belasting door het aantal gelijktijdige API-aanvragen te beperken en door het totale aantal API-aanvragen te beperken.Er treedt een fout op als deze limieten worden bereikt terwijl u verbonden bent via Tableau.Zie de Salesforce.com-documentatie voor ontwikkelaars voor meer informatie over deze limieten.

Opmerking: Sommige edities van Salesforce staan helemaal geen API-toegang toe.Neem contact op met uw Salesforce-beheerder om te controleren of uw account toegang heeft tot de bovenstaande lijst met API's.

### Fouten tijdens extraheren

Wanneer u verbinding maakt met Salesforce via Tableau, worden de data automatisch geëxtraheerd in een Tableau Data Extract-bestand.In sommige gevallen kunnen bepaalde velden niet worden geëxtraheerd vanwege een tekenlimiet.Tekstvelden die langer zijn dan 4.096 tekens en berekende velden worden niet in het extract opgenomen.Als u berekende velden in uw data hebt, moet u deze opnieuw aanmaken in Tableau nadat u het extract hebt gemaakt.

Bovendien beperkt de Force.com API-query's tot maximaal 10.000 tekens.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- [5 manieren om uw Salesforce-data te maximaliseren](https://www.tableau.com/nl-nl/learn/whitepapers/5-ways-maximize-your-salesforce-data): Lees het Tableau-whitepaper (registratie of aanmelden vereist).