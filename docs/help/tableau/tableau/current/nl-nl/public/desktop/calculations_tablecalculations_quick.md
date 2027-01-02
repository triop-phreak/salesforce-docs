---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2a8eca0836c9112b7aebea86129e8c379cb6045347b02b75c26a2e0b7ebfba3
title: Snelle tabelberekeningen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc7898a7baad1f9d139249e0918bf5449662cb4a4f641e85f9087eedc54d0345
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Snelle tabelberekeningen

Met snelle tabelberekeningen kunt u snel een algemene tabelberekening op uw visualisatie toepassen met behulp van de meest gebruikelijke instellingen voor dat berekeningstype. In dit artikel wordt aan de hand van een voorbeeld gedemonstreerd hoe u een snelle tabelberekening op een visualisatie kunt toepassen.

De volgende snelle tabelberekeningen zijn beschikbaar in Tableau en kunnen worden gebruikt:

- Lopend totaal
- Verschil
- Procentueel verschil
- Percentage van totaal
- Rangschikking
- Percentiel
- Voortschrijdend gemiddelde
- YTD totaal
- Samengestelde groei
- Jaarlijkse groei
- YTD groei

Zie [Typen tabelberekening](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_definebasic_runningtotal.htm) voor meer informatie over enkele hiervan.

## Waarin verschilt een snelle tabelberekening van een tabelberekening?

Snelle tabelberekeningen zijn tabelberekeningen die u snel kunt toepassen op uw visualisatie in Tableau. Ze worden toegepast op de visualisatie met de meest gebruikelijke instellingen voor het door u gekozen berekeningstype, zodat u verder kunt gaan met uw analyse. Bij traditionele tabelberekeningen kunt u dezelfde instellingen toepassen, maar moet u deze handmatig toepassen.

## Een snelle tabelberekening toepassen op de visualisatie

Volg de onderstaande stappen om te leren hoe u een snelle tabelberekening op een visualisatie kunt toepassen.

### De visualisatie instellen

1. Open Tableau Desktop en maak verbinding met de databron **Voorbeeld - Superstore** die bij Tableau wordt geleverd, en navigeer naar een nieuw werkblad.
2. Sleep **Besteldatum** vanuit het deelvenster Data naar de container Kolommen.
3. Sleep Staat naar de container Rijen.
4. Sleep Verkoop naar Tekst op de kaart Markeringen.
5. Sleep Winst naar Kleur op de kaart Markeringen.
6. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Vierkant.
    
    ![De vervolgkeuzelijst van de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/quicktablecalc1.png)

De visualisatie ziet er nu als volgt uit:

![Een heatmap met verkoopdata per staat en jaar.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/quicktablecalc2.png)

### De snelle tabelberekening toepassen

1. Klik op de kaart Markeringen met de rechtermuisknop op SUM(Winst) en selecteer Snelle tabelberekening > Voortschrijdend gemiddelde.
    
    **Opmerking**: U kunt alleen snelle tabelberekeningen uitvoeren op meetwaarden in de weergave.
    
    Er verschijnt een deltasymbool op het veld om aan te geven dat er een snelle tabelberekening op het veld wordt toegepast. De kleuren in de visualisatie worden bijgewerkt om het voortschrijdend gemiddelde van de winst over de jaren heen weer te geven.

![Snelle tabelberekening.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/quicktablecalc3.gif)

### (Optioneel) De snelle tabelberekening aanpassen

1. Klik op de kaart Markeringen met de rechtermuisknop SUM(Winst) en selecteer Tabelberekening bewerken.
2. In het dialoogvenster dat wordt geopend, kunt u de volgende opties configureren:

- Het berekeningstype
- Hoe de waarden geaggregeerd moeten worden
- Hoe de berekening gemaakt moet worden (hoe de berekening te adresseren en partitioneren)

Zie [Typen tabelberekening](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_definebasic_runningtotal.htm) en [De basis: adressering en partitionering](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations.htm#Basics) voor meer informatie over deze opties.

De visualisatie wordt bijgewerkt naarmate u wijzigingen aanbrengt in de berekening. Highlights en nummering worden gebruikt om te laten zien hoe de berekening wordt gemaakt. In de volgende afbeelding wordt de berekening bijvoorbeeld voor elke Staat in de tabel berekend.

![Het dialoogvenster Tabelberekening.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/quicktablecalc4.png)

Als deze instelling wordt gewijzigd, worden de visualisatie en highlights bijgewerkt om de wijziging aan te geven.

![Het dialoogvenster Tabelberekening.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/quicktablecalc5.png)

## Zie ook

[Berekeningen begrijpen: tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_understand_types.htm#Table)

[Waarden transformeren met tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations.htm)

[Tabelberekeningen aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_custom.htm)