---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 484cfc918ee3dc38e70f97dd15811a7f2e7c38d1222045718960fd23ced82db5
title: Tabelstructuur definiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_tableoptions.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_tableoptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8752bdad3b5c14cbabc6061f17967915ba92dd0d7cd538c616d84b756ab7c372
description: Define table structure including aspect ratio, number format, and row/column attributes.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tabelstructuur definiëren

Naast de standaardopmaak zijn er nog enkele andere instellingen die de tabelstructuur definiëren. U kunt deze instellingen wijzigen door Analyse > Lay-out tabel > Geavanceerd te selecteren om het dialoogvenster Tabelopties te openen. Daar kunt u de hoogte-breedteverhouding, de standaardgetalopmaak, rij- en kolomkenmerken en de standaardlabelrichting voor labels aan de onderkant van de weergave opgeven. Hoewel deze instellingen op de gehele weergave van toepassing zijn, kunnen sommige worden overschreven met gebruik van het deelvenster Opmaak.

## De hoogte-breedteverhouding instellen  

De hoogte-breedteverhouding heeft betrekking op de verhouding tussen de breedte en de hoogte van het deelvenster. U kunt de hoogte-breedteverhouding beperken tot een bepaalde waarde of deze helemaal niet beperken. Een onbeperkt asbereik kan nuttig zijn omdat dit betekent dat de assen niet dezelfde lengte hoeven te hebben.

Wanneer u de grootte van een rij of kolom handmatig wijzigt, is de hoogte-breedteverhouding niet meer beperkt. De instelling voor de hoogte-breedteverhouding is alleen van toepassing op weergaven met continue assen in de containers voor rij en kolom. Nominatieve assen worden niet beïnvloed door de instellingen voor de hoogte-breedteverhouding.

## De standaardgetalopmaak instellen  

U kunt het aantal decimalen definiëren dat standaard voor getallen in de weergave wordt weergegeven. Als u Automatisch selecteert, bepaalt Tableau automatisch het aantal decimalen op basis van de data in het veld. Als u Handmatig selecteert, kunt u tot 16 decimalen weergeven.

## Rijkenmerken instellen  

Selecteer uit de volgende rijkenmerken:

- Maximale niveaus van rijlabels: bepaalt het aantal velden dat aan de container Rijen kan worden toegevoegd voordat de kopteksten op hetzelfde niveau worden gecombineerd.
    
    ![Een dialoogvenster met opties voor het instellen van tabeleigenschappen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/definetables_table-dialog3.png)
    
    Als u bijvoorbeeld het Maximale niveaus van rijlabels instelt op 3 en 5 discrete velden in de container Rijen plaatst, worden de kopteksten van de eerste, tweede en derde rij in dezelfde koptekst weergegeven, gescheiden door komma's (ze worden gecombineerd op hetzelfde koptekstniveau).
    
    ![Een tabel met klantnamen, staten, steden en postcodes.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/definetables_combined-row-labels.png)
    
    In dit voorbeeld zijn Klantnaam, Regio, Staat, Stad en Postcode de 5 discrete velden in de container Rijen. Het maximale niveau van rijlabels is ingesteld op 3. In het resulterende overzicht wordt Klantnaam gecombineerd met Regio en Staat in de eerste kolom.
- Maximale niveaus van horizontale rijlabels: bepaalt het aantal velden dat in de container Rijen kan worden geplaatst voordat kopteksten automatisch verticaal in plaats van horizontaal worden georiënteerd wanneer de tabel niet in de weergave past.

## Kolomkenmerken instellen  

Selecteer uit de volgende kolomkenmerken:

- Maximale niveaus van kolomlabels: bepaalt het aantal velden dat in de container Kolommen kan worden geplaatst voordat Tableau de labels begint te combineren. Als u het maximale niveau van kolomlabels bijvoorbeeld instelt op 8 en 9 discrete velden in de container Kolommen plaatst, worden de eerste en tweede kolomkoppen in dezelfde koptekst weergegeven, gescheiden door een komma (ze worden gecombineerd op hetzelfde koptekstniveau).
- Binnenste niveau onderaan de weergave weergeven als er sprake is van een verticale as: geeft het binnenste niveau van kolomkoppen onderaan de weergave weer (in tegenstelling tot bovenaan) wanneer een verticale as aan de weergave is toegevoegd.
- Standaardrichting van labels onderaan de weergave: bepaalt of labels onderaan de weergave standaard horizontaal of verticaal worden georiënteerd. U kunt tussen de horizontale en verticale opties schakelen door op Ctrl-L te drukken op uw toetsenbord (Command-L op een Mac).