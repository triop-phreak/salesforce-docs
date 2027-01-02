---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11440e538eea5501c870bde24e0678a9c56d1f142284d3ff953bf783c61308e9
title: Bins maken van een continue meetwaarde
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee7f6388a0045035631afdaf398169137af0148797b63c6ff698e00e94be6452
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bins maken van een continue meetwaarde

Soms is het handig om een continue meetwaarde (of een numerieke dimensie) om te zetten in bins.

Elk discreet veld in Tableau kan worden beschouwd als een reeks bins. Stel dat u bijvoorbeeld een weergave maakt met Winst in Rijen en Staat in Kolommen. U zou het veld Staat kunnen beschouwen als een reeks bins: elke winstwaarde wordt gesorteerd in een bin die overeenkomt met de staat van waaruit de waarde is opgehaald. Als u echter waarden wilt bekijken voor Winst die zijn toegewezen aan bins zonder verwijzing naar een dimensie, kunt u een numerieke bin maken, waarbij elke afzonderlijke bin overeenkomt met een reeks waarden.

**Opmerking:** u kunt alleen voor relationele databronnen data in bins plaatsen en velden die in bins zijn opgeslagen, kunnen niet in berekeningen worden gebruikt. Het is echter mogelijk om een berekend veld te maken dat een bin van een specifiek formaat repliceert. Met `(FLOOR([Sales]/1000)*1000)` maakt u bijvoorbeeld bins met een formaat van 1000 die kunnen worden gebruikt met kubusdatabronnen en berekende velden.

Wanneer u bins maakt van een meetwaarde, maakt u een nieuwe dimensie. Dat komt omdat u een veld met een beperkte en discrete reeks mogelijke waarden maakt uit een veld met een onbeperkt, continu bereik van waarden. Wanneer de dimensie echter eenmaal is gemaakt, kunt u deze converteren in een continue dimensie. Dit kan bijvoorbeeld handig zijn als u een histogram wilt maken. Zie [Een histogram maken van een dimensie die is opgeslagen in bins](#CreateHisto).

**U maakt als volgt een dimensie die is opgeslagen in bins:**

1. Klik in het deelvenster Data met de rechtermuisknop (op een Mac met de Control-toets) op een meetwaarde en selecteer Maken \> Bins.
    
    ![Een vervolgkeuzemenu met opties om een nieuw berekend veld, groep of bin te maken met de bin geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_bins5.png)
2. Accepteer in het dialoogvenster Bins maken de voorgestelde nieuwe veldnaam Nieuw of geef een andere naam op voor het nieuwe veld.
    
    ![Een afbeelding met het dialoogvenster Bins maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_bins3.png)
    
    Op internet heeft het dialoogvenster de titel Bins bewerken en ziet het er enigszins anders uit, maar de opties zijn hetzelfde.
3. Geef een waarde op in het veld Formaat van bins of laat Tableau een waarde voor u berekenen.
    - Als Tableau de optimalisatieberekening snel genoeg kan uitvoeren, is de waarde die u aanvankelijk in Formaat van bins ziet het door Tableau geschatte optimale binformaat.
    - Als Tableau de optimalisatieberekening niet snel kan uitvoeren, krijgt het veld Formaat van bins de standaardwaarde 10. In dit geval kunt u op Voorgesteld formaat van bin klikken om Tableau de optimalisatieberekening te laten uitvoeren. De formule die Tableau gebruikt voor de berekening van het optimale binformaat is `Number of Bins = 3 + log2(n) * log(n)`.
        
        In de formule is _n_ het aantal verschillende rijen in de tabel. Het formaat van elke bin wordt bepaald door het verschil tussen de kleinste en de grootste waarden te delen door het aantal bins.

De vier alleen-lezen velden in het onderste gedeelte van het dialoogvenster Bins maken tonen de data die Tableau gebruikt om een binformaat voor te stellen. U kunt deze waarden ook overwegen als u handmatig een binformaat wilt instellen. De waarden zijn:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De minimumwaarde van het veld.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De maximumwaarde van het veld.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verschil</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Het verschil tussen de minimum- en maximumwaarden van het veld.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Aantal (uniek)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Het aantal afzonderlijke waarden (rijen) in de data.</td></tr></tbody></table>

Nadat u op OK hebt geklikt om het dialoogvenster Bins maken te sluiten, wordt er een nieuw veld dat is opgeslagen in bins weergegeven in het deelvenster Data.

Wanneer u een dimensie die is opgeslagen in bins aan de weergave toevoegt, fungeert elke bin als een container van gelijke grootte die data voor een specifiek waardenbereik samenvat. Er worden kolom- of rijkoppen gemaakt, waarbij elk binlabel de ondergrens aangeeft van het bereik van getallen dat aan de bin is toegewezen. Houd er rekening mee dat de ondergrens inclusief is.

## Een histogram maken van een dimensie die is opgeslagen in bins

Als u een dimensie die is opgeslagen in bins maakt, kunt u deze gebruiken als uitgangspunt voor het maken van een histogram. Voer met behulp van de dimensie Verkoop (bin), die is gemaakt volgens de bovenstaande instructies, de volgende stappen uit om een histogram te maken.

**Opmerking**: u kunt een histogram sneller maken met Laten zien. Zie [Een histogram maken](https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_histogram.htm) in de sectie met doe-het-zelf oefeningen voor informatie over het maken van een histogram met Laten zien.

1. Klik op de dimensie Verkoop (bin) in het deelvenster Data en kies Converteren naar Continu.
2. Sleep de dimensie Verkoop (bin) uit het deelvenster Data en plaats deze in de container Kolommen.
3. Sleep het oorspronkelijke veld Verkoop uit het deelvenster Data en zet dit neer in de container Rijen.
4. Klik op SOM(Verkoop) in Rijen en wijzig de aggregatie van Som in Aantal.

Het resultaat is een histogram:

![Een grafiek die de correlatie tussen verkoop en aantal verkopen weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calc_bins7.png)