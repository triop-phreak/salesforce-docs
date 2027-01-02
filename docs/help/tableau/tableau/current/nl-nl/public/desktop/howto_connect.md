---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 005d5504747302d1d5793307baf49ab935787387089061e55b4e535a3e9c89fe
title: Databronnen bewerken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/howto_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/howto_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 196d8955d63497fe0ce1579a24349bf9dc3e477c020043af2988688d3ab9ef69
description: Edit data sources, including joining tables, creating calculations, and renaming fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databronnen bewerken

Om de functionaliteit van uw werkmap te verbeteren, wijzigt u de databron waarvan de werkmap afhankelijk is.Door uw databron te bewerken, kunt u verschillende taken uitvoeren, zoals het via een join-bewerking toevoegen van tabellen.Voor een breder begrip van veelvoorkomende bewerkingstaken bekijkt u deze bronnen:

- **Tabellen toevoegen aan uw data**: Ontdek hoe u [meerdere tabellen kunt combineren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm) in uw databron om uitgebreide inzichten te krijgen en beter onderbouwde analyses te maken.
- **Verbinding maken met een aangepaste SQL-query (Tableau Desktop)**: ontdek hoe u [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/public/desktop/nl-nl/customsql.htm) zodat u de kracht van SQL kunt benutten om data volgens uw specifieke vereisten te extraheren en te bewerken.
- **Een opgeslagen procedure gebruiken (Tableau Desktop)**: krijg inzichten wanneer u [Een opgeslagen procedure gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/connect_basic_stored_procedures.htm) waarmee u vooraf gedefinieerde sets acties of berekeningen op uw data kunt uitvoeren.

## Hoe u de databron bewerkt

1. Ga naar een willekeurig werkblad en selecteer een databron in het menu Data.
2. Selecteer Databron bewerken.
3. Breng op de pagina met de databron de wijzigingen aan in de databron.De datatabel wordt bijgewerkt met de data uit de nieuwe databron.

![Verbinding maken met databron in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/howto_connect_img_1.01.png)

  

## Door het dataraster navigeren

Op de pagina Databron kunt u opties wijzigen om uw data te analyseren en visualiseren.Eén van deze opties is Sorteren, waarmee u uw data op een gestructureerde manier kunt ordenen.Door kolommen en rijen te sorteren, kunt u de beschikbare informatie eenvoudig ordenen en begrijpen.

### Kolommen sorteren

Kolommen sorteren is een eenvoudige en efficiënte manier om uw data te ordenen.Het proces is eenvoudig, of u de kolommen nu wilt sorteren op basis van tabel of databron.In het raster kunt u kolommen sorteren door de vervolgkeuzelijst Velden sorteren te openen en de gewenste sorteeroptie te selecteren.

![Een vervolgkeuzemenu met de opties voor de volgorde van de databronnen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/grid_sort_columns.png)

**Opmerking:** er kan zich een gewijzigde sorteerstatus voordoen als bepaalde taken ertoe leiden dat er nieuwe kolommen aan het raster worden toegevoegd.

### Rijen sorteren

Om rijen in een bepaalde volgorde te rangschikken, hoeft u alleen maar de sorteerknop te gebruiken.Met één klik kunt u rijen in oplopende volgorde sorteren.Voor aflopende volgorde moet u nog een keer op de sorteerknop klikken.Als u de selectie ongedaan te maken, klikt u nog een keer op de sorteerknop.

![Een vervolgkeuzelijst met klantnamen, alfabetisch gesorteerd in oplopende volgorde.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/grid_sort_rows.png)

## Veldnamen wijzigen en opnieuw instellen

In Tableau zijn duidelijke en betekenisvolle kolom(veld)namen essentieel om data effectief te analyseren en visualiseren.

### Een veldnaam wijzigen

Een veldnaam in Tableau wijzigen:

1. Zoek naar het veld waarvan u de naam wilt wijzigen.
2. Dubbelklik op de huidige naam.
3. Voer de nieuwe naam in voor het veld.
4. Druk op Enter of klik buiten het veld om de wijzigingen op te slaan.

![Klantnamen gesorteerd in oplopende volgorde.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/grid_rename_column.png)

### Namen opnieuw instellen

Als u wijzigingen hebt aangebracht in een veldnaam en wilt terugkeren naar de oorspronkelijke naam, is er in Tableau een terugzetoptie:

1. Klik op het vervolgkeuzemenu van het veld.
2. Selecteer **Naam opnieuw instellen**.

De naam wordt teruggezet op de oorspronkelijke naam, zoals die is aangegeven in de onderliggende data.

![Een vervolgkeuzemenu met Naam terugzetten geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/grid_reset_name.png)

### Automatische naamswijzigingen terugzetten

Met de opdracht Terugzetten worden alle veldnamen opnieuw ingesteld die automatisch zijn gewijzigd door de naamgevingsverbeteringen in Tableau.Voor meer informatie verwijzen wij u naar [De basisprincipes van veldtypedetectie en naamgevingsverbeteringen](https://help.tableau.com/current/public/desktop/nl-nl/data_clean_adm.htm).

### Berekeningen maken.

Met berekeningen kunt u complexe datamanipulaties uitvoeren en nieuwe inzichten krijgen op basis van uw bestaande dataset.Tableau biedt drie primaire typen berekeningen:

- Basisexpressies
- Level of Detail (LOD)-expressies
- Tabelberekeningen

Voor hulp bij het kiezen van de te gebruiken berekening, verwijzen wij u naar [Het juiste berekeningstype kiezen](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_understand_which.htm).

U kunt berekeningen, groepen of bakken maken op basis van bestaande velden in de databron.Klik om te beginnen op de vervolgkeuzepijl van de kolom en selecteer een van de opties.

**Opmerking:** als u een geaggregeerde berekening maakt, zijn de waarden die in het raster worden getoond pas betekenisvol als de berekening wordt gebruikt in de context van het detailniveau van de weergave.

![Er wordt een vervolgkeuzemenu getoond met de geselecteerde keuze om een berekend veld te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/grid_calcs_groups_bins.png)

### Extractdata weergeven

Wanneer u Web Data Connector gebruikt, kunt u de geëxtraheerde data in het raster bekijken.Dit omvat alleen-extract-berekeningen zoals MEDIAN.Houd er rekening mee dat in de Extract-modus de volgorde van de rijen in de databron kan afwijken van de volgorde van de rijen in de Live-modus.

![Bekijk de berekeningen van de omzet volgens de mediaan.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/grid_extract.png)

### Waarden kopiëren

Volg deze stappen om waarden in het raster te kopiëren.

1. Selecteer de gewenste waarden.
2. Klik met de rechtermuisknop op de geselecteerde waarden.
3. Selecteer **Kopiëren** in het menu.

## Semantiek onderzoeken

Gebruik het metadataraster in Tableau om de semantiek van uw databron te analyseren en aan te passen.Met het raster kunt u de kolommen in uw data en de respectievelijke datatypen beoordelen.U kunt routinematige beheertaken uitvoeren, zoals namen van kolommen wijzigen, kolommen verbergen, datatypen wijzigen en de geografische rol van een kolom aanpassen.

**Opmerking:** bij het werken met kubusdatabronnen kunnen de specifieke taken voor semantisch beheer verschillen.

### Standaard semantische weergaven

Nadat u uw databron hebt geconfigureerd, worden de data in het raster getoond.Bij verbinding met een kubusdatabron (multidimensionaal) worden de data automatisch gepresenteerd.De standaardweergave kan anders zijn voor alternatieve databrontypen, zoals Salesforce- of Tableau-dataextracten.

### Semantiek beoordelen

In het metadataraster worden de kolommen uit uw databron in de vorm van rijen getoond, samen met essentiële informatie over elke kolom.Dit omvat het datatype van de kolom, de veldnaam in Tableau en de externe veldnaam.

### Semantiek beheren

Afhankelijk van het type data waarmee u bent verbonden, kunt u taken uitvoeren, zoals het verbergen van meerdere kolommen tegelijk of het snel wijzigen van de namen van kolommen.

## De locatie van uw databron in een werkmap wijzigen

Terwijl u met data in uw werkmap werkt, kan het voorkomen dat u de locatie van uw databron moet wijzigen.In deze sectie wordt uitgelegd hoe u uw werkmap naar de juiste locatie kunt omleiden zonder dat er werk verloren gaat, of de naam of locatie van de databron nu is gewijzigd of u uw analyse wilt toepassen op een vergelijkbare databron.

### De locatie van een databron wijzigen

1. Klik met de rechtermuisknop op de databron die u in het deelvenster Data wilt bewerken.
2. Selecteer **Verbinding bewerken** in het menu.
3. In het dialoogvenster Verbinding bewerken zijn er twee opties:
    - Ga naar de nieuwe locatie van de databron door het bestandssysteem van uw computer te doorzoeken.
    - Selecteer een geheel nieuwe databron door op de knop **Bladeren** te klikken en een ander bestand te kiezen.
4. Nadat u de nieuwe locatie of databron hebt geselecteerd, selecteert u **OK** om de wijzigingen op te slaan.

![Een Tableau-venster waarin een verbinding met een Microsoft Excel-bestand wordt getoond.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/howto_connect_img_201.png)

## Veldverwijzingen vervangen

Wanneer u een databron vervangt, worden alle werkbladen in de werkmap die de oorspronkelijke databron gebruikten, bijgewerkt naar de nieuwe databron.Als de nieuwe databron echter niet dezelfde veldnamen heeft als het origineel, worden de ongeldige velden gemarkeerd met een uitroepteken.U kunt dit probleem oplossen door de verwijzingen naar deze velden te vervangen.

Stel, u hebt een werkmap die is gekoppeld aan een databron waarin een veld voorkomt met de naam 'Klantnaam'.U vervangt de databron en een van de veldnamen is 'Naam'.In dit geval wordt het veld 'Klantnaam' nog steeds weergegeven in het deelvenster Data, maar is het gemarkeerd als ongeldig.

Om het veld weer geldig te maken, moet u de verwijzingen vervangen.Dit betekent dat u het ongeldige veld kunt toewijzen aan een geldig veld in de nieuwe databron.Wijs hier 'Klantnaam' toe aan 'Naam'.

![Databron-velden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/howto_connect_img_501.png)

### Veldverwijzingen vervangen

1. Klik met de rechtermuisknop (of Control-klik op een Mac) op het ongeldige veld in het deelvenster Data.
2. Selecteer **Referenties vervangen.**
3. Selecteer in het dialoogvenster Referenties vervangen een veld in de nieuwe databron dat overeenkomt met het ongeldige veld.

![Veldcontextmenu met de optie om referenties te vervangen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/howto_connect_img_502.png)

## De naam van de databron wijzigen

Wanneer u verbinding maakt met een databron in Tableau Desktop, wordt u gevraagd deze een naam te geven.Deze naam wordt gebruikt om de databron binnen Tableau te identificeren. Dit kan handig zijn als u meerdere databronnen in één werkmap hebt.Hiermee kunt u de specifieke details van elke verbinding bijhouden.

### De naam van een databron wijzigen

1. Ga naar het menu Data.
2. Selecteer **Naam wijzigen.**

Door uw verbindingen de juiste naam te geven, kunt u eenvoudig onderscheid maken tussen verschillende databronnen en deze efficiënt beheren.U kunt de eigenschappen van een verbinding ook bekijken door de databron te selecteren in het menu data en **Eigenschappen** te kiezen.

![Opties voor het bewerken van verbindingsopties in het deelvenster Databron.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/howto_connect_img_401.png)

## De databron dupliceren (Tableau Desktop)

Soms wilt u wijzigingen aanbrengen in een databron, zoals meer tabellen toevoegen, velden verbergen en weergeven of standaardwaarden voor velden instellen.Wanneer u deze wijzigingen doorvoert, heeft dit invloed op alle werkbladen die gebruikmaken van de databron.U kunt de databron dupliceren, zodat u wijzigingen kunt aanbrengen zonder dat dit gevolgen heeft voor de bestaande werkbladen.Volg deze stappen om een databron in Tableau Desktop te dupliceren:

1. Open uw werkmap in Tableau Desktop.
2. Ga naar het menu Data, bovenaan in het scherm.
3. Selecteer de databron die u wilt dupliceren.
4. Kies **Dupliceren** in het vervolgkeuzemenu.

**Opmerking:** nadat u een databron hebt gedupliceerd, wordt aan de naam van het duplicaat de tekst 'kopie' toegevoegd.Zo weet u zeker dat u het verschil kunt zien tussen de originele bron en het duplicaat van de bron.

![Een databron wordt gedupliceerd en op een canvas gesleept.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/howto_connect_img_301.png)