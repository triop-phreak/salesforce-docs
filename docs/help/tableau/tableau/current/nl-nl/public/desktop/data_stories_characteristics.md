---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d228121979b1e8dff79d2c98c78c6bd782662feaff9336eec35f5799690fde97
title: "Instellingen voor Tableau-dataverhalen configureren: Kenmerken"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f2249a7879e1b0e9e2eb527437f4bf84ccad072cd108f6807c13053a78b3a0c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellingen voor Tableau-dataverhalen configureren: Kenmerken

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Binnen uw Tableau-dataverhaal kunt u de kenmerkeninstellingen configureren om context aan uw data te geven, zodat u inzichtelijkere verhalen krijgt. In uw verhaal kunt u bijvoorbeeld aangeven dat in de context van verkoop een hoger getal goed is. Maar in de context van klachten van klanten is een hoger getal slecht.

## Kenmerken voor dimensie en meetwaarden gebruiken

Uw verhaal- en nummeropmaak worden aangepast op basis van de meetwaarde. Standaard schrijft uw verhaal alle meetwaarden als getallen, en uw verhaal voert geen aanvullende berekeningen uit en past geen speciale regels voor rendering toe.

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm).
2. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal-object.
3. Klik op het tabblad Kenmerken in het dialoogvenster Dataverhaal.
4. Configureer uw opmaak, zoals nummertype, decimalen en negatieve waarden.
5. Klik op Opslaan.

## Meer informatie over meetwaardekenmerken

### Opmaak

Als waarden zijn opgemaakt als Percentages, dan schrijft het verhaal over verschillen in procentpunten in plaats van over procentuele wijzigingen zoals een verhaal zou doen voor nummerwaarden. Wanneer u een nummer opmaakt als Percentage in het tabblad Kenmerken, vermenigvuldigt Dataverhaal de waarde van het getal met 100 om het percentage te creëren dat in uw verhaal wordt weergegeven.

Als waarden zijn opgemaakt als Valuta, dan kunt u uw voorkeursvaluta opgeven. U kunt ook opgeven hoe u grote waarden (getallen groter dan één miljoen) wilt opmaken, bijvoorbeeld $ 1,3 miljoen in plaats van $ 1.300.000,00.

Voor zowel Nummers als Valuta kunt u opgeven hoe u wilt dat er over grote waarden en negatieve waarden wordt geschreven. Als u ervoor kiest om negatieve waarden tussen haakjes te vermelden, ziet u mogelijk geneste haakjes in uw verhaal wanneer over de negatieve waarde in een zin tussen haakjes wordt geschreven.

Wanneer u de opmaak voor Nummer kiest, kunt u ook opgeven of u wilt dat getallen kleiner dan of gelijk aan 10 in uw verhaal worden gespeld (in plaats van een cijfer te gebruiken).

Voor decimalen is Dynamisch de standaardoptie. Dit betekent dat het verhaal wordt afgerond op verschillende decimalen, afhankelijk van hoe groot of klein het getal is. Als de procentuele waarde kleiner is dan 10, heeft het getal twee decimalen. Als de procentuele waarde groter is dan 10, wordt het getal afgerond naar het dichtstbijzijnde gehele getal. U kunt ook opgeven hoeveel decimalen u wilt gebruiken, wat consistent in uw verhaal wordt gebruikt.

### Inhoud

U kunt betekenis toekennen aan grotere waarden. Grotere waarden voor verkoop zijn bijvoorbeeld goed, maar hogere waarden voor verliezen zijn slecht.

Bovendien kunt u kiezen hoe u waarden wilt aggregeren op basis van som of gemiddelde. Het is een best practice om dezelfde aggregatiemethode te kiezen die u gebruikt in de visualisatie. Voor verhoudingsmeetwaarden kiest u Gemiddeld en definieert u vervolgens de verhouding door de componentmeetwaarden van die verhoudingsmeetwaarde te selecteren. Meetwaarden die componenten van een verhouding zijn, moeten optelbaar zijn.

![Het menu Instellingen wordt geopend op het tabblad Kenmerken, waarbij de aggregatie is ingesteld op gemiddeld, de verhouding is ingeschakeld en een verhouding is gemaakt voor winst en verkoop.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_ratio.png)

Voor cumulatieve meetwaarden (alleen beschikbaar voor continue verhalen) kiest u **Som** en geeft u vervolgens op dat de meetwaarde al cumulatief is. Continue verhalen schrijven over het totaal van de meetwaarde in de reeks.

### Sorteren

Om dimensiewaarden te sorteren, klikt u op het pictogram voor pijl omhoog/omlaag om te sorteren op basis van de oudste of nieuwste tijdwaarden in uw dimensie.

**Opmerking:** Het sorteren van dimensiewaarden is alleen beschikbaar voor continue verhalen.