---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84a04d1d1f834ae6a00549c072bafbef392fc96a16a3799e2c00726521b11f15
title: "Voorbeeld: Een verhaal dat een trend onderzoekt"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/story_example.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/story_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ba7717d242a5dd3ec027771e77068da4440dec9064615b45d79cec7d7fdc6a7
description: Walk through building a story that examines an earthquake trend.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voorbeeld: een verhaal dat een trend onderzoekt

Het voorbeeld in dit artikel begeleidt u bij het opbouwen van een verhaal over aardbevingstrends in de loop van de tijd.

De verhaalfunctie in Tableau is een geweldige manier om dit soort analyses te presenteren, omdat het een stapsgewijze indeling heeft waarmee u uw doelgroep door de tijd kunt leiden.

In dit voorbeeld laten we u niet zien hoe u alle weergaven en dashboards vanaf nul maakt, maar gaan we uit van een bestaande werkmap.Wat u gaat doen, is het verhaal samenvoegen.Als u de instructies wilt volgen en toegang wilt tot de vooraf gebouwde weergaven en dashboards, downloadt u de volgende werkmap van Tableau Public: [An Earthquake Trend Story](https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/EarthquakeTrendStory2/Finished-Earthquakestory).

## Kader voor het verhaal bepalen

Een succesvol verhaal is goed onderbouwd, wat betekent dat het doel ervan duidelijk is.In dit voorbeeld is het doel van het verhaal het beantwoorden van de volgende vraag: “Komen er steeds vaker grote aardbevingen voor?”

Er zijn verschillende benaderingen die u kunt gebruiken: zie [Best practices voor het vertellen van geweldige verhalen](https://help.tableau.com/current/public/desktop/nl-nl/story_best_practices.htm) voor een lijst. Maar de algemene benadering die hier wordt gebruikt is Verandering in de loop van de tijd, omdat deze vooral goed werkt voor het beantwoorden van vragen over trends.Terwijl u het verhaal opbouwt, zult u merken dat andere typen dataverhalen, zoals Meer details weergeven en Uitschieters, worden toegevoegd om de algemene aanpak te ondersteunen.

## Het verhaal opbouwen

### Een verhaalwerkblad maken

1. Gebruik Tableau Desktop om de werkmap Earthquake Trend Story te openen die u hebt gedownload.
    
    Hebt u ook Tableau Server of Tableau Cloud en wilt u uw werk online doen in plaats van in Tableau Desktop? Publiceer dan de werkmap naar uw Tableau Server, klik op Werkmappen, selecteer de werkmap en kies vervolgens onder ActiesWerkmap bewerken.
    
    Zodra u de werkmap opent, ziet u dat deze uit drie dashboards bestaat.U zult die dashboards gebruiken om uw verhaal op te bouwen.De werkmap bevat ook een voltooide versie van het verhaal.
    
    **Tip**: om de afzonderlijke weergaven in een dashboard te bekijken, klikt u met de rechtermuisknop op het tabblad van het dashboard en selecteert u Alle bladen zichtbaar maken.
2. Klik op het tabblad Nieuw verhaal.
    
    ![Het pictogram Nieuw verhaal.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_new_story.png)
    
    Tableau opent een nieuw werkblad als startpunt.
    
    ![Een leeg canvas voor een verhaalpunt in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_example_new_sheet.png)
3. Klik met de rechtermuisknop op het tabblad Verhaal 2, kies Bladnaam wijzigen en typ Earthquake story als de naam van het werkblad.

### De vraag stellen

Verhaaltitels zijn altijd zichtbaar en vormen een handige manier om het doel van uw verhaal centraal te stellen.Tableau gebruikt standaard de naam van het werkblad als titel van het verhaal.In Tableau Desktop kunt u dit als volgt overschrijven:

1. Dubbelklik op de titel.
2. Vervang in het dialoogvenster Titel bewerken <Bladnaam> door het volgende:
    
    **Komen er steeds meer grote aardbevingen voor?**
3. Klik op OK.
    
    Als u in Tableau Server of Tableau Cloud schrijft, kunt u de titel alleen wijzigen op het tabblad Verhaal.

### Begin groot

Om uw doelgroep te helpen zich te oriënteren, laat u als eerste verhaalpunt het breedst mogelijke perspectief zien: alle aardbevingen, over de hele planeet.

1. Dubbelklik in het deelvenster Verhaal op Dashboard Kaart om deze op het verhaalblad te plaatsen.Als u Tableau Desktop gebruikt, kunt u weergaven en dashboards ook aan een verhaalblad toevoegen door ze te slepen en neer te zetten.
    
    ![Een kaart met filters die zijn ingesteld om aardbevingen met een magnitude van 4,0 weer te geven vanaf 27 november 1981.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_example_point1.png)
    
    Er is een horizontale schuifbalk en de legenda wordt niet volledig weergegeven.
    
    ![Een horizontale schuifbalk waarbij de legenda niet volledig wordt weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_example_not_fitting.png)
    
    Er is een speciale instelling die u op uw dashboard kunt gebruiken om dit te voorkomen.
2. Selecteer Dashboard Kaart en selecteer onder Formaat in het deelvenster Dashboard Passend maken voor verhaal over aardbeving.Deze instelling geeft dashboards de perfecte grootte voor een verhaal.
    
    ![Een keuzemenu met zowel vooraf ingestelde als aangepaste formaatopties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_example_fittostory.png)
    
    Kijk nog eens naar het verhaal over de aardbevingen.U ziet dat het formaat is aangepast en dat de schuifbalken verdwenen zijn.
3. Als u Tableau Desktop gebruikt, voegt u een beschrijving toe voor dit verhaalpunt, zoals: _’Sinds 1973 zijn er precies 131.834 aardbevingen met een sterkte van 4,0 of hoger geregistreerd’_
4. Voeg bijschrifttekst toe door te klikken op het gebied met de tekst Schrijf hier de beschrijvende tekst van het verhaalpunt.
5. Klik op Bijwerken bij het bijschrift om uw wijzigingen in het verhaalpunt op te slaan.
    
    ![Een wereldkaart waarop de locaties van seismische gebeurtenissen met een magnitude van 4,0 of hoger zijn aangegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_example_story_update.png)

### Meer details weergeven

Net zoals de plot van een goede roman de actie moet voortstuwen, geldt dat ook voor een dataverhaal.Vanaf het volgende verhaalpunt gebruikt u de techniek voor meer details weergeven om de reikwijdte van het verhaal te beperken en de vaart erin te houden.

1. Om uw eerste verhaalpunt als basislijn voor uw volgende te gebruiken, klikt u op Dupliceren onder Nieuw verhaalpunt aan de linkerkant.
    
    ![Via het menu 'Verhaal' kunt u een nieuw verhaalpunt maken of een keuze maken uit bestaande dashboards.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_example_duplicate.png)
2. Verander het filter Magnitude (Sterkte) in 7.000 - 9.100 zodat de kaart kleinere aardbevingen eruit filtert.De kaart wijzigt om de Stille Oceaan weer te geven, de '[Ring van vuur](https://earthquake.usgs.gov/learn/gloss)’, waar de meeste grote aardbevingen plaatsvonden.
3. Voeg een bijschrift toe, zoals _’Ongeveer twee aardbevingen per jaar worden als ‘zwaar’ beschouwd’._
4. Als u Tableau Desktop gebruikt, bewerkt u de beschrijving om te beschrijven wat u in dit verhaalpunt hebt gedaan.Bijvoorbeeld: _van de ruim 130.000 aardbevingen sinds 2004 hadden er slechts 174 een kracht van 7,0 of hoger. Dat zijn ongeveer twee grote aardbevingen per jaar.Veel mensen vragen zich af: "Komen aardbevingen vaker voor?"_
5. Klik op Bijwerken in de verhaalwerkbalk boven het bijschrift om uw wijzigingen op te slaan.
    
    ![Proces om een verhaalpunt aan het verhaalblad toe te voegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_earthquake2.png)

In het volgende verhaalpunt gaat u dieper in op de materie en verfijnt u de focus van het verhaal, zodat een specifiek type aardbeving, de ’megabeving’, in beeld komt.

1. Klik op Dupliceren in uw tweede verhaalpunt, zodat u dit als basislijn voor uw derde verhaalpunt kunt gebruiken.
2. Verander het filter Magnitude (Sterkte) in 8.000 - 9.100 zodat de kaart alles eruit filtert, behalve de megabevingen.
3. Voeg het bijschrift en de beschrijving toe.
    
    - Ondertiteling: _’Deze megabevingen hebben veel aandacht getrokken’._
    - Beschrijving (alleen Tableau Desktop): _'Recente megabevingen met een kracht van 8.0 en hoger hebben vaak aanzienlijke schade en verlies van mensenlevens veroorzaakt'.__’De enorme onderzeese aardbevingen bij Indonesië en Japan veroorzaakten ook tsunami's, waarbij duizenden mensen omkwamen’._
4. Klik op Bijwerken om uw wijzigingen op te slaan.
    
    ![Een wereldkaart met zestien aardbevingen met een magnitude van 8,0 of hoger.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_earthquake3.png)

### Highlights voor uitschieters

In de volgende twee verhaalpunten gaat u uw doelgroep nog meer betrekken door datapunten aan het uiterste einde van de schaal te onderzoeken: de twee dodelijkste aardbevingen in de recente geschiedenis.

1. Gebruik, zoals u eerder hebt gedaan, Dupliceren om een nieuw verhaalpunt te creëren als startpunt.
2. Pas Sterkte aan naar 9.000-9.100 en u ziet slechts twee datapunten.
3. Selecteer een van de punten, bijvoorbeeld de aardbeving en tsunami in de Indische Oceaan in 2004 met een kracht van 9,1.
4. Gebruik de tool voor Pannen in het kaartmenu om de kaart in het midden van uw verhaalpunt te plaatsen.
    
    ![Een wereldkaart met de panfunctie gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_earthquake4.png)
5. Voeg een bijschrift en een beschrijvende tekst toe.Bijvoorbeeld:
    
    - Ondertiteling: “_De aardbeving en tsunami in de Indische Oceaan in 2004.”_
    - Beschrijving (alleen Tableau Desktop): _'De aardbeving in de Indische Oceaan in 2004 was een enorme onderzeese aardbeving die plaatsvond op 26 december 2004'.__“Het is de op twee na zwaarste aardbeving die ooit is geregistreerd en de langste breukduur die ooit is waargenomen, namelijk tussen de 8,3 en 10 minuten.”_
6. Klik op Bijwerken om uw wijzigingen op te slaan.
7. Herhaal de voorgaande stappen voor de Japanse aardbeving en tsunami van 2011 en gebruik het volgende als bijschrift en beschrijvende tekst.
    
    - Ondertiteling: _’De Japanse aardbeving en tsunami van 2011’_
    - Beschrijving (alleen Tableau Desktop): _'De aardbeving in 2011 voor de kust van Tõhoku was een onderzeese megabeving met een kracht van 9.0 op de schaal van Richter'.__“Het was de krachtigste aardbeving die Japan ooit heeft getroffen, en de vijfde krachtigste aardbeving die ooit is geregistreerd.”_
    
    U ziet dat u al een overtuigend visueel verhaal hebt gemaakt met slechts één dashboard, door de data te filteren en de kaart te zoomen en te pannen.
    
    ![Een visuele weergave van de aardbeving van Tōhoku in 2011, die plaatsvond voor de oostkust van Honshu, Japan, met een kracht van 9,0.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_earthquake5.png)
    
    We hebben echter nog steeds geen antwoord op de hamvraag: komen er steeds meer grote aardbevingen voor?De volgende verhaalpunten gaan dieper in op dat aspect.

### Een trend aantonen

In het volgende verhaalpunt schakelt u over naar een lijndiagram (het dashboard Tijdlijn) om uw doelgroep een trend te laten zien die u hebt opgemerkt toen u voor het eerst weergaven en dashboards maakte.

1. Schakel over van het verhaal dat u aan het bouwen bent naar het Dashboard Tijdlijn.
    
    ![Verhaal met gehighlight tijdlijndashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_example_switch.png)
2. Stel op het dashboard Tijdlijn het formaat in op Passend maken voor verhaal over aardbeving.
3. Ga terug naar uw verhaal en klik op Leeg om een nieuw verhaalpunt te creëren.
4. Dubbelklik op het Dashboard Tijdlijn om het aan uw verhaalblad toe te voegen.
    
    Sinds 1973 worden er steeds meer aardbevingen gemeld.Sterker nog, ze zijn aanzienlijk toegenomen!
5. Voeg een bijschrift toe, bijvoorbeeld: _’Er worden steeds meer aardbevingen gedetecteerd’_
6. Gebruik Slepen om tekst toe te voegen om een beschrijving van de trend toe te voegen (alleen Tableau Desktop): _Sinds 1973 is het aantal geregistreerde aardbevingen gestaag toegenomen.__Sinds 2003 is de trend versneld._
    
    ![Een lijngrafiek die de gestage stijging in het aantal gedocumenteerde aardbevingen sinds 1973 weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_earthquake6.png)

### Uw analyse aanbieden

Vanuit uw eerdere werk in dit verhaal met het **Dashboard Kaart** weet u dat er regionale verschillen zijn in de frequentie van aardbevingen.In uw volgende verhaalpunt toont u het Dashboard Tijdlijn per regio. Hierin worden aardbevingen per regio opgesplitst en trendlijnen toegevoegd, waardoor de variabiliteit in data wordt verminderd.

1. Klik op Leeg om een nieuw verhaalblad te maken.
2. Dubbelklik het Dashboard Tijdlijn per regio naar het verhaalblad.De APAC-regio springt er duidelijk uit.
3. Voeg een bijschrift toe en gebruik dan Sleep om tekst toe te voegen om een opmerking toe te voegen die wijst op het grote aantal aardbevingen in de APAC-regio.
    
    - Ondertiteling: “_Vooral aan de oostkant van de Pacific Rim”_
    - Beschrijving (alleen Tableau Desktop): _Een grove indeling van aardbevingen in geografische regio's (op basis van lengtegraad) laat zien dat de grootste toename in vastgelegde aardbevingen plaatsvond rond de Pacifische kust._
    
    ![Een lijndiagram met de frequentie van aardbevingen in verschillende regio's ter wereld van 1974 tot 2012.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_earthquake7.png)

### De vraag beantwoorden

Tot nu toe concludeerde uw dataverhaal dat de frequentie van aardbevingen in het gebied rond de Stille Oceaan sinds 1973 is opgelopen. Uw oorspronkelijke vraag was echter of grote aardbevingen steeds frequenter worden.

Om deze vraag te beantwoorden, filtert u in uw laatste verhaalpunt de zwakkere aardbevingen eruit en bekijkt u wat de resulterende trendlijn is.

1. Klik op Dupliceren om een nieuw verhaalblad te maken.
2. Stel het filter Sterkte in op 5.000-9.100.De trendlijnen zijn afgevlakt, maar er is nog steeds sprake van een lichte stijging.
3. Voeg een bijschrift toe en gebruik dan Sleep om tekst toe te voegen om uw antwoord aan het verhaalpunt toe te voegen.
    
    Ondertiteling: _’Maar de trend in grote aardbevingen is niet zo duidelijk’_
    
    Beschrijving (alleen Tableau Desktop): _'Het lijkt erop dat er steeds meer grote aardbevingen voorkomen'.__“Er moet echter meer onderzoek worden gedaan naar de vraag of deze trend echt is of het gevolg is van een klein aantal uitzonderlijk krachtige aardbevingen.”_
    
    ![Een lijndiagram van aardbevingen van 1974 tot 2012.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/story_earthquake8.png)
    
    Zoals vaak het geval is bij een dataverhaal, eindigt het verhaal met aanvullende vragen.
    
    Ja, er is een trend, maar die is klein.De laatste jaren zijn er meer grote aardbevingen (sterkte 5.000 - 9.100) gemeld, vooral in de regio Azië-Pacific. Maar zou dit een natuurlijke variatie kunnen zijn?Dat zou een goed onderwerp kunnen zijn voor een ander verhaal.