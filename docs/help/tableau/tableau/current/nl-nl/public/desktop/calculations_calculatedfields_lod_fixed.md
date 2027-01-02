---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f7d16dd010047dd464b0f18748403d7761af189e10211a86a9c7e378f835522
title: FIXED-LOD-expressies
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a595fd39e0270050a9c148021542afbbe11f6802090cf175a23acfa5778abfc
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# FIXED-LOD-expressies

FIXED-LOD-expressies berekenen een waarde met gebruik van de opgegeven dimensies zonder verwijzing naar de dimensies in de weergave.

De volgende voorbeelden kunnen opnieuw worden gemaakt met behulp van de databron Voorbeeld - Superstore.

## Voorbeeld 1

De volgende weergave toont het interval tussen de eerste aankoopdatum van een klant en een eventuele volgende aankoop:

![Een lijndiagram dat de gemiddelde verkoopcijfers in de loop van de tijd weergeeft, met een tekstvak dat naar een specifiek punt in het lijndiagram wijst met de tekst: 'De eerste klanten doen doorgaans grotere eerste aankopen en blijven meer kopen.'](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_fixed_ex1_758x524.png)

### Stap voor stap

Hier leest u hoe u de bovenstaande weergave opbouwt met behulp van de databron Voorbeeld - Superstore die bij Tableau Desktop wordt geleverd.

1. Maak twee berekende velden: een FIXED-LOD-expressie en een datumaftrekking.
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Naam</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Formule</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Eerste aankoopdatum</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [Klantnaam] : MIN([Besteldatum])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Dagen sinds eerste aankoop</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('dag', [Besteldatum])-DATETRUNC('dag', [Eerste aankoopdatum])</td></tr></tbody></table>
2. Sleep Dagen sinds eerste aankoop van het gebied Meetwaarden in het deelvenster Data naar het gebied Dimensies.
    
    Omdat dit berekende veld een aftrekkingsbewerking bevat, is het resultaat een getal en dus wijst Tableau het toe aan de meetwaardecategorie. Maar u gaat het als een dimensie gebruiken.
3. Sleep Dagen sinds eerste aankoop naar Kolommen.
4. Klik op Dagen sinds eerste aankoop in Kolommen en kies Continu.
5. Sleep Verkoop naar Rijen.
6. Wijzig de aggregatie voor Verkoop op Rijen van SUM in AVG.
7. Voeg een snelle tabelberekening toe aan Verkoop op Rijen: Lopend totaal.
8. Sleep Eerste aankoopdatum naar Kleur.
9. Klik op het plusteken (+) in het veld YEAR(eerste aankoopdatum) op Kleur om het volgende lagere niveau in de datumhiërarchie toe te voegen: QUARTER(eerste aankoopdatum).
    
    ![De muisaanwijzer is op een veld in de kaart Markeringen geplaatst, en knopinfo met de tekst: 'Jaar van de eerste aankoopdatum' wordt getoond.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_fixed_ex1b.png)
10. Tableau plaatst niet automatisch twee velden op Kleur, maar u kunt dit zelf doen door op het pictogram links van het veld QUARTER(eerste aankoopdatum) te klikken en Kleur te kiezen:
    
    ![Een vervolgmenu naast een veld op de kaart Markeringen is uitgevouwen, waardoor er verschillende opties verschijnen waaruit u de Kleur kunt selecteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_fixed_ex1c.png)
11. Sleep de kleurlegenda naar de linkerkant van de weergave, onder de kaart Markeringen.
    
    Als het goed is, ziet uw weergave er dan als volgt uit:
    
    ![Een lijndiagram dat de cumulatieve gemiddelde omzet per kwartaal van 2013 tot en met 2016 weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_fixed_ex1d.png)

De visualisatie levert inzichten op als u er interactie op uitvoert. Selecteer individuele kwartalen in de kleurlegenda aan de linkerkant om te zien hoe klanten die in die specifieke individuele kwartalen zijn verworven, in de daaropvolgende kwartalen aankopen zijn blijven doen. U ziet dat klanten die al vroeg (2013) zijn verworven de neiging hebben om meer geld uit te geven, zelfs als we rekening houden met het feit dat ze daar meer tijd voor hadden. De blauwe lijnen (voor 2013) staan dus hoger op de x-as dan andere lijnen. Als u een standaard datumwaarde op de y-as had gebruikt, was het eenvoudiger geweest om de weergave te maken, maar zouden de lijnen niet allemaal op dezelfde coördinaten zijn begonnen en was het dus moeilijker geweest om de acquisitiepercentages te vergelijken.

U kunt ook YEAR(Eerste aankoopdatum) of QUARTER(Eerste aankoopdatum) bij Kleur vandaan slepen om de trend per seizoen of jaar beter te zien.

## Voorbeeld 2

Met de volgende FIXED-LOD-expressie wordt de som van de verkoop per regio berekend:

`{FIXED [Region] : SUM([Sales])}`

Deze LOD-expressie, genaamd \[Verkoop per regio\], wordt vervolgens op Tekst geplaatst om de totale verkoop per regio weer te geven:

![Een tabel met de totale omzet per Amerikaanse staat, geordend per regio.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_fixed_states.png)

Het detailniveau van de weergave is \[**Regio**\] plus \[**Staat**\], maar omdat FIXED-LOD-expressies geen rekening houden met het detailniveau van de weergave, wordt bij de berekening alleen gebruik gemaakt van de dimensie \[**Regio**\], en zijn de waarden voor de individuele staten in elke regio dus identiek. In [LOD-expressies en aggregatie](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod_replication.htm) wordt uitgelegd waarom dit het geval is.

Als het trefwoord INCLUDE in de LOD-expressie was gebruikt in plaats van FIXED, zouden de waarden voor elke staat verschillend zijn, omdat Tableau de dimensie aan de expressie (\[Regio\]) zou toevoegen met eventuele aanvullende dimensies in de weergave (\[Staat\]) bij het bepalen van waarden voor de expressie. Dat zou het volgende resultaat opleveren:

![Een tabel met de bevolkingsaantallen per regio.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_fixed_states_include.png)