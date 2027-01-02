---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21839c862655aee45d325cc50154539bfde703365cff328e9dae320e8547a138
title: "Creators: Data voorbereiden op het web"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 666e5a469ecbf65548d52c2ed8c52ec8281fbdc487def5f85ef91b3d8b73a326
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data voorbereiden op het web

Nadat u verbinding hebt gemaakt met data in Tableau Cloud of Tableau Server, kunt u de pagina Databron gebruiken om de databron in te stellen en de data voor te bereiden voor analyse.Om in Tableau een weergave te bouwen, analyses uit te voeren en de juiste informatie met de juiste mensen te communiceren, is het cruciaal dat de data zijn opgemaakt op een manier die werkt voor Tableau.

In dit artikel wordt beschreven hoe u data voorbereidt in de browser met Tableau Cloud of Tableau Server.Tableau ondersteunt voor het voorbereiden van uw data voor analyse grotendeels dezelfde functionaliteit in de browser en Tableau Desktop. Zie [Functievergelijking webauthoring en Tableau Desktop](https://help.tableau.com/current/pro/desktop/nl-nl/server_desktop_web_edit_differences.htm) voor specifieke verschillen tussen de twee.

**Opmerking over het actueel houden van de data**: Als u verbinding maakt met een gepubliceerd **plat bestand** (Excel of tekst), worden die data niet vernieuwd, zelfs niet als ze worden gewijzigd.Als de data zich op een **on-premises server** bevinden en via Tableau Desktop op internet wordt gepubliceerd, worden deze als een extract gerenderd en niet vernieuwd.Als u data die via Tableau Desktop zijn gepubliceerd, actueel wilt houden op internet, kunt u Tableau Bridge gebruiken.Zie [Data actueel houden](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm) en [Bridge gebruiken om data actueel te houden](https://help.tableau.com/current/pro/desktop/nl-nl/qs_refresh_local_data.htm) voor meer informatie over de vereisten.

## Rondleiding door de pagina Databron

![Het deelvenster Databron in Tableau Cloud.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/online_datasource.png)

De pagina Databron bestaat uit vier delen: 

### A: Linkerdeelvenster

Geeft details weer over de dataverbinding.Voor op Excel gebaseerde data toont het linkerdeelvenster bijvoorbeeld de naam van de Excel-werkmap en de bladen in die werkmap.Voor databases geeft het linkerdeelvenster de server, de database of het schema en de tabellen in de database weer.

### B: Canvas

Wanneer u verbonden bent met de meeste relationele en op bestanden gebaseerde data, kunt u een of meer tabellen naar het canvasgebied slepen om een join van tabellen te maken voor analyse.

In het canvas kunt u ook een join maken met tabellen uit dezelfde of meerdere databronnen.

### C: Dataraster

U kunt het dataraster gebruiken om velden te bekijken of hun namen te wijzigingen, berekeningen te maken, een voorbeeld van de wijzigingen te bekijken en meer.

### D: Metadataraster

Selecteer de knop metadataraster om de velden in de databron als rijen weer te geven.Deze weergave is nuttig bij het begrijpen van de structuur van de databron.

## Databronnen instellen

Nadat u verbinding hebt gemaakt met de data, gebruikt u de pagina Databron om de databron in te stellen en de data voor te bereiden voor analyse.Er zijn veel optionele configuraties die u kunt kiezen voordat u met de analyse begint.De configuraties die u op de pagina Databron kiest, creëren de databron die Tableau gebruikt om de data te interpreteren en ermee te communiceren.

[De databron plannen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_plan.htm)

[Uw data relateren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm)

[Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm)

[Joins maken van uw data](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.htm)

[Uw data verenigen](https://help.tableau.com/current/pro/desktop/nl-nl/union.htm)

[Een veld converteren naar een datumveld](https://help.tableau.com/current/pro/desktop/nl-nl/data_dateparse.htm)

[Data draaien van kolommen naar rijen](https://help.tableau.com/current/pro/desktop/nl-nl/pivot.htm)

[Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data-interpreter](https://help.tableau.com/current/pro/desktop/nl-nl/data_interpreter.htm)

### Velden bewerken en sorteren in het dataraster

U kunt wijzigingen aanbrengen in de velden in het dataraster.U kunt de veldnamen wijzigen, velden groeperen, aliassen maken, berekende velden maken, datatypen wijzigen en naar meetwaarden converteren.

[De basisprincipes van veldtypedetectie en naamgevingsverbeteringen](https://help.tableau.com/current/pro/desktop/nl-nl/data_clean_adm.htm)

[Aan de slag met berekeningen in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_create.htm)

[Een veld converteren naar een datumveld](https://help.tableau.com/current/pro/desktop/nl-nl/data_dateparse.htm)

[Datatypen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_datatypes.htm)

[Veldtypen: dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm)

## Databronnen beheren

[Databronnen bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/howto_connect.htm)

[Databronnen vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/refreshing_data.htm)

[Databronnen vervangen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_replace.htm)

[Databronnen sluiten](https://help.tableau.com/current/pro/desktop/nl-nl/close_connection.htm)

[Databronnen opslaan](https://help.tableau.com/current/pro/desktop/nl-nl/export_connection.htm)

[Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm)