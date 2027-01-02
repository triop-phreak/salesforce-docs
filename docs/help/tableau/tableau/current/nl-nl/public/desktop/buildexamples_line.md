---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c54370fbb3479384f4edfbbdc83d417e44194905b051b65bb254a601a0d562e0
title: Lijndiagrammen maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4ddd303dda99520d6b6e6df150333a6e66fc4d877a94d1e92ae9fe036d3d0ec
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Lijndiagrammen maken

Lijndiagrammen verbinden afzonderlijke datapunten in een weergave. Ze bieden een eenvoudige manier om een reeks waarden te visualiseren en zijn handig als u trends in de loop van de tijd wilt zien of als u toekomstige waarden wilt voorspellen. Zie [Lijnmarkering](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_marktypes.htm#LineMark) voor meer informatie over het markeringstype Lijn.

**Opmerking**: in weergaven die het markeringstype Lijn gebruiken, kunt u de eigenschap Pad op de kaart Markeringen gebruiken om het type lijnmarkering (lineair, stap of springen) te wijzigen, of om data te coderen door markeringen met een bepaalde tekenvolgorde te verbinden. Zie [Padeigenschappen](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties.htm#PathProp) in de [Het uiterlijk van markeringen in de weergave beheren](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties.htm) voor meer informatie.

Volg deze stappen om een weergave te maken die de som van de verkoop en de som van de winst voor alle jaren weergeeft en vervolgens prognoses gebruikt om een trend te bepalen:

1. Maak verbinding met de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met steekproefdata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de dimensie Verzenddatum naar Kolommen. Tableau aggregeert de datum per jaar en maakt kolomkopteksten.
3. Sleep de meetwaarde Verkoop naar Rijen. Tableau aggregeert Verkoop als SOM en geeft een eenvoudig lijndiagram weer.
4. Sleep de meetwaarde Winst naar Rijen en zet het neer aan de rechterkant van de meetwaarde Verkoop. Tableau maakt aparte assen langs de linkermarge voor Verkoop en Winst.
    
    ![Lijndiagram met aparte assen langs de linkermarge voor Verkoop en Winst.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/line_1.png)

Merk op dat de schaal van de twee assen verschillend is: de as Verkoop heeft als schaal $0 tot $700.000 en de as Winst heeft als schaalt $0 tot $100.000. Dit kan het moeilijk maken om te zien dat de verkoopwaarden veel groter zijn dan de winstwaarden.

U kunt een lijndiagram maken met discrete of continue dimensies.

- _Continue_ dimensies visualiseren data met een lineaire, continue as. Deze diagrammen zijn handig om trends en proportionele veranderingen weer te geven, vooral wanneer de datapunten niet gelijkmatig verdeeld zijn.
- _Discrete_ dimensies visualiseren gegevens met discrete, categorische kopteksten. Deze diagrammen zijn handig voor het weergeven van incrementele data, zoals boekperioden.

Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over discrete en continue datatypen.

Wanneer u meerdere meetwaarden in een lijndiagram weergeeft, kunt u assen uitlijnen of samenvoegen, zodat gebruikers gemakkelijker waarden kunnen vergelijken.

- Zie [Twee meetwaarden vergelijken met dubbele assen](https://help.tableau.com/current/public/desktop/nl-nl/multiple_measures.htm#Dual) voor meer informatie over het uitlijnen van de assen.
- Zie [Assen combineren voor meerdere meetwaarden tot één as](https://help.tableau.com/current/public/desktop/nl-nl/multiple_measures.htm#Blended) voor meer informatie over het afdwingen van één as over meerdere meetwaarden.

Met elk van deze opties kunt u een combinatiediagram maken om het markeringstype voor een van uw meetwaarden te wijzigen. Zie [Een combinatiediagram maken (verschillende markeringstypen toewijzen aan meetwaarden)](https://help.tableau.com/current/public/desktop/nl-nl/multiple_measures.htm#Combo) voor meer informatie.

1. Sleep het veld SOM(Winst) van Rijen naar de as Verkoop om een gecombineerde as te maken. De twee lichtgroene parallelle staven geven aan dat Winst en Verkoop een gecombineerde as zullen gebruiken wanneer u de muisknop loslaat.
    
    ![Twee lichtgroene parallelle staven geven aan dat Winst en Verkoop een gecombineerde as zullen gebruiken in de visualisatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/line_8.png)
    
    De weergave wordt bijgewerkt en ziet er als volgt uit:
    
    ![Lijndiagram met winst en verkoop uitgezet in een gecombineerde as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/line_9.png)
    
    De weergave is nogal schaars, omdat we kijken naar een opsomming van waarden op jaarbasis. Bovendien lijkt de trend aan het einde af te nemen, omdat er slechts beperkte data beschikbaar zijn voor 2025.
2. Klik op de vervolgkeuzepijl in het veld JAAR(\[Verzenddatum\]) op de container Kolommen en selecteer Maand in het onderste deel van het contextmenu om een doorlopend bereik van waarden over de periode van vier jaar te zien.
    
    ![Contextmenu vanuit de meetwaarde JAAR(\[Verzenddatum\]) met de maandoptie gemarkeerd.](Img/line_10.png)
    
    De resulterende weergave is veel gedetailleerder dan de oorspronkelijke weergave:
    
    ![Lijndiagram dat een doorlopend bereik van waarden over een periode van vier jaar weergeeft voor orderwinst en -verkoop.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/line_11.png)
    
    Merk op dat de waarden vlak voor het einde van elk jaar veel hoger lijken te worden. Een dergelijk patroon staat bekend als _seizoensgebondenheid_. Als we de prognosefunctie in de weergave inschakelen, kunnen we zien of we mogen verwachten dat de schijnbare seizoenstrend zich in de toekomst zal voortzetten.
3. Om een prognose toe te voegen, sleept u in het venster Analyse het prognosemodel naar de weergave en zet u het vervolgens neer op Prognose.
    
    ![Prognosemodel gesleept van het deelvenster Analyse naar een weergave.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/line_13.png)
    
    Vervolgens zien we dat, volgens de prognoses van Tableau, de seizoenstrend zich in de toekomst voortzet:
    
    ![Lijndiagram dat een doorlopend bereik van waarden weergeeft voor een periode van vier jaar voor orderwinst en -verkoop, waarbij een prognose is toegepast om een seizoensgebonden trend voor de toekomst te laten zien.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/line_12.png)