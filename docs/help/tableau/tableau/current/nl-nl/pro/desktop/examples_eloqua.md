---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 806ef57671034061d5846ba8e579624d7d4498c34336fb462fbfd09a0a7fdab6
title: Oracle Eloqua
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08a8d516a75cb4c37283cde5319ed71c6672f0afac914970c91b9a699d5f36cc
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Oracle Eloqua

In dit onderwerp wordt beschreven hoe u Tableau verbindt met Oracle Eloqua en hoe u de databron instelt.

**Opmerking:** Deze connector vervangt de verouderde Eloqua-connector die hieronder in [Eloqua (verouderd)](#Eloqua_\(deprecated\)) wordt beschreven.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- U moet lid zijn van de volgende Eloqua-beveiligingsgroepen:
    
    - Geavanceerde gebruikers - Marketing
    - API-gebruikers
- Bedrijfsnaam
- Gebruikersnaam
- Wachtwoord

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Oracle Eloqua. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    1. Voer de Gebruiker, het Wachtwoord en het Bedrijf in.
    2. Selecteer het **Schema**.
    3. Selecteer Aanmelden.
        
        **Opmerking:** als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of Eloqua-beheerder.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een database in de vervolgkeuzelijst **Database**.
    3. Selecteer onder Tabel een tabel of gebruik het zoekveld om op naam naar een tabel te zoeken.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.

Eloqua (verouderd)

> [!WARNING]
> 
> **Waarschuwing**: de Oracle Eloqua-connector is verouderd vanaf release 2023.1. U kunt de connector blijven gebruiken totdat deze buiten gebruik wordt gesteld. Zodra de connector buiten gebruik is gesteld, wordt deze verwijderd uit de gebruikersinterface van Tableau en werken alle databronnen die de connector gebruiken niet meer zoals verwacht. De verouderde connector wordt 1-2 releases nadat de vervangende connector beschikbaar is, buiten gebruik gesteld.

**Belangrijk:** In dit onderwerp wordt een verouderde connector beschreven die in een toekomstige release buiten gebruik wordt gesteld. Zodra deze verouderde connector buiten gebruik is gesteld, wordt deze documentatie verwijderd.

## Voordat u begint

Voordat u begint, verzamelt en controleert u de volgende verbindingsgegevens:

- U moet lid zijn van de volgende Eloqua-beveiligingsgroepen:
    
    - Geavanceerde gebruikers - Marketing
    - API-gebruikers
- Bedrijfsnaam
- Gebruikersnaam
- Wachtwoord

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Oracle Eloqua. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    1. Voer de bedrijfsnaam, gebruikersnaam en het wachtwoordin en selecteer vervolgens Aanmelden.
    2. Selecteer Filtertype: Relatief datumbereik of Vast datumbereik en selecteer of specificeer vervolgens het bereik.
    3. Selecteer Verbinding maken.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of Eloqua-beheerder.
        
        Nadat uw referenties zijn gecontroleerd, vraagt de Eloqua-connector u alleen nog om verificatie als dat nodig is. Met de optie Afmelden wordt het verificatieproces opnieuw gestart.
        
        ![Een venster met opties voor het maken van verbinding met Oracle Eloqua.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/example_eloqua_2.png)
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een tabel onder Tabel en sleep deze naar de bovenkant van het canvas.
    3. Selecteer het tabblad om uw analyse te starten.
        
        Nadat u het werkbladtabblad hebt geselecteerd, importeert Tableau de data door een extract te maken. Houd er rekening mee dat Tableau Desktop alleen ondersteuning biedt voor extracten voor Eloqua. U kunt de data bijwerken door het extract te vernieuwen. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.
        
        Het maken van extracten kan enige tijd duren, afhankelijk van de hoeveelheid opgenomen data.

## Versnellers gebruiken

Met een versneller kunt u snel informatieve dashboardontwerpen maken die specifiek zijn afgestemd op belangrijke bedrijfsstatistieken in Tableau Desktop en Tableau Cloud. Zie [Versnellers gebruiken om data snel te visualiseren](https://help.tableau.com/current/pro/desktop/nl-nl/accelerators.htm) voor meer informatie.

De selectie van het datumbereik kan de prestaties beïnvloeden

Het is verleidelijk om zoveel mogelijk data te verzamelen wanneer u een analyse uitvoert, maar het ophalen van records uit Eloqua kan tijdrovend zijn. Tableau weet niet hoeveel data een bepaald datumbereik bevat totdat de data worden opgehaald. Daarom is het verstandig om eerst het datumbereik te beperken en pas uit te breiden nadat u de prestaties hebt geëvalueerd. U kunt het datumbereik wijzigen op de pagina Databron. Selecteer onder Verbindingen de vervolgkeuzepijl voor de verbinding en selecteer Verbinding bewerken.

Om u een algemeen beeld te geven van de tijd die het kost om data uit Eloqua op te halen, zijn er tests uitgevoerd met een snelle verbinding. Deze tabel toont hoelang het in de testomgeving duurde om een bepaald aantal records op te halen. De connector haalt 1000 records per aanvraag op.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Aantal records</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tijdsduur voor ophalen</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50.662 records</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3 minuten en 17 seconden</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95.214 rijen</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6 minuten en 14 seconden</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194.679 rijen</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12 minuten en 55 seconden</p></td></tr></tbody></table>

Eloqua-limieten

### Veldlimieten

Sommige Eloqua-tabellen kunnen worden aangepast, zodat deze meer dan 250 velden bevatten. Tableau haalt momenteel de eerste 250 velden op en negeert de rest. Wanneer u een tabel Gebeurtenissen, Aangepaste objecten, Contracten of Accounts selecteert, wordt er in Tableau een waarschuwing weergegeven als er meer velden zijn dan Tableau kan ophalen.

### Limieten voor dagelijkse tabelaanvragen

Elke door Tableau opgevraagde tabel telt mee voor de limiet voor dagelijkse Eloqua-aanvragen van 2000. Wanneer de limiet wordt overschreden, kan Tableau worden uitgeschakeld door het Eloqua Operations-team. In dat geval nemen ze contact op met de accounteigenaren. U kunt uw dagelijkse gebruik in Eloqua controleren via het Eloqua Marketing Operations Center.

### Incrementeel vernieuwen

Voor alle activiteitslabels (met uitzondering van 'Activiteiten - alle') kunt u nu incrementele vernieuwingen implementeren. Zie [Extracten vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm) voor meer informatie.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.