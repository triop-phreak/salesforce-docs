---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64228fc4eae9fdc36468e9a947b6d958bde502bf6b1c35bf177d75ac8270912e
title: Data uit uw weergaven filteren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/filtering.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39cb8699c9f7d7aaffd1d2dd4b767d9f11c2ba362f979e74d93c940b007484c9
description: Filter data from your views, including interactive and formatted filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data uit uw weergaven filteren

Filteren is een essentieel onderdeel van het analyseren van data.In dit artikel worden de vele manieren beschreven waarop u data uit uw weergaven kunt filteren.Er wordt ook beschreven hoe u interactieve filters in de weergave kunt weergeven en filters in de weergave kunt opmaken.

## Volgorde van bewerkingen filteren

Voordat u begint met het filteren van data in Tableau, is het belangrijk dat u de volgorde begrijpt waarin Tableau filters in uw werkmap uitvoert.

Tableau voert de acties op uw weergave uit in een heel specifieke volgorde; dit wordt de volgorde van bewerkingen genoemd.Filters worden in de volgende volgorde uitgevoerd:

1. Extractfilters
2. Databronfilters
3. Contextfilters
4. Filters op dimensies (zowel in de container Filters als in filterkaarten in de weergave)
5. Filters op meetwaarden (zowel in de container Filters als in filterkaarten in de weergave)

Zie [De volgorde van bewerkingen in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/order_of_operations.htm) voor meer informatie.

**Opmerking**: Wanneer u een discrete dimensie naar de container Filters sleept, bevat het dialoogvenster Filter vier tabbladen voor het filteren: Algemeen, Jokerteken, Voorwaarde en Boven.De instellingen op elk van deze tabbladen zijn optellend, te beginnen met het tabblad Algemeen. Wat u op elk tabblad instelt, heeft invloed op de filterresultaten op elk tabblad aan de rechterkant.Zie [Dimensies, meetwaarden en datumvelden slepen naar de container Filters](#Drag) en [Categorische data (dimensies) filteren](#Categorical) voor details over het dialoogvenster Filter.

## Selecteren of u datapunten in uw weergave wilt behouden of uitsluiten

U kunt afzonderlijke datapunten (markeringen) of een selectie van datapunten uit uw weergave filteren.Als u bijvoorbeeld een spreidingsdiagram met uitschieters hebt, kunt u deze uitsluiten van de weergave, zodat u zich beter kunt concentreren op de rest van de data.

Om markeringen uit de weergave te filteren, selecteert u één enkele markering (datapunt) of klikt en sleept u in de weergave om meerdere markeringen te selecteren.In de knopinfo die verschijnt, kunt u:

- Alleen deze behouden selecteren om alleen de geselecteerde markeringen in de weergave te behouden.
    
    ![Selecteer alleen de markeringen die u wilt behouden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/include1.gif)
- Uitsluiten selecteren om de geselecteerde markeringen uit de weergave te verwijderen.
    
    ![Selecteer markeringen die u wilt uitsluiten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/exclude1.gif)

**Opmerking:** Deze filteropties zijn niet beschikbaar als er al een filter voor Jokertekenovereenkomst is opgegeven voor hetzelfde veld.Zie [Dimensies, meetwaarden en datumvelden slepen naar de container Filters](#Drag) voor meer informatie over filters voor Jokertekenovereenkomst.

## Kopteksten selecteren om data te filteren

U kunt ook kopteksten selecteren om deze uit uw weergave te filteren.

Als u hele rijen of kolommen met data uit uw weergave wilt filteren, selecteert u de koptekst in de weergave.Selecteer Uitsluiten of Alleen deze behouden voor de geselecteerde data op de knopinfo die verschijnt.

Wanneer u een tabelkop selecteert die deel uitmaakt van een hiërarchie, worden alle kopteksten op het volgende niveau ook geselecteerd.De weergave die hieronder wordt getoond, bestaat bijvoorbeeld uit twee niet-gerelateerde dimensies die in de container Kolommen zijn geplaatst en twee niveaus van dezelfde hiërarchie die in de container Rijen zijn geplaatst.

De geselecteerde rijkoppen bevatten het lid Meubelen van de dimensie Categorie en de leden Binders en Labels van de dimensie Subcategorie.Wanneer u 'Meubelen' selecteert, worden alle leden van het volgende (binnenste) niveau in de hiërarchie automatisch geselecteerd.In dit geval zijn dat de leden Boekenkasten, Stoelen, Meubilair en Tafels.

![Een tabel met verkoopcijfers per productcategorie en staat, waarbij specifieke merken zijn gemarkeerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/selection1.png)

## Dimensies, meetwaarden en datumvelden slepen naar de container Filters

Een andere manier om een filter te maken, is door een veld rechtstreeks vanuit het deelvenster Data naar de container Filters te slepen.

![Sleep een tabel naar de kaart Filters.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filtering-drag.gif)

Wanneer u een veld toevoegt aan de container Filters, wordt het dialoogvenster Filter geopend, zodat u het filter kunt definiëren.Het dialoogvenster Filter verschilt afhankelijk van of u categorische data (dimensies), kwantitatieve data (meetwaarden) of datumvelden wilt filteren.

### Categorische data (dimensies) filteren

Dimensies bevatten discrete categorische data. Het filteren van dit type veld houdt daarom doorgaans in dat u de waarden selecteert die u wilt opnemen of uitsluiten.

Wanneer u een dimensie vanuit het deelvenster Data naar de container Filters in Tableau Desktop sleept, wordt het volgende dialoogvenster Filter weergegeven:

![Een filtervenster met opties om in een lijst te selecteren, een aangepaste waardelijst in te voeren of alle waarden te gebruiken, samen met samenvattende informatie en de knop OK.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filtering-drag1.png)

- **Algemeen**: Gebruik het tabblad Algemeen om de waarden te selecteren die u wilt opnemen of uitsluiten.
- **Jokerteken**: Gebruik het tabblad Jokerteken om een patroon te definiëren waarop u wilt filteren.Wanneer u bijvoorbeeld op e-mailadressen filtert, wilt u wellicht alleen e-mails van een specifiek domein opnemen.U kunt een jokertekenfilter definiëren dat eindigt op "@gmail.com", zodat alleen Google-e-mailadressen worden opgenomen.
- **Voorwaarde**: Gebruik het tabblad Voorwaarde in het dialoogvenster Filter om regels te definiëren waarop u wilt filteren.In een weergave waarin bijvoorbeeld de gemiddelde eenheidsprijs voor een verzameling producten wordt getoond, wilt u mogelijk alleen de producten tonen waarvan de gemiddelde eenheidsprijs hoger is dan of gelijk is aan $ 25.U kunt de ingebouwde besturingselementen gebruiken om een voorwaarde te schrijven of u kunt een aangepaste formule schrijven.
- **Boven**: Gebruik het tabblad Boven in het dialoogvenster Filter om een formule te definiëren die de data berekent die in de weergave worden opgenomen.U kunt er bijvoorbeeld voor kiezen om in een weergave waarin de gemiddelde verzendtijd voor een verzameling producten wordt getoond, alleen de 15 producten met de hoogste (of laagste) verkoopcijfers weer te geven.In plaats van een specifiek bereik voor Verkoop te moeten definiëren (bijvoorbeeld groter dan $ 100.000), kunt u een limiet (bovenste 15) definiëren die relatief is ten opzichte van de andere leden in het veld (producten).

**Belangrijke opmerking**: Elk tabblad voegt extra definities toe aan uw filter.U kunt er bijvoorbeeld voor kiezen om waarden uit te sluiten op het tabblad Algemeen en om limieten toe te voegen op het tabblad Boven.Selecties en configuraties van beide tabbladen worden op uw filter toegepast.  
  
U kunt de definities van uw filter op elk gewenst moment bekijken onder Samenvatting op het tabblad Algemeen.

### Kwantitatieve data (meetwaarden) filteren

Meetwaarden bevatten kwantitatieve data. Als u dit type veld wilt filteren, moet u doorgaans een bereik van waarden selecteren die u wilt opnemen.

Wanneer u een meetwaarde vanuit het deelvenster Data naar de container Filters in Tableau Desktop sleept, wordt het volgende dialoogvenster weergegeven:

![Het dialoogvenster Veld filteren met opties voor het filteren op verkoopdata.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filtering-drag2.png)

Selecteer hoe u het veld wilt aggregeren en klik vervolgens op Volgende.

In het volgende dialoogvenster krijgt u de mogelijkheid om vier typen kwantitatieve filters te maken:

**Waardenbereik**: Selecteer de optie Waardenbereik om de minimum- en maximumwaarden van het bereik op te geven die in de weergave moeten worden opgenomen.De waarden die u opgeeft, worden opgenomen in het bereik.

**Ten minste**: Selecteer de optie Ten minste om alle waarden op te nemen die groter zijn dan of gelijk zijn aan een opgegeven minimumwaarde.Dit type filter is handig wanneer de data vaak wijzigen en het daarom niet mogelijk is een bovengrens op te geven.

**Ten hoogste**: Selecteer de optie Ten hoogste om alle waarden op te nemen die kleiner zijn dan of gelijk zijn aan een opgegeven maximumwaarde.Dit type filter is handig wanneer de data vaak wijzigen en het daarom niet mogelijk is een ondergrens op te geven.

**Speciaal**: Selecteer de optie Speciaal om te filteren op Null-waarden.Neem alleen Null-waarden, Niet-null-waarden of Alle waarden op.

**Opmerking:** Als u over een grote databron beschikt, kan het filteren van meetwaarden leiden tot een aanzienlijke verslechtering van de prestaties.Soms is het veel efficiënter om te filteren door een set te maken die de meetwaarde bevat en vervolgens een filter op de set toe te passen.Zie [Sets maken](https://help.tableau.com/current/pro/desktop/nl-nl/sortgroup_sets_create.htm) voor meer informatie over sets.

### Datums filteren

Wanneer u een datumveld vanuit het deelvenster Data naar de container Filters in Tableau Desktop sleept, wordt het volgende dialoogvenster Veld filteren weergegeven:

![Het dialoogvenster Veld filteren met opties voor het filteren op besteldatum.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filtering-drag3.png)

U kunt selecteren of u wilt filteren op een relatieve datum, wilt filteren op een datumbereik of discrete datums wilt selecteren om uit de weergave te filteren.

- **Relatieve datums filteren**: Klik op Relatieve datums om een datumbereik te definiëren dat wordt bijgewerkt op basis van de datum en tijd waarop u de weergave opent.U wilt bijvoorbeeld de verkopen van het jaar tot nu toe, alle records van de afgelopen 30 dagen of de vorige week afgesloten bugs bekijken.Relatieve datumfilters kunnen ook relatief zijn ten opzichte van een specifieke ankerdatum in plaats van vandaag.
- **Een datumbereik filteren**: Selecteer Datumbereik om een vast datumbereik te definiëren waarop u wilt filteren.U wilt bijvoorbeeld alle orders zien die tussen 1 maart 2009 en 12 juni 2009 zijn geplaatst.
- **Discrete datums filteren**: Selecteer een discrete datumwaarde in het dialoogvenster als u volledige datumniveaus wilt opnemen.Als u bijvoorbeeld Kwartalen selecteert, kunt u ervoor kiezen om specifieke kwartalen (bijvoorbeeld K1, K2, K3, K4) uit uw weergave te filteren, ongeacht het jaar.
    
    **Vooraf ingestelde laatste datum**: Als u er zeker van wilt zijn dat alleen de meest recente datum in een databron wordt geselecteerd in het filter wanneer de werkmap wordt gedeeld of geopend, selecteert u een discrete datum zoals Maand/Dag/Jaar of Discrete datums en selecteert u vervolgens op het tabblad Algemeen de optie Filter op de laatste datumwaarde wanneer de werkmap wordt geopend.
    
    ![Het dialoogvenster Veld filteren met opties voor het filteren op besteldatum, waarbij de optie Discrete datum is geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filterpreset-discretedate-1.png)![Het filtervenster met de datum 30 december 2017 geselecteerd in een datumlijst en de optie om te filteren op de laatste datumwaarde waarop de werkmap is geopend, geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filterpreset-discretedate-2.png)
    
    **Opmerkingen**: Wanneer u filtert op de laatste datumwaarde, is deze instelling alleen van toepassing op databronfilters in een werkmap.  
      
    In de volgorde van bewerkingen geldt het laatste datumfilter voor de hele werkmap, terwijl contextfilters gelden per werkblad.De laatste datum wordt bepaald direct nadat de werkmap voor het eerst wordt geopend, na de databronfilters, maar vóór de contextfilters.Op dat moment wordt de datum ingesteld en wordt de laatste vooraf ingestelde datum gebruikt als dimensiefilter.  
      
    Als u extra filters in weergaven gebruikt (waaronder relatieve datumfilters en contextfilters), kan de instelling voor de laatste datumwaarde resulteren in een lege weergave zonder data wanneer die extra filters geen data selecteren uit de laatste datum in de database.  
      
    Op Tableau Server en Tableau Cloud worden voorinstellingen toegepast wanneer de weergave voor het eerst in de browser wordt geladen, maar niet wanneer de browser of data worden vernieuwd.
- **Individuele datums filteren**: Selecteer individuele datums om specifieke datums uit uw weergave te filteren.
- **Extra datumfilteropties**: Wanneer u Relatieve datums of Datumbereik selecteert, wordt het dialoogvenster Filter geopend.In dat dialoogvenster kunt u een begindatum of einddatum definiëren.U kunt ook Speciaal selecteren om datums met null-waarden, datums zonder null-waarden of alle datums op te nemen.

### Tabelberekeningen filteren

Als u een filter voor tabelberekening wilt maken, maakt u een berekend veld en plaatst u dat veld in de container Filters.

Filters die gebaseerd zijn op tabelberekeningen filteren de onderliggende data in de dataset niet, omdat tabelberekeningsfilters als laatste in de volgorde van bewerkingen worden toegepast.Dit betekent dat Tableau eerst alle tabelberekeningen in de weergave evalueert en vervolgens tabelberekeningsfilters toepast op de resultaten in de huidige weergave.

#### Tabelberekeningsfilter toepassen op totalen

Wanneer u totalen in een weergave toont en u wilt dat een tabelberekeningsfilter op de totalen wordt toegepast, kunt u Toepassen op totalen selecteren in het vervolgkeuzemenu voor dat filter (in de container Filters).Met deze optie kunt u bepalen wanneer een tabelberekeningsfilter op totalen moet worden toegepast.

![Een vervolgkeuzemenu voor een filterpil met de optie Toepassen op totalen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/table_calc_filter_applytototals2.png)![Een vervolgkeuzemenu voor een filterpil met de optie Toepassen op totalen geselecteerd](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/table_calc_filter_applytototals3.png)

Deze optie is beschikbaar wanneer u totalen in de weergave toont en u een tabelberekeningsfilter aan de weergave toevoegt.Selecteer Toepassen op totalen om het tabelberekeningsfilter toe te passen op alle resultaten in de tabel, inclusief de totalen.

## Interactieve filters weergeven in de weergave

Wanneer een interactief filter wordt getoond, kunt u snel data in de weergave opnemen of uitsluiten.

**Opmerking**: Bij webauthoring worden interactieve filters automatisch toegevoegd aan de weergave wanneer u een veld naar de container Filters sleept.

**Een filter tonen in de weergave:**

1. Klik in de weergave op het vervolgkeuzemenu van het veld en selecteer Filter tonen.

![Filter weergeven op een werkblad.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/show_filter1.gif)

Het veld wordt automatisch toegevoegd aan de container Filters (als het nog niet wordt gefilterd) en er verschijnt een filterkaart in de weergave.Gebruik de kaart om uw data te filteren.

**Opmerking:** In Tableau Desktop kunt u een interactief filter toevoegen aan de weergave voor een veld dat momenteel niet in de weergave wordt gebruikt.Om dit te doen, klikt u in het deelvenster Data op het vervolgkeuzemenu van het veld en selecteert u vervolgens Filter tonen.

## Opties instellen voor interactie met en uiterlijk van filterkaarten

Nadat u een filter toont, zijn er verschillende opties waarmee u kunt bepalen hoe het filter werkt en wordt weergegeven.U krijgt toegang tot deze opties door te klikken op het vervolgkeuzemenu in de rechterbovenhoek van de filterkaart in de weergave.

![Contextmenu voor snel filteren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/quickfilter_2.png)

Sommige opties zijn beschikbaar voor alle soorten filters, en andere zijn afhankelijk van of u een categorisch veld (dimensie) of een kwantitatief veld (meetwaarde) filtert.

U kunt aanpassen hoe filters worden weergegeven in de weergave, in dashboards of wanneer ze worden gepubliceerd naar Tableau Server of Tableau Cloud.

#### Hier zijn enkele algemene filterkaartopties:

- Filter bewerken: Met deze optie opent u het hoofddialoogvenster Filter, zodat u het filter verder kunt verfijnen door voorwaarden en limieten toe te voegen.
- Filter verwijderen: Verwijdert het filter uit de container Filters en verwijdert de filterkaart uit de weergave.
- Toepassen op werkbladen: Hiermee kunt u opgeven of het filter alleen op het huidige werkblad moet worden toegepast of over meerdere werkbladen moet worden gedeeld.Zie [Filters toepassen op meerdere werkbladen](https://help.tableau.com/current/pro/desktop/nl-nl/filtering_global.htm) voor meer informatie.
- Filters opmaken (alleen Tableau Desktop): Past het lettertype en de kleuren van alle snelfilterkaarten in de weergave aan.
- Alleen relevante waarden: Geeft aan welke waarden in het filter moeten worden getoond.Wanneer u deze optie selecteert, worden andere filters in overweging genomen en worden alleen waarden getoond die aan deze filters voldoen.Een filter op Staat zal bijvoorbeeld alleen de oostelijke staten weergeven als een filter op Regio is ingesteld.U kunt de schakelaar bovenaan de filterkaart gebruiken om te schakelen tussen deze optie en de optie Alle waarden in database.
- Alle waarden binnen een hiërarchie: Geeft aan welke waarden in het filter moeten worden getoond.Wanneer u een filter maakt op basis van een hiërarchisch veld, is deze optie standaard geselecteerd.Filterwaarden worden weergegeven op basis van de relevantie van de bovenliggende/onderliggende relaties in de hiërarchie.
- Alle waarden in de database: Geeft aan welke waarden in het filter moeten worden getoond.Wanneer u deze optie selecteert, worden alle waarden in de database getoond, ongeacht de andere filters in de weergave.
- Alle waarden in context (alleen Tableau Desktop): Wanneer een van de filters in de weergave een contextfilter is, selecteert u deze optie voor een ander filter om alleen waarden weer te geven die via het contextfilter gaan.Zie [Contextfilters gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/filtering_context.htm#f) voor meer informatie.
- Waarden opnemen: Wanneer deze optie is geselecteerd, worden de selecties in de filterkaart opgenomen in de weergave.
- Waarden uitsluiten: Wanneer deze optie is geselecteerd, worden de selecties in de filterkaart uitgesloten van de weergave.
- Kaart verbergen (alleen Tableau Desktop): Verbergt de snelfilterkaart, maar verwijdert het filter niet uit de container Filters.

### Filterkaartmodi

U kunt het uiterlijk en de interactie van uw filterkaart in de weergave bepalen door een filterkaartmodus te selecteren.

Om een filterkaartmodus te selecteren, klikt u in de weergave op het vervolgkeuzemenu op de filterkaart en selecteert u vervolgens een modus uit de lijst.

![Geef een filter als een lijst met één waarde weer, met een schuifregelaar.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/show_filter2.gif)

De typen filterkaartmodi die u in de lijst met opties ziet, zijn afhankelijk van of uw filter op een dimensie of een meetwaarde is gericht.Hieronder vindt u korte beschrijvingen van de typen filterkaartmodi die beschikbaar zijn voor dimensies en meetwaarden.

#### Voor dimensies kunt u kiezen uit de volgende filtermodi:

- **Enkele waarde (lijst)**: Geeft de waarden van het filter weer als een lijst met keuzerondjes waarbij slechts één waarde tegelijk kan worden geselecteerd.
- **Enkele waarde (vervolgkeuzelijst)**: Geeft de waarden van het filter weer in een vervolgkeuzelijst waarin slechts één waarde tegelijk kan worden geselecteerd.
- **Enkele waarde (schuifregelaar)**: Geeft de waarden van het filter weer over het bereik van een schuifregelaar.Er kan slechts één waarde tegelijk worden geselecteerd.Deze optie is handig voor dimensies met een impliciete volgorde, zoals datums.
- **Meerdere waarden (lijst)**: Geeft de waarden in het filter weer als een lijst met selectievakjes waarin meerdere waarden kunnen worden geselecteerd.
- **Meerdere waarden (vervolgkeuzelijst)**: Geeft de waarden van het filter weer in een vervolgkeuzelijst waarin meerdere waarden kunnen worden geselecteerd.
- **Meerdere waarden (aangepaste lijst)**: Geeft een tekstvak weer waarin u een paar tekens kunt typen en naar de waarde kunt zoeken.U kunt er ook voor kiezen om een lijst met waarden in het tekstvak te typen of te plakken om zo een aangepaste lijst met waarden te maken die opgenomen moet worden.
- **Jokertekenovereenkomst**: Geeft een tekstvak weer waarin u een paar tekens kunt typen.Alle waarden die overeenkomen met deze tekens, worden automatisch geselecteerd.U kunt het sterretje als een jokerteken gebruiken.U kunt bijvoorbeeld "tabblad\*" typen om alle waarden te selecteren die beginnen met de letters "tabblad".Patroonovereenkomst is niet hoofdlettergevoelig.Als u een multidimensionale databron gebruikt, is deze optie alleen beschikbaar bij het filteren van hiërarchieën en kenmerken op één niveau.

**Opmerking:** Wanneer u via een browser verbinding maakt met Tableau Cloud of Tableau Server, geeft het vervolgkeuzemenu voor zoeken in interactieve filters voor dimensies slechts 100 resultaten weer.Bij gebruik van hetzelfde vervolgkeuzemenu in Tableau Desktop, bestaat deze beperking niet.  
  
U kunt voorkomen dat waarden kunstmatig worden verwijderd door extra filtercriteria te gebruiken om de waarden in het filtermenu te beperken.Gebruik bijvoorbeeld sequentiële filters waarbij het filter met hoge kardinaliteit is ingesteld op Alleen relevante waarden (zie [Opties instellen voor interactie met en uiterlijk van filterkaarten](#SetOptions) hierboven).Als u zoekt naar een student wiens naam 'Jo' bevat, probeer dan niet het hele studentenveld te filteren door te zoeken op 'Jo', maar filter eerst op het relevante cijfer en laat vervolgens in het veld voor de namen van studenten alleen relevante resultaten weergeven.

#### Voor meetwaarden kunt u kiezen uit de volgende filtermodi:

- **Waarden-/datumbereik**: Toont de gefilterde waarden als een paar schuifregelaars die u kunt aanpassen om meer waarden op te nemen of uit te sluiten.Klik op de aflezingen van de boven- en ondergrenswaarde om de waarden handmatig in te voeren.
    
    Het donkere gedeelte binnen het schuifbalkbereik wordt de gegevensbalk genoemd.Het geeft het bereik aan waarin de datapunten zich daadwerkelijk in de weergave bevinden.Gebruik deze indicator om een filter te bepalen dat geschikt is voor de data in uw databron.U kunt bijvoorbeeld het veld Verkoop filteren, zodat alleen waarden tussen $ 200.000 en $ 500.000 worden opgenomen, maar uw weergave bevat alleen waarden tussen $ 250.000 en $ 320.000.Het bereik van de data die u in de weergave kunt zien, wordt aangegeven door de gegevensbalk, terwijl de schuifregelaars het bereik van het filter tonen.
- **Opmerking:** gegevensbalken verschijnen alleen in een filter als u exact hetzelfde veld en aggregatieniveau in de weergave gebruikt (zoals in de container Kolommen, de container Rijen of de kaart Markeringen).Een filter op SUM(Verkoop) zal bijvoorbeeld alleen gegevensbalken weergeven als SUM(Verkoop) in de weergave wordt gebruikt.Als de weergave AVG(Verkoop) gebruikt, worden gegevensbalken niet weergegeven omdat de aggregaties niet overeenkomen.
- **Ten minste/Begindatum**: Toont één schuifregelaar met een vaste minimumwaarde.Met deze optie kunt u een filter maken met een open bereik.
- **Ten hoogste/Einddatum**: Toont een schuifregelaar met een vaste maximumwaarde.Met deze optie kunt u een filter maken met een open bereik.
- **Relatief ten opzichte van nu**: Met deze optie krijgt u een besturingselement te zien waarmee u een dynamisch datumbereik kunt definiëren dat wordt bijgewerkt op basis van het moment waarop u de weergave opent.De optie is alleen beschikbaar voor filters op continue datumvelden.
- **Door perioden bladeren**: Toont algemene datumbereiken, zoals de afgelopen dag, week, maand, drie maanden, een jaar en vijf jaar.Deze optie is alleen beschikbaar voor filters op continue datumvelden.

**Opmerking**: Wanneer u een filter voor Meetwaarden of Namen van meetwaarden als een lijst met één waarde weergeeft, wordt het filter automatisch omgezet naar een lijst met meerdere waarden als u Alles selecteert.Zie [Meetwaarden en namen van meetwaarden](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_understanddatawindow_meavalues.htm) voor informatie over meetwaarden en namen van meetwaarden.  

### Filterkaarten aanpassen

Naast de algemene filteropties en de filtermodi, bepaalt u in Tableau Desktop ook hoe uw filter wordt weergegeven in het werkblad, op dashboards of wanneer u het op internet publiceert.

Om filters aan te passen, klikt u op het vervolgkeuzemenu van de filterkaart en selecteert u Aanpassen.

![Menu Filter bewerken en opties onder Aanpassen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filter_settings.png)

U kunt kiezen uit de volgende opties:

- **"Alle" waarden tonen**: Schakelt tussen het wel of niet tonen van de optie "Alles" die standaard wordt weergegeven in lijsten met meerdere waarden en lijsten met enkele waarden.
- **Zoekknop tonen**: Schakelt tussen het wel of niet tonen van de zoekknop bovenaan het filter.
- **Opnemen/uitsluiten tonen**: Schakelt tussen het wel of niet tonen van de opdrachten Waarden opnemen en Waarden uitsluiten in het filterkaartmenu.Wanneer dit wordt getoond, kunnen gebruikers het filter schakelen tussen de modi opnemen en uitsluiten.
- **Besturingstypen tonen**: Schakelt tussen het wel of niet toestaan dat gebruikers het getoonde type snelfilter wijzigen.Wanneer dit wordt getoond, kan een gebruiker bijvoorbeeld een lijst met meerdere waarden wijzigen in een compacte lijst.
- **Knop Meer/minder tonen**: Schakelt tussen het wel of niet tonen van de knop Meer/minder ![Een menupictogram.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/customize_qfilter3.png) bovenaan het filter.
- De knop Alle waarden tonen: schakelt tussen het wel of niet weergeven van de knop Alle waarden tonen ![Een filterpictogram met een rode X.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/customize_qfilter2.png) op de filterkaart.
    
    Wanneer data worden uitgesloten van het filter, verschijnt de kleine rode "x" op de knop Alle waarden tonen.Wanneer alle waarden worden getoond, verdwijnt de rode "x".
    
    ![Verwijder het filter om alle waarden weer te geven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/filter_showallvalues.gif)
- **Knop Toepassen tonen**: Schakelt tussen het wel of niet tonen van de knop Toepassen onderaan het filter.Wanneer deze optie wordt getoond, worden wijzigingen in het filter pas toegepast nadat u op de knop hebt geklikt.Wijzigingen die in behandeling zijn, worden aangegeven met een groene kleur.Deze optie is alleen beschikbaar in lijsten met meerdere waarden en vervolgkeuzelijsten.Deze optie is beschikbaar in webauthoring.
- Aflezingen tonen: Bepaalt of de minimum- en maximumwaarden als tekst boven een waardenbereik worden weergegeven.U kunt de aflezingen gebruiken om handmatig een nieuwe waarde in te typen in plaats van de schuifregelaars te gebruiken.
- Schuifregelaar tonen: Bepaalt of de schuifregelaar wordt weergegeven.Wanneer deze optie is gewist, geeft het filter alleen de aflezingen weer.
- Besturingselementen null-waarden tonen: Toont een vervolgkeuzelijst waarmee u kunt bepalen hoe het filter omgaat met null-waarden.U kunt kiezen uit waarden in een bereik, waarden in een bereik en null-waarden, alleen null-waarden, niet-null-waarden of alle waarden.
- **Opmerking:** Niet alle bovenstaande opties zijn beschikbaar voor weergaven die zijn gepubliceerd naar Tableau Server of Tableau Cloud.

## Zie ook

- [Data uit databronnen filteren](https://help.tableau.com/current/pro/desktop/nl-nl/filtering_datasource.htm)
- [Toegang beperken op datarijniveau](https://help.tableau.com/current/pro/desktop/nl-nl/publish_userfilters.htm)

## Andere artikelen in deze sectie