---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa2be157ae47949e85febc05587d29a5f439164d48275e7c86f005f800dcec35
title: Datatypen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8685f168272d969af2194a46ae986e5833d3ff80118e593c1d2a9893542f5af5
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datatypen

Alle velden in een databron hebben een datatype. Het datatype weerspiegelt het soort informatie dat in dat veld is opgeslagen, bijvoorbeeld gehele getallen (410), datums (23-1-2025) en tekenreeksen ('België'). Het datatype van een veld wordt geïdentificeerd in het deelvenster **Data** met een van de onderstaande pictogrammen.

## Pictogrammen voor datatypen in Tableau

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Pictogram</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Datatype</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/symbol_text.png" style="text-align: center;" alt="Tekst of tekenreekswaarden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tekstwaarden (tekenreeks)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/symbol_date.png" style="text-align: center;" alt="Het pictogram Datumwaarden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Datumwaarden</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/symbol_datetime.png" alt="Datum- en tijdwaarden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Datum- en tijdwaarden</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/symbol_number.png" style="text-align: center;" alt="Numerieke waarden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Numerieke waarden (geheel getal of decimaal)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/symbol_bool.png" style="text-align: center;" alt="Het pictogram voor de Booleaanse waarde Waar."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Booleaanse waarden (alleen relationeel)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/geoicon.png" style="text-align: center;" alt="Het pictogram Wereldbol dat aangeeft dat de geografische rol op het veld is toegepast."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Geografische waarden (gebruikt bij kaarten)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Afbeeldingsrol (gebruikt met URL's voor koppelingen naar afbeeldingen)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="Het pictogram van de groepscluster van Schemaviewer."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Clustergroep (gebruikt met <a href="https://help.tableau.com/current/public/desktop/nl-nl/clustering.htm" target="_blank" class="xref">Clusters in data zoeken</a>)</td></tr></tbody></table>

U kunt het datatype voor een veld wijzigen op de pagina **Databron** of in het deelvenster **Data**.

## Het datatype voor een veld wijzigen op de pagina Databron

Soms interpreteert Tableau het datatype van een veld verkeerd. Tableau kan bijvoorbeeld een veld dat datums bevat, interpreteren als een datatype met gehele getallen in plaats van als een datumdatatype.

U kunt het datatype wijzigen voor een veld dat deel uitmaakte van de oorspronkelijke databron (in tegenstelling tot een berekend veld dat in Tableau is gemaakt) op de pagina **Databron**.

1. Klik op het pictogram datatype voor het veld (zoals weergegeven in de bovenstaande tabel).
2. Kies een nieuw datatype uit de vervolgkeuzelijst:
    
    ![Keuzelijst met datatype, met geselecteerde tekenreeks- en standaardopties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datatype0.png)

**Tip**: zorg dat u de datatypen wijzigt vóórdat u een extract maakt. Anders zijn uw data mogelijk niet nauwkeurig. Als een veld met zwevende punten in de oorspronkelijke databron door Tableau bijvoorbeeld als geheel getal wordt geïnterpreteerd en u uw extract maakt voordat u het datatype van het veld wijzigt, wordt een deel van de precisie van het resulterende veld met zwevende punten in Tableau afgekapt.

Zie [Databronpagina](https://help.tableau.com/current/public/desktop/nl-nl/environment_datasource_page.htm) op de pagina Databron voor informatie over het wijzigen van datatypen.

## Het datatype voor een veld wijzigen in het deelvenster Data

Om het datatype van een veld te wijzigen in het deelvenster Data, klikt u op het pictogram links van de veldnaam en kiest u vervolgens een nieuw datatype in de vervolgkeuzelijst.

![In een vervolgkeuzemenu worden de datatypen voor een veld weergegeven, waarbij tekenreeks is geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datatype2.png)

## Het datatype voor een veld wijzigen in de weergave

Om het datatype van een veld in een weergave te wijzigen, klikt u met de rechtermuisknop (Control en klik op een Mac) op het veld in het deelvenster Data, kiest u vervolgens Datatype wijzigen en selecteert u daarna het juiste datatype in de vervolgkeuzelijst.

![vervolgkeuzemenu met het datatype wijzigen geselecteerd, en de tekenreeks en standaard subopties geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datatype1.png)

**Opmerking:** soms zijn de data in uw database nauwkeuriger dan Tableau kan modelleren. Wanneer u deze waarden aan de weergave toevoegt, wordt een precisiewaarschuwing getoond in de rechterhoek van de statusbalk. Zie [Statusbalkinformatie](https://help.tableau.com/current/public/desktop/nl-nl/environment_workspace.htm#StatusBar).

## Gemengde datatypen in data uit bestanden

De meeste kolommen in een Microsoft Excel-, Microsoft Access- of .csv-bestand (door komma's gescheiden waarden) bevatten waarden die allemaal van hetzelfde datatype zijn (booleaans, datums, getallen of tekst). Wanneer u verbinding maakt met het bestand, maakt Tableau een veld in het juiste gebied van het deelvenster Data voor elke kolom. Datums en tekstwaarden zijn dimensies, en getallen zijn meetwaarden.

Bestanden waarmee u verbinding maakt, kunnen echter kolommen bevatten met een combinatie van datatypen, zoals getallen en tekst, of getallen en datums. Wanneer u verbinding maakt met het bestand, wordt de kolom met gemengde waarden toegewezen aan een veld met één datatype in Tableau. Daarom kan een kolom die getallen en datums bevat, worden toegewezen als datatype Getal (waardoor het een meetwaarde wordt) of worden toegewezen als een datatype Datum (in welk geval Tableau deze als een dimensie behandelt).

Tableau bepaalt hoe kolommen met gemengde waarden aan datatypen moeten worden toegewezen op basis van de datatypen van de eerste 10.000 rijen in een Excel-databron en de eerste 1.024 rijen in een .csv-databron. Als de meeste van de eerste 10.000 rijen bijvoorbeeld tekstwaarden zijn, wordt de hele kolom toegewezen om het datatype Tekst te gebruiken.

**Opmerking:** lege cellen creëren ook kolommen met gemengde waarden, omdat hun opmaak anders is dan die van tekst, datums of getallen.

Wanneer Tableau voor elk veld een datatype bepaalt en de waarden in een veld niet overeenkomen met dat datatype, verwerkt Tableau het veld op verschillende manieren, afhankelijk van het datatype. Soms vult Tableau deze velden bijvoorbeeld in met null-waarden, zoals weergegeven in de volgende tabel:

| Toegewezen datatype | Behandeling van andere datatypen in het veld. |
| --- | --- |
| Tekst | Datums en cijfers worden behandeld als tekst. Nullen worden niet gemaakt. |
| Datums | Tekst wordt behandeld als null. Een getal wordt behandeld als de dag in numerieke volgorde vanaf 1-1-1900. |
| Nummers | Tekst wordt behandeld als null. Een datum wordt beschouwd als het aantal dagen sinds 1-1-1900. |
| Booleaanse waarde | Tekst, datums en cijfers worden behandeld als null. |

Als het gebruik van velden gebaseerd op kolommen met gemengde waarden problemen oplevert bij het analyseren van uw data, kunt u een van de volgende handelingen uitvoeren:

- Formatteer lege cellen in uw onderliggende databron zodat ze overeenkomen met het datatype van de kolom.
- Maak een nieuwe kolom die de gemengde waarden niet bevat.