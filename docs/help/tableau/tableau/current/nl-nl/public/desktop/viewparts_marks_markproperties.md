---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be0ce65057eec9f7dcf1c419e52f93ec641a6a8ca2d2e52951f158c11279969f
title: Het uiterlijk van markeringen in de weergave beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/viewparts_marks_markproperties.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 593282666be8db5799c51bd428b8c26f6208afd2d651d64d351e90872d31e695
description: Control color, size, shape, and text of marks using the Marks card.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het uiterlijk van markeringen in de weergave beheren

Beheer met de kaart Markeringen de kleur, grootte, vorm, details, tekst en knopinfo voor markeringen in de weergave. Sleep velden naar knoppen op de kaart Markeringen om de markeringsdata te coderen. Klik op de knoppen op de kaart Markeringen om de markeringseigenschappen te openen. Zie [Het type markering in de weergave wijzigen](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_marktypes.htm) en [De kaart Markeringen](https://help.tableau.com/current/public/desktop/nl-nl/buildmanual_shelves.htm#Marks) voor meer informatie over markeringen.

**Opmerking**: de volgorde van de dimensievelden op de kaart Markeringen is hiërarchisch van boven naar beneden en heeft invloed op de sortering in de weergave. Tableau houdt bij het ordenen van markeringen in de weergave eerst rekening met het bovenste dimensieveld. Vervolgens worden de dimensies eronder op de kaart Markeringen in aanmerking genomen.

## Kleuren toewijzen aan markeringen

Als u een kleur wilt toewijzen aan markeringen in de weergave, voert u een van de volgende handelingen uit:

- Klik op de kaart Markeringen op Kleur en selecteer in het menu een kleur.
    
    Hiermee worden alle markeringen in de weergave bijgewerkt naar de kleur die u kiest. Alle markeringen hebben een standaardkleur, zelfs als er op de kaart Markeringen geen velden op Kleur zijn geplaatst. Voor de meeste markeringen is blauw de standaardkleur. Voor tekst is zwart de standaardkleur.
- Sleep vanuit het deelvenster **Data** een veld naar Kleur op de kaart Markeringen.
    
    Tableau past verschillende kleuren toe op markeringen op basis van de waarden en leden van het veld. Als u bijvoorbeeld een discreet veld (een blauw veld), zoals Categorie, op Kleur neerzet, worden de markeringen in de weergave uitgesplitst per categorie en wordt aan elke categorie een kleur toegewezen.
    
    ![Sleep een dimensieveld op een kleur op de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/colors1.gif)
    
    Als u een continu veld, zoals SUM(Verkoop), op Kleur neerzet, wordt elke markering in de weergave gekleurd op basis van de waarde aan verkopen.
    
    ![Sleep een meetwaardeveld op een kleur op de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/colors2.gif)

### Kleuren bewerken

Als u het kleurenpalet wilt wijzigen of wilt aanpassen hoe kleur op uw markeringen wordt toegepast, doet u het volgende:

- Klik op de kaart Markeringen op Kleur \> Kleuren bewerken.

Zie [Kleurpaletten en -effecten](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties_color.htm) voor meer informatie over kleurpaletten.

## Het formaat van markeringen wijzigen

Als u het formaat van de markeringen in de weergave wilt wijzigen, voert u een van de volgende handelingen uit:

- Klik op de kaart Markeringen op Formaat en beweeg de schuifregelaar vervolgens naar links of rechts.
    
    ![De schuifregelaar voor het formaat van Markeringen bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/size3.png)
    
    De schuifregelaar voor Formaat heeft op verschillende manieren invloed op verschillende markeringen, zoals in de volgende tabel wordt beschreven.
    
    | Markeringstype | Beschrijving |
    | --- | --- |
    | Cirkel, vierkant, vorm, tekst | Maakt de markering groter of kleiner. |
    | Staaf, Gantt-staaf | Maakt staven breder of smaller. |
    | Lijn | Maakt lijnen dikker of dunner. |
    | Veelhoek | U kunt de grootte van een veelhoek niet wijzigen. |
    | Taart | Maakt de totale omvang van de taart groter en kleiner. |
    
    Het formaat van uw dataweergave wordt niet gewijzigd wanneer u markeringen wijzigt met de schuifregelaar voor Formaat. Als u echter het formaat van de weergave wijzigt, kan de grootte van de markering ook veranderen omdat deze wordt aangepast aan de nieuwe opmaak. Als u bijvoorbeeld de tabel groter maakt, worden de markeringen mogelijk ook groter.
- Sleep vanuit het deelvenster **Data** een veld naar Formaat op de kaart Markeringen.
    
    ![Sleep een dimensieveld op een formaat op de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/size1.gif)

Wanneer u een discreet veld op de kaart Markeringen op Formaat plaatst, scheidt Tableau de markeringen op basis van de leden in de dimensie en wordt aan elk lid een unieke grootte toegewezen. Omdat grootte een inherente volgorde heeft (van klein naar groot), werken categorische formaten het beste voor geordende data, zoals jaren of kwartalen.

Bij data die op grootte worden gecodeerd worden bij een discreet veld de markeringen op dezelfde manier gescheiden als bij de eigenschap Details en wordt vervolgens aanvullende informatie (een grootte) gegeven voor elke markering. Zie [Markeringen in de weergave scheiden op basis van dimensieleden](#DetailProp) voor meer informatie. Wanneer u codering voor categorische grootte toevoegt aan een weergave, geeft Tableau een legenda weer met de grootten die aan elk lid in het veld zijn toegewezen in het doel Formaat. U kunt de manier waarop deze formaten worden verdeeld, wijzigen via het dialoogvenster Formaten bewerken.

Wanneer u een continu veld op de kaart Markeringen op Formaat plaatst, krijgt in Tableau elke markering een andere grootte met behulp van een continu bereik. De kleinste waarde krijgt de kleinste markering toegewezen en de grootste waarde de grootste markering.

Wanneer u codering voor kwantitatieve grootte toevoegt aan de weergave, geeft Tableau een legenda weer met het bereik van waarden waaraan grootten worden toegewezen. U kunt de manier waarop deze formaten worden verdeeld, wijzigen via het dialoogvenster Formaten bewerken.

### Het formaat van markeringen bewerken

Als u de grootte van markeringen wilt bewerken of wilt wijzigen hoe de grootte wordt toegepast op markeringen in de weergave, doet u het volgende:

1. Klik op de legendakaart voor Formaat (die wordt weergegeven wanneer u een veld toevoegt aan Formaat op de kaart Markeringen) op de vervolgkeuzepijl in de rechterhoek en selecteer Formaten bewerken.
    
    ![Formaat bewerken vanuit de besturingselementen van de legenda.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/size2.gif)
    
    Zie [Legenda's](https://help.tableau.com/current/public/desktop/nl-nl/view_parts.htm#Legends) voor meer informatie over legenda's.
2. Breng in het dialoogvenster Formaten bewerken dat wordt weergegeven uw wijzigingen aan en klik vervolgens op OK.
    
    De beschikbare opties zijn afhankelijk van het feit of het veld dat op Formaat wordt toegepast, een continu of discreet veld is.
    
    Voor continue velden kunt u het volgende doen:
    
    - Klik voor Formaten variëren op het vervolgkeuzemenu en selecteer een van de volgende opties:
        
        - Automatisch: hiermee selecteert u de toewijzing die het beste bij uw data past. Als de data numeriek zijn en het getal nul niet overschrijden (allemaal positief of allemaal negatief), wordt de toewijzing 'Vanaf nul' gebruikt. Anders wordt de toewijzing 'Op bereik' gebruikt.
        - Op bereik: hierbij gebruikt u de minimum- en maximumwaarden in de data om de verdeling van de grootten te bepalen. Als een veld bijvoorbeeld de waarden 14 tot en met 25 heeft, worden de grootten over dit bereik verdeeld.
        - Vanaf nul : de grootten worden geïnterpoleerd vanaf nul, waarbij de maximale markeringsgrootte wordt toegewezen aan de absolute waarde van de datawaarde die het verst van nul af ligt.
    - Gebruik de bereikschuifregelaar om de verdeling van de grootten aan te passen. Wanneer de toewijzing Vanaf nul wordt geselecteerd in het vervolgkeuzemenu Formaten variëren, is de onderste schuifregelaar uitgeschakeld omdat deze altijd op nul wordt gezet.
    - Selecteer Omgekeerd om de grootste markering aan de kleinste waarde en de kleinste markering aan de grootste waarde toe te wijzen. Deze optie is niet beschikbaar als u formaten vanaf nul toewijst, omdat de kleinste markering altijd aan nul wordt toegewezen.
    - Als u de verdeling van de formaten wilt wijzigen, schakelt u de selectievakjes Startwaarde in legenda en Eindwaarde voor bereik in en typt u de begin- en eindwaarden voor het bereik.
        
        ![Het dialoogvenster Markeringsgrootte bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/size_shelf3.png)
        
        **Voor discreet velden kunt u het volgende doen:**
        
        - Gebruik de bereikschuifregelaar om de verdeling van de grootten aan te passen.
        - Selecteer Omgekeerd om de grootste markering aan de kleinste waarde en de kleinste markering aan de grootste waarde toe te wijzen.
            
            ![Het dialoogvenster Markeringsgrootte bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/size_shelf4.png)

### Bepaling van grootte van markering voor continue as

Voor weergaven met het markeringstype Staaf en met continue (groene) velden in zowel Rijen als Kolommen ondersteunt Tableau aanvullende opties en standaardinstellingen voor het bepalen van de grootte van de staafmarkeringen op de as waaraan de staven zijn verankerd.

- De staafmarkeringen in histogrammen zijn standaard continu (zonder spaties tussen de markeringen) en worden aangepast aan de grootte van de bins. Zie [Een histogram maken](https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_histogram.htm) voor een voorbeeld.
- Als er een veld op Formaat is geplaatst, kunt u de breedte bepalen van de staafmarkeringen op de as waar de staven verankerd zijn door het veld te gebruiken dat op Formaat is geplaatst. Als u dit wilt doen, klikt u op de kaart Formaat en selecteert u **Vast**.
    
    ![Het dialoogvenster Markeringsgrootte bewerken met een vaste breedte en een veld voor het formaat.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sizing_fieldonsize.png)
- Als er geen veld op Formaat is geplaatst, kunt u de breedte van de staafmarkeringen op de as waaraan de staven zijn verankerd, opgeven in as-eenheden. Als u dit wilt doen, klikt u op de kaart Formaat, kiest u **Vast**, en typt u vervolgens een getal in het veld **Breedte in as-eenheden**.
    
    ![Het dialoogvenster Markeringsgrootte bewerken met een vaste breedte maar zonder veld voor het formaat.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sizing_nofieldonsize.png)
- Wanneer er een continu datumveld staat op de as waaraan de balken zijn verankerd, wordt de breedte van de markeringen ingesteld op het niveau van het datumveld. Als het niveau van het continue datumveld bijvoorbeeld MAAND is, zijn de staven precies één maand breed. Dat wil zeggen, iets breder voor maanden van 31 dagen dan voor maanden van 30 dagen. U kunt de breedte van de staven configureren door op de kaart Formaat te klikken, **Vast** te kiezen en vervolgens een getal in het veld **Breedte in dagen** te typen. Bij de resulterende staafbreedten wordt echter geen rekening gehouden met de variërende lengtes van tijdseenheden, zoals maanden en jaren.

## Labels of tekst toevoegen voor markeringen

U kunt als volgt markeringslabels of -tekst aan de visualisatie toevoegen:

- Sleep vanuit het deelvenster **Data** een veld naar Label of Tekst op de kaart Markeringen.

Wanneer u met een teksttabel werkt, wordt de container Label vervangen door Tekst. Hiermee kunt u de getallen bekijken die aan een dataweergave zijn gekoppeld. Het effect van tekstcodering van uw dataweergave hangt af van het feit of u een dimensie of een meetwaarde gebruikt.

- Dimensie: wanneer u op de kaart Markeringen een dimensie op Label of Tekst plaatst, scheidt Tableau de markeringen volgens de leden in de dimensie. De tekstlabels worden bepaald door de namen van de dimensieleden.
- Meetwaarde: wanneer u op de kaart Markeringen een meetwaarde op Label of Tekst plaatst, worden de tekstlabels bepaald door de meetwaarden. De meetwaarde kan geaggregeerd of uitgesplitst zijn. Het is over het algemeen echter niet zinvol om de meetwaarde uit te splitsen, omdat dit vaak leidt tot overlappende tekst.

Tekst is het standaardmarkeringstype voor een teksttabel, ook wel een kruistabel of draaitabel genoemd.

![Een tabel waarin de meubelverkoop per subcategorie, segment en bedrag wordt weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text1.png)

## Markeringen in de weergave scheiden op basis van dimensieleden

U kunt als volgt markeringen in de weergave scheiden (of meer granulariteit toevoegen):

- Sleep vanuit het deelvenster **Data** een dimensie naar Details op de kaart Markeringen.

![Zet een dimensie neer op de details.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/details1.gif)

Wanneer u op de kaart Markeringen een dimensie op Details plaatst, worden de markeringen in een dataweergave gescheiden op basis van de leden van die dimensie. In tegenstelling tot het plaatsen van een dimensie in de container Rijen of Kolommen, is het plaatsen op Details op de kaart Markeringen een manier om meer data weer te geven zonder de tabelstructuur te wijzigen.

## Knopinfo toevoegen aan markeringen

Knopinfo is informatie die wordt weergegeven wanneer u de muisaanwijzer op een of meer markeringen in de weergave plaatst. Knopinfo is ook handig om snel een selectie te filteren of te verwijderen, of om onderliggende data te bekijken. U kunt knopinfo bewerken, zodat deze zowel statische als dynamische tekst bevat. U kunt ook wijzigen welke velden in knopinfo worden opgenomen en of u deze velden wilt kunnen gebruiken om markeringen in de weergave te selecteren.

Zie [Weergaven maken in Knopinfo (visualisatie in Knopinfo)](https://help.tableau.com/current/public/desktop/nl-nl/viz_in_tooltip.htm) voor meer informatie over het weergeven van een visualisatie vanuit een werkblad in knopinfo (visualisatie in knopinfo).

### Knopinfo toevoegen

1. Sleep op de kaart Markeringen een veld naar Knopinfo.
2. Klik op de kaart Markeringen op Knopinfo om het dialoogvenster Knopinfo bewerken te openen. Hierin kunt u tekst toevoegen, de inhoud van de knopinfo opnieuw ordenen en meer velden invoegen.

![De kaart Markeringen met een knopinfo-optie gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewparts_marks_markproperties_tooltips1.png)

**Opmerking:** dimensies worden aan de knopinfo toegevoegd met behulp van de ATTR-aggregatie. Dit betekent dat de knopinfo soms als een sterretje kan worden weergegeven. Het sterretje geeft aan dat er meerdere dimensieleden zijn die van toepassing zijn op de markering waarnaar u verwijst. Een markering kan bijvoorbeeld de totale verkopen voor alle regio's aanduiden. Wanneer u het veld Regio toevoegt aan de knopinfo, wordt er een sterretje weergegeven omdat de markering meer dan één regio aanduidt. Als u wilt voorkomen dat er een sterretje wordt weergegeven, voegt u de dimensie toe aan Details op de kaart Markeringen of gebruikt u deze ergens anders in de weergave om ervoor te zorgen dat de markeringen hetzelfde detailniveau hebben.

### Opties voor knopinfo

Nadat u het dialoogvenster Knopinfo bewerken hebt geopend, kunt u uit verschillende opties kiezen om de knopinfo in uw weergave op te maken en het gedrag ervan te configureren. U kunt kiezen uit onderstaande opties.

![Het dialoogvenster Knopinfo bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/richtext2.png)

- **Knopinfo opmaken:** voor elk werkblad wordt knopinfo gespecificeerd die u kunt opmaken met de tools bovenin het dialoogvenster Knopinfo bewerken.
- **Dynamische tekst toevoegen:** gebruik het menu Invoegen bovenin het dialoogvenster om dynamische tekst, zoals veldwaarden en werkbladeigenschappen, toe te voegen. Met de opdracht Alle velden in het menu Invoegen worden alle veldnamen en -waarden die worden gebruikt in de weergave toegevoegd aan de knopinfo voor elke markering in de weergave.

- **Knopinfo tonen:** knopinfo wordt standaard weergegeven. Als u de automatische knopinfo liever wilt verbergen, schakelt u het selectievakje Knopinfo tonen uit.
- **Het gedrag van de knopinfo configureren:** configureer hoe de knopinfo zich gedraagt door een van de volgende opties te selecteren in de vervolgkeuzelijst naast het selectievakje **Knopinfo tonen**:
    
    - **Responsief - Knopinfo onmiddellijk tonen**: selecteer deze optie om direct knopinfo weer te geven wanneer u de muisaanwijzer over de markeringen in de weergave beweegt. Dit is de standaardinstelling voor alle weergaven.
        
        Met deze optie wordt knopinfo weergegeven zonder opdrachtknoppen. De opdrachtknoppen worden pas weergegeven nadat u op een markering in de weergave hebt geklikt.
    - **Bij aanwijzen met de cursor - Knopinfo tonen bij aanwijzen met de cursor**: selecteer deze optie om alleen knopinfo weer te geven nadat u de cursor op een markering hebt geplaatst. Bij deze optie worden opdrachtknoppen echter in de knopinfo weergegeven zonder dat u verder iets hoeft te doen (tenzij u anders aangeeft in het dialoogvenster Knopinfo bewerken).
- **Opdrachten tonen:** schakel het selectievakje Opdrachtknoppen opnemen om de knoppen Alleen deze behouden, Uitsluiten, Leden groeperen, Set maken en Data bekijken bovenaan de knopinfo toe te voegen. Deze opdrachtknoppen worden weergegeven in Tableau Desktop en wanneer de weergave op internet is gepubliceerd of op een mobiel apparaat wordt bekeken.
    
    Zie [Fouten in data corrigeren of dimensieleden combineren door uw data te groeperen](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_groups.htm) voor meer informatie over leden groeperen. Zie [Sets maken](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_sets_create.htm) voor meer informatie over sets.
- **Markeringen in een weergave selecteren vanuit de knopinfo**. Schakel het selectievakje Selectie op categorie toestaan in om markeringen met dezelfde waarde in een weergave te selecteren door te klikken op een discreet veld in de knopinfo. Als dit selectievakje is ingeschakeld, kunt u deze functie gebruiken om markeringen te selecteren in een weergave in Tableau Desktop, wanneer de weergave op internet is gepubliceerd of op een mobiel apparaat wordt bekeken.
- **Velden toevoegen of verwijderen:** als u velden wilt toevoegen en verwijderen wanneer u de automatische knopinfo gebruikt, klikt u met de rechtermuisknop (Control-klik op Mac) op het veld in een van de containers in de weergave en selecteert u Opnemen in knopinfo.
    
    ![Contextmenu voor een meetwaarde met de optie om deze op te nemen in de knopinfo ingeschakeld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_tooltip1.png)

**Opmerking:** de optie Opnemen in knopinfo is alleen beschikbaar als u de knopinfo niet hebt aangepast. Als u de knopinfo hebt aangepast, kunt u terugkeren naar de automatische knopinfo door op de kaart Markeringen op Knopinfo te klikken en vervolgens in het dialoogvenster Knopinfo bewerken op Opnieuw instellen te klikken.

## De vorm van markeringen wijzigen

U kunt als volgt de vorm van markeringen wijzigen:

- Sleep vanuit het deelvenster **Data** een veld naar Vorm op de kaart Markeringen.

Wanneer u een dimensie op Vorm op de kaart Markeringen plaatst, scheidt Tableau de markeringen op basis van de leden in de dimensie en wordt aan elk lid een unieke vorm toegewezen. In Tableau wordt ook een vormlegenda weergegeven, waarin de naam van elk lid en de bijbehorende vorm worden getoond. Wanneer u een meetwaarde op Vorm op de kaart Markeringen plaatst, wordt de meetwaarde omgezet in een discrete meetwaarde.

Bij data die op vorm worden gecodeerd worden de markeringen op dezelfde manier gescheiden als bij de eigenschap Details en wordt vervolgens aanvullende informatie (een vorm) gegeven voor elke markering. Vorm is het standaardmarkeringstype wanneer de meetwaarden de binnenste velden zijn voor zowel de container Rijen als de container Kolommen.

In de onderstaande weergave zijn de markeringen in verschillende vormen onderverdeeld, op basis van de leden van de dimensie Klantsegment. Elke vorm geeft de bijdrage van het klantsegment aan de winst en de verkopen weer.

![De markeringen op een spreidingsdiagram zijn verdeeld in cirkels, vierkanten en kruisjes om de bijdrage van een klantsegment weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/wwd_shelf_shp1.png)

### Vormen bewerken

Er worden standaard tien unieke vormen gebruikt om dimensies te coderen. Als u meer dan tien leden hebt, worden de vormen herhaald. Naast het standaardpalet kunt u kiezen uit diverse vormpaletten, waaronder gevulde vormen, pijlen en zelfs weersymbolen.

1. Klik op de kaart Markeringen op Vorm of selecteer Vorm bewerken in het menu van de legendakaart.
2. Selecteer in het dialoogvenster Vorm bewerken een lid aan de linkerkant en selecteer vervolgens de nieuwe vorm in het palet aan de rechterkant. U kunt ook op Palet toewijzen klikken om de vormen snel aan de leden van het veld toe te wijzen.
    
    ![Het dialoogvenster Vorm bewerken bestaat uit twee gedeelten: Data-item selecteren en Vormpalet selecteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/allstate_shape4.png)

Selecteer een ander vormpalet met behulp van het vervolgkeuzemenu rechtsboven.

**Opmerking:** vormcoderingen worden gedeeld over meerdere werkbladen die dezelfde databron gebruiken. Als u bijvoorbeeld bepaalt dat meubelproducten met een vierkant worden weergegeven, worden die producten in alle andere weergaven in de werkmap automatisch met een vierkant aangegeven. Als u de standaard vormcoderingen voor een veld wilt instellen, klikt u met de rechtermuisknop (Control en klik op Mac) op het veld in het deelvenster Data en selecteert u Standaardeigenschappen > Vorm.

### Aangepaste vormen gebruiken

U kunt aangepaste vormen aan een werkmap toevoegen door vormafbeeldingsbestanden te kopiëren naar de map Vormen in uw Tableau-opslagplaats. Deze bevindt zich in de map Documenten. Wanneer u aangepaste vormen gebruikt, worden deze samen met de werkmap opgeslagen. Op die manier kan de werkmap met anderen worden gedeeld.

1. Maak uw vormafbeeldingsbestanden. Elke vorm moet worden opgeslagen als een apart bestand en kan een van de volgende afbeeldingsindelingen hebben: bitmap (.bmp), portable network graphic (.png), .jpg en graphics interchange format (.gif).
2. Kopieer de vormbestanden naar een nieuwe map in de map Mijn Tableau-opslagplaats\\Vormen in uw map Documenten. De naam van de map wordt gebruikt als de naam van het palet in Tableau. In het onderstaande voorbeeld worden twee nieuwe paletten gemaakt: Kaarten en Mijn aangepaste vormen.
    
    ![Een bestandsverkenner voor het beheren en delen van aangepaste vormen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_shapes1.png)
3. Klik in Tableau op de vervolgkeuzepijl op de vormlegenda en selecteer Vorm bewerken.
    
    ![De optie Vorm bewerken is gemarkeerd in het vervolgkeuzemenu Segment.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/allstate_shape1.png)
4. Selecteer het nieuwe aangepaste palet in de vervolgkeuzelijst. Als u de vormen hebt gewijzigd terwijl Tableau actief was, moet u mogelijk op **Vormen opnieuw laden** klikken.
    
    ![Een selectie-interface voor het toewijzen van aangepaste vormen aan data-items in een visualisatietool.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_shapes2.png)
5. U kunt ledenvormen één voor één toewijzen of op Palet toewijzen klikken om de vormen automatisch aan de leden toe te wijzen.
    
    ![Interface voor het selecteren en toewijzen van een kaartvormpalet.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_shapes3.png)

**Opmerking:** u kunt naar het standaardpalet terugkeren door op de knop Opnieuw instellen te klikken. Als u een werkmap opent die gebruikmaakt van aangepaste vormen die u niet hebt, worden de aangepaste vormen in de werkmap weergegeven omdat de vormen zijn opgeslagen als onderdeel van de werkmap. U kunt echter in het dialoogvenster Vormen bewerken op Vormen opnieuw laden klikken om in plaats daarvan de vormen in uw opslagplaats te gebruiken.

Hieronder vindt u enkele voorbeelden van weergaven die zowel de standaard- als de aangepaste vormpaletten gebruiken.

![Een tabel waarin producten per regio en subcategorie zijn gecategoriseerd, met aangepaste vormen die aan elke categorie zijn toegewezen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_shapes8.png)

### Tips voor het maken van aangepaste vormen

Wanneer u aangepaste vormen maakt, kunt u een aantal dingen doen om het uiterlijk en de functionaliteit van uw vormen in de weergave te verbeteren. Als u uw eigen vormen maakt, raden wij u aan de algemene richtlijnen voor het maken van pictogrammen of clipart te volgen.

- **Voorgestelde grootte**: tenzij u van plan bent om met behulp van Formaat de vormen echt groot te maken, kunt u het beste de oorspronkelijke vormgrootte van ongeveer 32 bij 32 pixels aanhouden. De oorspronkelijke grootte is echter afhankelijk van het formaatbereik dat u in Tableau wilt hanteren. U kunt de grootte van de vormen in Tableau wijzigen door op de kaart Markeringen op Formaat te klikken of door de opties voor celgrootte in het menu Opmaken te gebruiken.
- **Kleurcodering toevoegen**: als u ook kleur wilt gebruiken om vormen te coderen, moet u een transparante achtergrond gebruiken. Anders wordt het hele vierkant van de afbeelding gekleurd en niet alleen het symbool. Zowel GIF- als PNG-bestandsindelingen ondersteunen transparantie. GIF-bestanden ondersteunen transparantie voor één kleur die 100% transparant is, terwijl PNG-bestanden alfakanalen ondersteunen met een reeks transparantieniveaus die beschikbaar zijn op elke pixel in de afbeelding. Wanneer Tableau-kleur een symbool codeert, wordt de mate van transparantie voor elke pixel niet gewijzigd, zodat u vloeiende randen kunt behouden
    
    **Opmerking**: gebruik niet te veel transparantie rondom een afbeelding. Zorg ervoor dat de grootte van de aangepaste vorm ongeveer even groot is als de afbeelding. Extra transparante pixels rond de randen van de afbeelding kunnen een negatief effect hebben bij het aanwijzen met de cursor of het klikken nabij de afbeelding, vooral wanneer aangepaste vormen elkaar overlappen. Wanneer het daadwerkelijke vormgebied groter is dan het zichtbare gebied, kan het voor gebruikers lastiger en minder voorspelbaar zijn om de vorm met de cursor aan te wijzen en erop te klikken.
- **Bestandsindelingen**: Tableau ondersteunt geen symbolen met de EMF-indeling (.emf of Enhanced Meta File). De vormafbeeldingsbestanden kunnen een van de volgende indelingen hebben: .png, .gif, .jpg, .bmp en .tiff.

## Paden trekken tussen markeringen

De eigenschap Pad is beschikbaar wanneer het markeringstype Lijn of Veelhoek is geselecteerd in het vervolgkeuzemenu van de kaart Markeringen. Zie [Het type markering in de weergave wijzigen](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_marktypes.htm) om te lezen hoe u het markeringstype kunt wijzigen dat in uw visualisatie wordt weergegeven.

U kunt de eigenschap Pad op de kaart Markeringen gebruiken om het [type lijnmarkering (lineair, stap of springen)](#LineStepJump) te wijzigen of om data te coderen door markeringen [met een bepaalde tekenvolgorde](#PathEncode) te verbinden. U kunt uw data als pad coderen met behulp van een dimensie of een meetwaarde.

- Dimensie: wanneer u op de kaart Markeringen een dimensie op Pad plaatst, verbindt Tableau de markeringen op basis van de leden in de dimensie. Als de dimensie een datum is, wordt de tekenvolgorde bepaald door de datumvolgorde. Als de dimensie woorden als klantnamen of producttypen bevat, wordt de tekenvolgorde bepaald door de volgorde van de leden in de databron. U kunt de volgorde wijzigen waarin datapunten met elkaar zijn verbonden door de sorteervolgorde van de leden te wijzigen. Zie [Data sorteren in een visualisatie](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_sorting_computed_howto.htm) voor meer informatie.
- Meetwaarde: wanneer u op de kaart Markeringen een meetwaarde op Pad plaatst, verbindt Tableau de markeringen op basis van de waarden van de meetwaarde. De meetwaarde kan geaggregeerd of uitgesplitst zijn.

### Het lijntype (lineair, stap, springen) wijzigen

Wanneer het markeringstype is ingesteld op een lijn (Automatisch of Lijn), kunt u op de kaart Markeringen op de eigenschap Pad klikken om het lijntype te wijzigen.

Gebruik deze lijntypen voor numerieke data die gedurende bepaalde perioden constant blijven, met opvallende wijzigingen of verschillen, zoals rekeningsaldi, voorraadniveaus of rentetarieven. Met staplijnen kunt u goed de omvang van de verandering benadrukken. Met spronglijnen kunt u de duur van de verandering tussen datapunten benadrukken.

1. Klik op de kaart Markeringen op Pad.
2. Selecteer Lineair, Stap of Springen om het lijntype te wijzigen.
    
    ![Contextmenu voor het object Pad op de kaart Markeringen met drie opties voor lijntypen: lineair, stap of sprong.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/linetype_example_sm.png)

### Het lijnpatroon (ononderbroken lijn, onderbroken, stippel) wijzigen

U kunt vanaf Tableau 23.2, wanneer het markeringstype is ingesteld op een lijn (Automatisch of Lijn), op de kaart Markeringen op de eigenschap Pad klikken om het lijnenpatroon te wijzigen.

Gebruik verschillende lijnpatronen om secundaire meetwaarden te onderscheiden. Wanneer u bijvoorbeeld werkelijke waarden versus basiswaarden wilt uitlichten. Lijnpatronen zijn handig om aan te geven dat specifieke lijnen drempelwaarden zijn (zoals doelen en limieten) en dat andere meetwaarden minder zeker zijn (zoals een prognose of gemodelleerde data). Lijnpatronen verzachten het visuele gewicht van een lijn en kunnen ervoor zorgen dat bepaalde trends niet de primaire focus zijn wanneer meerdere trends met elkaar worden vergeleken.

1. Klik op de kaart Markeringen op Pad.
2. Selecteer Ononderbroken lijn, Onderbroken lijn of Stippellijn om het lijnenpatroon te veranderen.  
      
    ![De kaart Markeringen met de eigenschap Pad waarbij de opties voor het wijzigen van het lijnpatroon naar ononderbroken, onderbroken en stippellijn wordt getoond](/tableau/current/nl-nl/public/desktop/nl-nl/Img/LinePatterns.png)

**Opmerking:** onderbroken lijnen en stippellijnen zijn niet compatibel met doorlopende formaatcodering. Als u voor een markering hebt ingesteld dat de grootte of dikte wordt gewijzigd op basis van een kwantitatieve waarde, moet u een patroon met ononderbroken lijnen gebruiken.

### Een weergave met padcodering maken

Als u een bruikbare weergave met padcodering wilt maken, moet uw datatabel ten minste één meetwaarde bevatten. U kunt geen pad maken dat alleen categorische data (dimensies) verbindt.

De onderstaande weergave is gemaakt met behulp van stormdata uit het Atlantische bekken in 2010. In de weergave worden lijnmarkeringen gebruikt waarbij het pad door de datum van de storm wordt bepaald. Zo kunt u het traject van de storm volgen. Wanneer u de continue datum op Pad op de kaart Markeringen plaatst, worden in Tableau de lijnen in chronologische volgorde getekend. Zie [Kaarten met een pad in de loop van de tijd maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_flow.htm) en [Kaarten met paden tussen oorsprong en bestemming maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_origin_destination.htm) voor meer informatie.

![Een kaart met de trajecten van orkanen in de Atlantische Oceaan in 2010, ingekleurd op stormnaam.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/path1.png)

## Andere artikelen in deze sectie