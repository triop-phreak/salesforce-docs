---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f85c08038843aab9d215b0715088d7756016fa5516cfc5c0705c33f8c630b6fc
title: Databronpagina
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8905f765b7632238081c0dfa6b32f418ad5ab13a5704c0f69315e6dcbe950525
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databronpagina

Tijdens uw analyse in Tableau hebt u de flexibiliteit om de databron te wijzigen. U kunt dit doen op de databronpagina waar Tableau u naartoe stuurt nadat u de eerste verbinding met uw data tot stand hebt gebracht. Bovendien kunt u de databronpagina openen door het tabblad **Databron** te selecteren vanaf elke locatie in de werkmap.

De databronpagina bestaat doorgaans uit vier hoofdgebieden: linkerdeelvenster, canvas, dataraster en ofwel het metadataraster of het semantisch raster.

![Een databronpagina met de vier hoofdgebieden: linkerdeelvenster, canvas, dataraster en metadataraster.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/environ_workspace_datasource_page.png)

**A.** [Linkerdeelvenster](#Left): Toont de verbonden databron en andere details over uw data.

**B.** [Canvas](#Canvas): logische laag - Het canvas wordt geopend met de logische laag, waar u relaties tussen logische tabellen kunt maken.

**C.** [Canvas](#Canvas): fysieke laag - Dubbelklik op een tabel in de logische laag om naar de fysieke laag te gaan, waar u joins en verenigingen tussen tabellen kunt toevoegen.

**D.** [Dataraster](#Data): Toont de eerste 1000 rijen met data in de Tableau-databron weer.

**E.** [Metadataraster](#Metadata): Toont de velden in uw databron weer als rijen.

[Terug naar boven](#top)

* * *

## Linkerdeelvenster

In het linkerdeelvenster van de databronpagina worden details over uw data getoond. De data waarmee Tableau Desktop is verbonden. U kunt het linkerdeelvenster ook gebruiken om meer verbindingen toe te voegen aan de databron en zo joins op basis van meerdere databases te maken.

- Bij data op basis van een bestand worden in het linkerdeelvenster de bestandsnaam en de werkbladen in het bestand getoond.
- Voor relationele data toont het linkerdeelvenster de server, de database of het schema en de tabellen in de database.
- Voor kubusdata (multidimensionale data) wordt het linkerdeelvenster niet getoond.

## Canvas

Wanneer u verbinding maakt met relationele en op bestanden gebaseerde databronnen in Tableau, kunt u tabellen naar het canvasgebied slepen om te beginnen met het opzetten van uw databron. Het canvas is verdeeld in twee conceptuele lagen: een logische laag en een fysieke laag. Standaard wordt de logische laag getoond, waarin de relaties tussen logische tabellen worden weergegeven. Om over te schakelen naar de fysieke laag, dubbelklikt u op een logische tabel om joins en verenigingen te maken tussen tabellen in de fysieke laag.

Logische tabellen kunnen beschrijvingen bevatten die in de bijbehorende knopinfo worden weergegeven. Deze knopinfo wordt alleen weergegeven op het tabblad Databron.

Als u een beschrijving wilt toevoegen, selecteert u een tabel op het canvas en klikt u op het bewerkingspictogram (potlood) naast de beschrijving in het onderste deelvenster.

![Knopinfo van een tabel met een beschrijving van het veld en een markering rond het beschrijvingsgedeelte van het onderste deelvenster](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/environ_workspace_datasource_tabledescriptions.png)

Bij webauthoring zijn alle links in een beschrijving actief en kunnen ze direct worden geopend door erop te klikken.

**Kubussen**

Wanneer u met kubusdatabronnen werkt, worden in het bovenste gedeelte van de databronpagina de beschikbare catalogi, query's en kubussen weergegeven die u kunt gebruiken. Hiermee kunt u verbinding maken met data uit kubusbronnen in Tableau en deze analyseren.

### Uw databron vernieuwen

U kunt uw data bijwerken wanneer deze veranderen, afhankelijk van het type data waarmee u bent verbonden. Als u bijvoorbeeld bent verbonden met een data-extract, kunt u dit vernieuwen met de knop **Vernieuwen** naast het gedeelte Verbinding aan de linkerkant van het deelvenster.

Zie [Databronnen vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/refreshing_data.htm) voor meer informatie over vernieuwingsopties.

Zie [Extracten vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm) voor meer informatie over het vernieuwen van data-extracten.

## Dataraster

Gebruik het dataraster om de velden en de eerste rijen met data in de Tableau-databron te analyseren. Met het dataraster kunt u semantische wijzigingen maken in de Tableau-databron, zoals velden sorteren of verbergen, velden hernoemen, berekeningen maken en aliassen toevoegen. Wanneer u in de logische laag werkt, kunt u de data bekijken die specifiek zijn voor de geselecteerde tabel.

De fysieke laag toont samengevoegde data die het resultaat zijn van joins en verenigingen. Voor Web Data Connector, op bestanden gebaseerde en relationele databronnen in de Extractmodus biedt het raster toegang tot het extraheren van data, inclusief het uitsluitend extraheren van berekeningen.

- Op de logische laag ziet u de data voor de geselecteerde tabel.
- Op de fysieke laag ziet u de samengevoegde data op basis van de joins en verenigingen.

Velden selecteren

Als u meerdere velden in het raster wilt selecteren, selecteert u een kolom en sleept u vervolgens de muis om meer kolommen te selecteren.

Om alle velden te selecteren, klikt u op het gebied in de linkerbovenhoek van het raster, zoals in dit voorbeeld.

![Een diagram dat laat zien waar u in de linkerbovenhoek van het raster moet klikken om alle velden te selecteren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/environ_workspace_datasource_preview_click.png)

**Opmerking:** Het raster wordt niet weergegeven voor kubusdata (multidimensionaal).

## Metadataraster

Het metadataraster toont de velden in uw databron als rijen, zodat u de semantiek kunt analyseren en taken kunt uitvoeren zoals velden hernoemen of meerdere velden verbergen. Wanneer u verbonden bent met een kubus of alleen data wilt extraheren, wordt het metadataraster standaard getoond.