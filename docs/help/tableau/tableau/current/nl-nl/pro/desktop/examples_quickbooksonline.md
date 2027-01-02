---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27f4bbbb4503843da23419e3f1d45a625bd3bb03779d13bf936da1404073d5fb
title: Intuit QuickBooks Online (verouderd)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_quickbooksonline.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_quickbooksonline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e9d752e0624a25d4cccf3e83366921d1ad748eeddfd151ef77eeb5c879e2a8c
description: Connect Tableau to Intuit QuickBooks Online data and set up the data source (connector retired).
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Intuit QuickBooks Online (verouderd)

In dit artikel wordt beschreven hoe u Tableau verbindt met Intuit QuickBooks Online-data en de databron configureert.

> [!WARNING]
> 
> **Belangrijk:** Vanaf versie 2025.3 is de Intuit QuickBooks-connector buiten gebruik gesteld en niet langer beschikbaar in Tableau.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Uw e-mailadres of gebruikers-ID en wachtwoord voor uw QuickBooks Online-account.

Opmerking: Om Tableau te verbinden met QuickBooks Online-data, moet u bedrijfsbeheerder zijn van het QuickBooks Online-bedrijf. Slechts één beheerder binnen uw bedrijf kan Tableau verbinden met QuickBooks Online.

QuickBooks Online biedt geen ondersteuning voor het ophalen van transacties voor voorraadcorrecties. Zie de antwoorden op deze [vraag](https://help.developer.intuit.com/s/question/0D5G000004O5LQOKA3/when-will-inventory-adjustment-transactions-be-available-in-api) op de Intuit Developer-website voor informatie over wanneer transacties voor voorraadcorrecties beschikbaar zullen zijn in de QuickBooks Online API.

## De verbinding maken en een databron configureren

1. Start Tableau en selecteer onder Verbinding maken de optie Intuit QuickBooks Online. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Doe het volgende in het tabblad dat door Tableau wordt geopend in uw standaardbrowser:
    1. Voer uw e-mailadres of gebruikers-ID en wachtwoord in voor uw QuickBooks Online-account.
    2. Selecteer Aanmelden.
        
        QuickBooks Online vraagt regelmatig om tweeledige verificatie. Als dit gebeurt, volgt u de aanwijzingen om een code te ontvangen waarmee u uw Intuit-account kunt bevestigen.
    3. Als meer dan één bedrijf aan uw account is gekoppeld, selecteert u het bedrijf waarmee u verbinding wilt maken.
    4. Selecteer Autoriseren om Intuit toestemming te geven om uw data veilig te delen met Tableau Desktop.
    
    Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een tabel onder Tabel en sleep deze naar de bovenkant van het canvas.
    3. Selecteer het tabblad Blad 1 om uw analyse te starten.
        
        Nadat u het werkbladtabblad hebt geselecteerd, importeert Tableau de data door een extract te maken. Tableau Desktop ondersteunt alleen extracten voor QuickBooks Online. U kunt de data bijwerken door het extract te vernieuwen. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.
        
        Het maken van extracten kan enige tijd duren, afhankelijk van de hoeveelheid opgenomen data.

## De tabel Sales and Expenses Line Items gebruiken om boekhoudrapporten te maken

QuickBooks Online aggregeert de informatie die nodig is om diverse rapporten te maken, zoals winst- en verliesrekeningen en balansen. Omdat de data door QuickBooks Online worden geaggregeerd, kunt u dit soort rapporten niet in Tableau maken. Om dit te verhelpen, hebben we een tabel Sales and Expenses Line Items toegevoegd in Tableau. Deze tabel bevat de details van de regelitems met alle velden die u nodig hebt om deze rapporten te maken.

### Structuur van de tabel Sales and Expenses Line Items

De tabel Sales and Expenses Line Items bevat informatie over de volgende QuickBooks Online-transacties (of documenten):

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Nota</p><p>Betaling van nota's</p><p>Kredietnota</p><p>Borg</p></td><td><p>Schatting</p><p>Factuur</p><p>Journaalpost</p><p>Betaling</p><p>Inkoop</p></td><td><p>Inkooporder</p><p>Restitutiebewijs</p><p>Verkoopbon</p><p>Leverancierskrediet</p></td></tr></tbody></table>

De meeste transacties bevatten onderliggende items (of subitems). Een factuur heeft bijvoorbeeld detailitems. Zoals dit voorbeeld:

![Op een tabelfactuur, nummer 118, staan de datum van de dienstverlening, de producten en diensten, een beschrijving, de hoeveelheid, het tarief, het bedrag, de belasting en de klasse vermeld.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ex_qbo_inv1.png)

Sommige transacties omvatten groepsposten die bestaan uit een groep andere regelitems. Zoals dit voorbeeld:

![Een tabel met facturen waarin de posten worden weergegeven waaruit een aangepaste rotsfontein bestaat.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ex_qbo_inv2.png)

De tabel Sales and Expenses Line Items denormaliseert de relatie tussen transacties en items door één rij per item op te nemen en de transactievelden op elke rij te dupliceren. In het geval van een groepsregelitem met onderliggende items, worden in de tabel de onderliggende groepsitems opgenomen in plaats van de groep.

De volgende afbeelding toont hoe deze twee facturen in Tableau worden weergegeven met de gedenormaliseerde data:

![Een spreadsheet met de details van facturen 118 en 130, waaronder posten en bedragen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ex_qbo_denorm.png)

Naast de transactietabellen, bevat de tabel **Sales and Expenses Line Items** informatie voor de tabel **Account**.

### Joins maken voor tabellen met de tabel Sales and Expenses Line Items

Met de tabel **Sales and Expenses Line Items** kunt u een join maken voor **Account** en transactietabellen toevoegen om de gedetailleerde informatie te krijgen die u nodig hebt voor het rapport dat u wilt maken.

Om een join te maken voor de tabel **Account** met elke regel in een transactie, voegt u \[Line Detail Account Ref Value\] toe in de tabel **Sales and Expenses Line Items** naar \[ID-account\] in de tabel **Account**.

Maak voor de QuickBooks Online-transactietabellen (bijvoorbeeld **Bill**, **Estimate**, **Purchase Order**, enzovoort) een join voor \[Transaction type\] \[ID\] \[Line-ID\] voor de tabel **Sales and Expenses Line Items** naar de equivalente velden in de transactietabel. Als u bijvoorbeeld een join maakt met de transactietabel **Bill**, is het veld \[ID\] voor het maken van een join voor Bill \[(ID) Bill\]; het veld \[Line-ID\] voor het maken van een join voor Bill is \[Line-ID (Bill)\], enzovoort.

De volgende afbeelding toont meerdere joins met de tabel **Sales and Expenses Line Items** aan de linkerkant, evenals voorbeelden van de join-componenten voor de tabel **Account** en de tabel **Bill** rechts.

![Een diagram dat de verbinding aangeeft tussen verkoop- en kostenposten en bijbehorende rekeningen en facturen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ex_qbo_join.png)

### De QuickBooks Online-databron maken

Dit zijn de algemene stappen om u op weg te helpen met het maken van een databron die u kunt gebruiken om verschillende rapporten te maken, zoals winst- en verliesrapporten:

1. Maak verbinding met QuickBooks Online.
2. Selecteer op de pagina Databron, onder Tabel, de tabel **Sales and Expenses Line Items**.
3. Maak een join voor een of meer van de tabellen in de [Structuur van de tabel Sales and Expenses Line Items](#Sales) naar de tabel **Sales and Expenses Line Items** met de data die u nodig hebt voor het rapport dat u wilt maken.
4. Nadat u uw databron hebt gemaakt, kunt u uw overzichten maken en uw data analyseren.

## Problemen met QuickBooks Online-fouten oplossen

Wanneer u Tableau probeert te verbinden met uw QuickBooks Online-data, ziet u mogelijk een van de volgende fouten.

### Werkmappen opgeslagen in eerdere versies van Tableau

Werkmappen en databronnen die zijn gemaakt vóór versie 2018.2 van Tableau, hebben geen toegang tot tabellen of velden die zijn toegevoegd in latere versies van de connector. U kunt dit oplossen door een nieuwe werkmap te openen en een nieuwe verbinding te maken met uw QuickBooks Online-databron. Kopieer en plak de werkbladen die u wilt behouden uit de vorige verbinding, of maak ze opnieuw in Tableau.

### Sorry, alleen beheerders kunnen apps kopen…

QuickBooks Online vereist dat elke gebruiker die een app met QuickBooks Online verbindt, een bedrijfsbeheerder is. De volgende Intuit-fout wordt getoond als u geen beheerder bent van het bedrijfsaccount:

Helaas kunnen alleen beheerders van het bedrijf <e-mailadres> apps kopen in het bedrijf. Neem contact op met de beheerder van het bedrijf of kies een ander bedrijf.

U kunt dit probleem oplossen door de eigenaar van uw bedrijfsaccount te verzoeken u bedrijfsbeheerder te maken voor het account.

### Foutcode: app\_already\_purchased

Er mag slechts één bedrijfsbeheerder per toepassing verbinding maken, bijvoorbeeld met Tableau Desktop. Als iemand in uw bedrijf Tableau al met uw QuickBooks Online-account heeft verbonden, wordt de volgende Intuit-fout getoond:

Oeps! Er is een fout opgetreden. Sluit dit venster en probeer het opnieuw.  
  
Foutcode: app\_already\_purchased  
  
Bericht: Er is al een abonnement op de toepassing afgesloten door een andere gebruiker van dit bedrijf. Neem contact op met <e-mailadres> om wijzigingen aan te brengen in dit abonnement.  

Om dit probleem op te lossen, moet u de bedrijfsbeheerder verzoeken om de toepassingsrechten voor Tableau Desktop op te geven en deze aan u te verstrekken. Als dat niet mogelijk is, bijvoorbeeld omdat de beheerder Tableau actief gebruikt, is een andere optie dat de beheerder de databron publiceert naar Tableau Server of Tableau Cloud, zodat iedereen met een machtiging toegang heeft tot de data.

### Als u een verbinding wijzigt, wordt de pagina Mijn apps geopend

Als u toegang nodig hebt tot een ander QuickBooks Online-bedrijf, kan het zijn dat Intuit, nadat u zich hebt aangemeld (en mogelijk de tweeledige verificatie hebt doorlopen), de pagina Mijn apps weergeeft in plaats van de pagina "Selecteer het bedrijf waarmee u verbinding wilt maken". Om dit probleem op te lossen, volgt u deze stappen:

1. Sluit de pagina Mijn apps.
2. Selecteer in het deelvenster Verbinding maken met Tableau de optie Intuit QuickBooks Online.
3. Als er meer dan één bedrijf aan uw account is gekoppeld, selecteert u het bedrijf waarmee u verbinding wilt maken.
4. Selecteer Autoriseren om de pagina Tableau-databron te openen.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.