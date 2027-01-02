---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa1f2e490f2e4eab280dc84d2809be20ccc88cf9af3efb6438f64a6050a38b57
title: Dimensies en meetwaarden, blauw en groen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0a9ca09e58fd77e70d274cfe429d265150de9d49c5ffc40e1b38e5550016714
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dimensies en meetwaarden, blauw en groen

Tableau identificeert elk veld als een dimensie of meetwaarde in het deelvenster Data, afhankelijk van het type data dat het veld bevat.U gebruikt deze velden om uw analyse op te bouwen.

Zie [Dimensie en meetwaarden versus doorlopende en discrete variabelen](https://www.tableau.com/nl-nl/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) voor gerelateerde bronnen en video's.

## Over rollen en typen datavelden

Datavelden worden gemaakt op basis van de kolommen in uw databron.Aan elk veld wordt automatisch een datatype toegewezen, zoals geheel getal, tekenreeks of datum, en een rol: een discrete dimensie of continue meetwaarde (of, minder vaak, een continue dimensie of discrete meetwaarde).

- Met _dimensies_ worden de data gegroepeerd of gesegmenteerd.Dimensies bevatten doorgaans kwalitatieve waarden (zoals namen, datums of geografische data).U kunt dimensies gebruiken om uw data te categoriseren.Dimensies verlagen het detailniveau in de weergave.
- _Meetwaarden_ worden geaggregeerd.Meetwaarden doorgaans bevatten numerieke, kwantitatieve waarden die u kunt meten.Wanneer u een meetwaarde naar de weergave sleept, past Tableau een aggregatie toe op de veld.
    - Zie [Lijst met vooraf gedefinieerde aggregaties in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_aggregation.htm#AggFuncs) en [Aggregaatfuncties in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_aggregate_create.htm) voor meer informatie over aggregatie.

### Blauwe versus groene velden

Tableau geeft data anders weer in de weergave, afhankelijk van of het veld discreet of continu is)._Continu_ en _discreet_ zijn wiskundige termen.

- _Continu_ betekent 'een doorlopend geheel vormen, zonder onderbreking'.Deze velden zijn groen gekleurd.Wanneer een continu veld in de container Rijen of Kolommen wordt geplaatst, wordt er een as in de weergave gemaakt.
- _Discreet_ betekent 'individueel gescheiden en onderscheiden'.Deze velden zijn blauw gekleurd.Wanneer een discreet veld in de container Rijen of Kolommen wordt geplaatst, wordt er een koptekst in de weergave gemaakt.

### Mogelijke veldtypen in Tableau

Deze tabel toont voorbeelden van hoe de vier verschillende veldtypen er in de weergave uitzien.Bekijk de trainingsvideo [Dimensies en meetwaarden versus discrete en continue velden](https://www.tableau.com/nl-nl/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) (3 minuten) voor meer informatie over het verschil tussen deze veldtypen.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Discrete dimensies</td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/discrete_dim.png" alt="Een blauwe knop met het label 'Productnaam'"></td></tr><tr><td>Continue dimensies*</td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/continuous_dim.png" alt="Een groen veld met een continue dimensie."></td></tr><tr><td>Discrete meetwaarden</td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/discrete_meas.png" alt="Een blauwe knop met het label 'SUM(Winst)'"></td></tr><tr><td>Continue meetwaarden</td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/continuous_meas.png" alt="Een groen veld met een continue meetwaarde."></td></tr></tbody></table>

\* Dimensies met het datatype Tekenreeks of Booleaans kunnen niet continu zijn.Datums zijn de meest voorkomende continue dimensie.

### Een meetwaarde herkennen

Een visuele aanwijzing wanneer een veld een meetwaarde is, is dat de instantie van het veld in de weergave (vaak een "pill" genoemd) wordt geaggregeerd met een functie.De aggregatie wordt aangegeven vóór de veldnaam. Een voorbeeld hiervan is `AVG([Age])`.

Maar er gelden uitzonderingen:

- Datums hebben meestal granulariteitsindicatoren, zoals 'week' in `WEEK([Order Date])`, zelfs als het dimensies zijn.
- Dimensies kunnen soms worden geaggregeerd met specifieke aggregaties zoals CNT of ATTR, waardoor ze feitelijk worden omgezet in metingen.
- Tabelberekeningen zijn meetwaarden.Ze laten een deltapictogram zien en kunnen al dan niet een aggregatie bevatten: ![](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/field_tablecalc.png "Een groene veldindicator met een driehoekpictogram")
- Als de volledige weergave wordt gedesaggregeerd, zijn alle velden per definitie dimensies.Zie [Data desaggregeren](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_aggregation.htm#DisAggData) voor details.
- Als u een multidimensionale databron gebruikt, worden de velden in de databron geaggregeerd en wordt de aggregatie niet weergegeven in het veld.
    - Bij een databron van het type kubus (multidimensionale databron) zijn de mogelijkheden voor het wijzigen van datarollen beperkt.In Tableau Desktop worden kubussen alleen ondersteund in Windows.U kunt sommige meetwaarden wijzigen van continu naar discreet, maar over het algemeen kunt u de datarollen voor velden in kubusdatabronnen niet wijzigen.Zie [Kubusdatabronnen](https://help.tableau.com/current/pro/desktop/nl-nl/cubes.htm) voor meer relevante informatie.

> [!TIP]
> 
> u kunt de standaardaggregatie en andere eigenschappen en instellingen voor velden instellen.Zie [Velden in het deelvenster Data ordenen en aanpassen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_dwfeatures.htm), [Standaardinstellingen van velden bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties.htm) en [Werken met databronnen in het deelvenster Data](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_understanddatawindow.htm) voor meer informatie over het aanpassen van de velden in het deelvenster Data.

## Voorbeelden van continue en discrete velden die in een weergave worden gebruikt

Zie [Velden converteren van discreet naar continu en omgekeerd](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_convertdisctocont.htm) voor details over het converteren van velden tussen discreet en continu.

In het voorbeeld aan de linkerkant wordt een horizontale as gecreëerd langs de onderkant van de weergave omdat het veld Hoeveelheid**Continu** is.Het groene veld en de as helpen u te zien dat het een continu veld is.

In het voorbeeld aan de rechterkant heeft het veld **Hoeveelheid** de waarde Discreet.Er worden horizontale kopteksten gemaakt in plaats van een as.Het blauwe veld en de horizontale koppen helpen u te zien dat het discreet is.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;">Veld Hoeveelheid met de waarde <b>Continu</b></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Veld Hoeveelheid met de waarde <b>Discreet</b></td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/cont_disct_1.png" alt="Een lijndiagram met verkoop versus hoeveelheid."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/cont_disct_2.png" alt="Een staafdiagram met verkoop per volume."></td></tr></tbody></table>

In beide voorbeelden is het veld **Verkoop** ingesteld op **Continu**.Er ontstaat een verticale as omdat deze continu is en zich in de container Rijen bevindt.Als deze zich in de container Kolommen zou bevinden, zou de as horizontaal zijn.De aggregatie SOM geeft aan dat het een meetwaarde is.

Het ontbreken van een aggregatiefunctie in de veldnaam **Hoeveelheid** geeft aan dat het een dimensie is.

## Dimensievelden in de weergave

Vaak zijn velden uit het gebied Dimensie discreet wanneer u ze aan een weergave toevoegt, met een blauwe achtergrond.Datumdimensies en numerieke dimensies kunnen discreet of continu zijn, en alle meetwaarden kunnen discreet of continu zijn.

Wanneer u een discreet dimensieveld naar Rijen of Kolommen sleept, maakt Tableau kolom- of rijkoppen.

![Categoriedimensie met kolomkoppen voor Meubels, Kantoorartikelen en Technologie](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dim_meas1.png)

Nadat u een dimensie naar Rijen of Kolommen hebt gesleept, kunt u het veld wijzigen in een meetwaarde.Klik op het veld, kies Meetwaarde en selecteer vervolgens een aggregatie.De weergave bevat nu een continue as in plaats van kolom- of rijkoppen, en het veld is groen:

![Een horizontaal staafdiagram met de continue as voor een telling van drie categorieën](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dim_meas2.png)

Datumdimensies kunnen discreet of continu zijn.Dimensies die tekenreeksen of Booleaanse waarden bevatten, mogen niet continu zijn.

Tableau aggregeert geen dimensies.Zie [Lijst met vooraf gedefinieerde aggregaties in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_aggregation.htm#AggFuncs) voor een bespreking van de verschillende soorten aggregaties die Tableau kan uitvoeren.

In Tableau-query's worden dimensies in de weergave in SQL uitgedrukt als 'Groeperen op'-componenten.

## Hoe dimensies het detailniveau beïnvloeden in de weergave

Het detailniveau in een weergave verwijst naar hoe granulair de dimensie- en meetwaardedata in de weergave worden gegeven.

Terwijl u dimensies toevoegt aan Rijen of Kolommen, kan het aantal markeringen in de weergave toenemen.

Om te begrijpen waarom het toevoegen van dimensies het aantal markeringen in de weergave vergroot, kunt u het volgende doen:

1. Sleep Segment naar Kolommen.
    
    De statusbalk onderaan het Tableau-venster laat zien dat de weergave nu drie markeringen bevat:
    
    ![Het tabblad Databron met 3 markeringen en een tabel met 1 rij en 3 kolommen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/add_dims1.png)
    
    Deze markeringen bevatten de tijdelijke tekst `Abc`, omdat u op dit moment alleen de structuur van de weergave aan het opbouwen bent.
2. Sleep Regio naar Kolommen.
    
    Nu zijn er 12 markeringen.Drie waarden binnen Segment vermenigvuldigd met vier waarden in Regio is 12.
3. Sleep \[Verzenddatum\] naar Rijen.
    
    Het totaal bedraagt nu 57 punten (drie segmenten per vier regio's per vijf jaar is 60, maar voor drie mogelijke combinaties zijn geen data beschikbaar).
    
    We kunnen doorgaan met het toevoegen van dimensies aan Rijen en Kolommen om te zien dat het totaal aantal markeringen blijft stijgen.Het coderen van een dimensie met een eigenschap op de kaart Markeringen (zoals Kleur of Grootte) verhoogt het aantal markeringen zonder toevoeging van kopteksten.Dit gebruik van dimensies om de uitsplitsing van markeringen te bepalen, staat bekend als het instellen van het LOD (Level of Detail) of _detailniveau_.
    
    Het toevoegen van een dimensie aan een van de volgende locaties in Tableau heeft invloed op het detailniveau:
    
    ![Secties met containers en visualisatie die betrekking hebben op LOD-expressies, worden gehighlight in een leeg Tableau-dashboard.Gemarkeerde gebieden zijn pagina's, kolommen, rijen, werkbladoppervlak en de volgende markeringen op de kaart Markeringen: kleur, grootte, label, detail en pad.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calculations_lod_shelves.png)
4. De weergave bevat nu 57 afzonderlijke exemplaren van `Abc`. De weergave bestaat uit alleen maar structuur en geen inhoud.Sleep Verkoop naar Tekst om de waarden te zien.De weergave kan nu als voltooid worden beschouwd:
    
    ![Een Tableau-werkblad met een teksttabel van de som van de verkopen per segment en regio, jaar op jaar.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/add_dims2.png)

### Opmerkingen

- Soms kan het toevoegen van een meetwaarde aan de weergave het aantal markeringen in de weergave vergroten.Met bijvoorbeeld Verkoop in Rijen bedraagt het aantal markeringen 57.Maar als Winst ook in Rijen wordt geplaatst, neemt het aantal markeringen toe tot 114.Maar dit is niet hetzelfde als het wijzigen van het detailniveau van de weergave.
- Het aantal markeringen in de weergave is niet altijd hetzelfde als het vermenigvuldigen van het aantal leden van elke dimensie.Er zijn meerdere redenen waarom het aantal markeringen lager zou kunnen zijn.U kunt een markering forceren voor elke mogelijke combinatie via Ontbrekende waarden tonen.Zie [Ontbrekende waarden of lege rijen en kolommen weergeven of verbergen](https://help.tableau.com/current/pro/desktop/nl-nl/missing_values.htm) voor meer informatie over het weergeven van ontbrekende waarden.
    
    ![Contextmenu voor een as met opties om alleen waarden te behouden, uit te sluiten, te verbergen, in te zoomen, op te maken, het label te roteren, de koptekst weer te geven en ontbrekende waarden weer te geven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/add_dims3.png)

## Meetwaardevelden in de weergave

Wanneer u een meetwaarde naar de weergave sleept, wordt deze standaard geaggregeerd.Het type aggregatie varieert afhankelijk van het type weergave.Controleer altijd de aggregatie en wijzig deze indien nodig.Zie 'De standaardaggregatie wijzigen' in [Standaardinstellingen van velden bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties.htm) voor meer informatie.Zie [Data-aggregatie in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_aggregation.htm) voor meer informatie over aggregatie.

Wanneer u een continu veld uit het deelvenster Data naar Rijen of Kolommen sleept, creëert Tableau een continue as voor dat veld.

![Een horizontaal staafdiagram met de verkopen per categorie Meubels, Kantoorartikelen en Technologie](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dim_meas3.png)

Als u op het veld klikt en het wijzigt in Discreet, worden de waarden kolomkoppen.

![Tabel met discrete verkoopdata per categorie](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dim_meas4.png)

Tableau blijft waarden voor het veld aggregeren.Ook al is het veld nu discreet, is het nog steeds een meetwaarde, en Tableau aggregeert meetwaarden standaard.

In gevallen waarin Tableau een veld onjuist heeft ingedeeld als dimensie of meetwaarde, kunt u dit converteren en de rol ervan wijzigen.Als een meetwaarde niet mag worden geaggregeerd (zoals numerieke ID's), converteert u het veld naar een dimensie.

Zie [Een meetwaarde omzetten in een dimensie](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_convertdimtomeas.htm) voor gerelateerde details.

Zie [Velden converteren van discreet naar continu en omgekeerd](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_convertdisctocont.htm) voor details over het converteren van velden tussen discreet en continu.

## Hoe continue en discrete velden de weergave veranderen

_Continu_ en _discreet_ zijn wiskundige termen.Continu betekent 'een doorlopend geheel vormen, zonder onderbreking' en discreet betekent 'individueel gescheiden en verschillend'.

Velden kunnen discreet of continu zijn.Wanneer u een groen veld naar Kolommen of Rijen sleept, zijn de waarden continu en maakt Tableau een as.Wanneer u een blauw veld naar Kolommen of Rijen sleept, zijn de waarden discreet en maakt Tableau een kolom of rijkoppen.

### Continue velden produceren assen

Als een veld waarden bevat die getallen zijn die kunnen worden opgeteld, waarvan een gemiddelde kan worden bepaald of anderszins geaggregeerd, wordt het toegevoegd als meetwaardeveld in het deelvenster Data wanneer u voor het eerst verbinding maakt met een databron.Tableau gaat ervan uit dat de waarden continu zijn.

Tableau geeft een as weer wanneer u een continu veld sleept naar Rijen of Kolommen.Een as is een meetlijn die waarden tussen een minimum en een maximum weergeeft.Linialen en analoge thermometers zijn voorbeelden van fysieke objecten die op deze manier een as hebben.

Hoewel een continue as waardelabels bevat (0, 0,5, ...3,0 in de volgende afbeelding), hoeven de datamarkeringen niet uit te lijnen met deze markeringstekens.In deze afbeelding strekt de blauwe balk zich bijvoorbeeld uit tot 6,940 op de horizontale as, en niet precies 7,0.

![Een staafdiagram met de gemiddelde IMDb-beoordelingen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dim_meas5.png)

Het aantal potentiële waarden voor continue velden is onmogelijk te voorspellen.Als u bijvoorbeeld een veld hebt met de naam Beoordelingen en de initiële waarden zijn 1, 3, 3,5, 3,6 en 4, zijn dat vijf verschillende waarden.Maar als u Beoordelingen in Rijen plaatst, is de geaggregeerde waarde een zesde waarde (3,02) die pas bestond toen u het veld aan de weergave toevoegde.En als u vervolgens een filter toepast dat twee van de initiële waarden elimineert, verandert het gemiddelde naar een andere waarde.En als u dan de aggregatie verandert, ...U snapt het idee.Het aantal potentiële waarden is immens, mocht het al niet oneindig zijn.

Het feit dat een veld cijfers bevat, betekent niet automatisch dat deze waarden continu zijn.Postcodes zijn het klassieke voorbeeld: hoewel ze vaak volledig uit cijfers bestaan, zijn het feitelijk tekenreekswaarden die niet mogen worden opgeteld of waarvan een gemiddelde mag worden bepaald.Als Tableau een dergelijk veld als meetwaarde toewijst aan het deelvenster Data, sleept u het naar een dimensiegebied om het in een dimensie te veranderen.

### Discrete velden creëren kopteksten

Als een veld waarden bevat die geen getallen zijn, wordt het geïdentificeerd als een dimensie in het deelvenster Data.Tableau beschouwt de waarden als discreet.

Tableau maakt kopteksten wanneer u een discreet veld sleept naar Kolommen of Rijen.De individuele waarden voor een discreet veld worden de rij- of kolomkoppen.

### Discrete versus continue velden in filters

- Wanneer u een discreet dimensieveld neerzet in de container Filters, vraagt Tableau u te kiezen welke leden van het discrete veld u in de weergave wilt opnemen.
    
    ![Het tabblad Algemeen in het dialoogvenster Filterinstellingen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cont_disct4.png)
- Wanneer u een datumveld in Filters neerzet, kan het resultaat een discreet en continu filter zijn.Zie [Datums filteren](https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm#FilterDates) voor meer informatie.
- Wanneer u een continue meetwaarde in Filters neerzet, vraagt Tableau u eerst om een aggregatie voor het filter te kiezen.
- Wanneer u een continue dimensie neerzet in Filters (anders dan een datum), vraagt Tableau u op te geven hoe u het continue bereik van waarden wilt filteren.

Zie [Dimensies, meetwaarden en datumvelden slepen naar de container Filters](https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm#Drag) voor meer informatie over het filteren van verschillende typen velden.

### Discrete velden versus continue velden in kleur

Wanneer u een discreet veld neerzet op Kleur in de kaart Markeringen, gebruikt Tableau een categorisch palet en wordt een kleur toegewezen aan elke waarde van het veld.

Wanneer u een continu veld neerzet op Kleur, gebruikt Tableau een kwantitatieve legenda met een continu kleurenbereik.

Zie [Kleurpaletten en -effecten](https://help.tableau.com/current/pro/desktop/nl-nl/viewparts_marks_markproperties_color.htm) voor meer informatie over kleurenpaletten.