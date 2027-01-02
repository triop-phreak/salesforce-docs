---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 790e906a047a306dfe98d8c032150b60bfb70d2086cfe2157058125ceacacaba
title: Oracle Essbase
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_essbase.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_essbase.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 941628eb44e2e45bc74f9dd8bd84f43f35b3dae8178a332bb63c8ee66c61f510
description: Connect Tableau to an Oracle Essbase database, set up the data source, and build views.
products:
  - Tableau Desktop
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Oracle Essbase

In dit artikel wordt beschreven hoe u Tableau verbindt met een Oracle Essbase-database.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- Gebruikersnaam en wachtwoord

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Oracle Essbase. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die als host fungeert voor de database.
    2. Voer uw gebruikersnaam en wachtwoord in om u aan te melden bij de server en selecteer vervolgens Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Zoek of selecteer een toepassing.
    3. Zoek of selecteer een database uit uw toepassing.
    4. Selecteer het tabblad om uw analyse te starten.

## Een schemadimensie instellen

In sommige gevallen kan de schemadimensie voor uw databron worden weergegeven in het gebied Dimensies van het deelvenster Data. Dit kan gebeuren als er een fout in de kubus zit en een ander veld wordt geïdentificeerd als de schemadimensie of als er helemaal geen schemadimensie is ingesteld. Met de schemadimensie worden de velden gedefinieerd die als meetwaarden worden opgenomen. Als u deze fout wilt corrigeren, klikt u met de rechtermuisknop op het veld en selecteert u vervolgens Instellen als schemadimensie in het contextmenu.

![Een vervolgkeuzemenu met de optie 'Instellen als schemadimensie' geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/example_essbase2.png)

## Weergaven maken met Oracle Essbase

Wanneer Tableau is verbonden met een Oracle Essbase-databron, zijn er drie belangrijke facetten waar u bekend mee zou moeten zijn:

### Generaties en niveaus

In Tableau kunt u met de generaties of de niveaus van een dimensie werken. De generaties van een dimensie zijn allemaal leden die zich op een gelijke afstand van het hoofdelement van de dimensie bevinden. De niveaus zijn allemaal leden die zich op gelijke afstand van de bladeren van de dimensie bevinden. Bij evenwichtige dimensies werkt u doorgaans met generaties. Als uw dimensie echter onregelmatig is, kan het zinvoller zijn om te navigeren met behulp van niveaus.

De generaties van elke dimensie worden standaard in het deelvenster Data weergegeven. Wanneer u een dimensie naar een container sleept, worden alle generaties die een bovenliggend element zijn van de geselecteerde generatie (alle generaties die erboven staan in de hiërarchie) automatisch opgenomen in de plaatsing.

Als u liever navigeert met behulp van de niveaus van een dimensie, klikt u met de rechtermuisknop op de naam van de dimensie en selecteert u vervolgens Hiërarchie > Niveaus.

Als u dezelfde dimensie in meerdere werkbladen gebruikt, kunt u tegelijkertijd niveaus in het ene werkblad en generaties in het andere werkblad gebruiken. Bovendien kunt u generaties en niveaus uit verschillende dimensies combineren in hetzelfde werkblad.

### Gedeelde leden

Gedeelde leden zijn dimensieleden die op meer dan één plaats in een hiërarchie voorkomen. Diet Coke kan bijvoorbeeld onderdeel zijn van de productgeneratie. Het kan echter worden gedeeld door zowel de tak light cola's als de tak cola's van de bovenliggende producthiërarchie. In de database worden de data voor Diet Coke echter slechts één keer opgeslagen.

Tableau bevat standaard gedeelde leden in alle generaties (of niveaus) van een dimensie. Dit betekent dat een gedeeld lid meerdere keren in een tabel kan voorkomen. Als u ervoor kiest om gedeelde leden uit te sluiten, worden ze slechts één keer in een tabel weergegeven. Standaard worden gedeelde leden opgenomen voor alle dimensies. Als u gedeelde leden voor een bepaalde dimensiehiërarchie wilt uitsluiten, klikt u met de rechtermuisknop op de dimensienaam in het deelvenster Data en selecteert u Gedeelde leden opnemen in het menu.

![Een contextmenu met de optie 'Gedeelde leden opnemen' ingeschakeld.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/sharedmembers1.png)

In de onderstaande afbeelding ziet u een deel van een dataweergave waarin gedeelde leden zijn opgenomen (links) en uitgesloten (rechts). In dit geval zijn light frisdranken gedeelde leden.

<table class="table--plain"><tbody><tr><td><p><b>Gedeelde leden opnemen</b></p><p>De light frisdranken worden zowel in de hiërarchie van light frisdranken als in de respectievelijke hiërarchieën van frisdranken vermeld.</p></td><td><p><b>Gedeelde leden uitsluiten</b></p><p>De light frisdranken worden slechts één keer vermeld, namelijk in de respectievelijke hiërarchieën van frisdranken.</p></td></tr><tr><td colspan="2"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/buildmanual_multidimensional_essbase1.png" alt="Twee staafdiagrammen die de verkoop van verschillende frisdrankproducten illustreren. De producten in beide tabellen zijn identiek, behalve dat in een van de tabellen drie lightdranken zijn toegevoegd."></td></tr></tbody></table>

### Het standaardlid instellen

Alle multidimensionale databronnen hebben standaardleden die worden ingesteld wanneer de databron voor het eerst wordt gemaakt. Als u merkt dat u steeds filters maakt om dezelfde specifieke data te bekijken, kan het handig zijn om het standaardlid te wijzigen. Als u bijvoorbeeld regiomanager bent voor de regio West in een bedrijf en u wilt alleen de cijfers van uw regio bekijken, kunt u het standaardlid instellen op de regio West.

Als u het standaardlid in Tableau wilt wijzigen, klikt u met de rechtermuisknop op een dimensiehiërarchie en selecteert u Standaardlid instellen.

![Een vervolgkeuzemenu met opties om een standaardlid in te stellen, leden te beschrijven, een set te maken en namen van leden te wijzigen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/default_member1.png)

In het volgende dialoogvenster selecteert u een van de volgende opties:

- Standaardlid gedefinieerd voor kubus: gebruikt het standaardlid dat is gedefinieerd toen de kubus werd gemaakt. Dit is de standaardinstelling in Tableau.
- (Alle) lid voor de hiërarchie: gebruikt het ALLE-lid als standaardlid voor de geselecteerde hiërarchie.
- Geselecteerd lid: gebruikt het lid dat u selecteert in de onderste helft van het dialoogvenster als standaardlid.

Het standaardlid bepaalt hoe u de kubus weergeeft en is daarom veel effectiever dan het toepassen van filters. Alle velden worden berekend op basis van het standaardlid dat u selecteert. Bovendien worden deze instellingen voor het standaardlid met de verbinding opgeslagen.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.