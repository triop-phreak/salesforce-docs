---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92905d9d46a89e938578ac361922717994cb684f5ca3fb52c50c71d7ba52943e
title: Extractvernieuwingen inplannen voor een virtuele verbinding
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/online/nl-nl/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da23b88e8e8a88f89a958d1e8c30cac13bada72b8cb5d89de3675da7913db232
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extractvernieuwingen inplannen voor een virtuele verbinding

Een van de voordelen van virtuele verbindingen is dat u hetzelfde extract meerdere keren kunt hergebruiken. Hierdoor wordt de dataverspreiding verminderd en worden overbodige extractvernieuwingstaken geëlimineerd. Om ervoor te zorgen dat de geëxtraheerde data actueel zijn voor alle inhoud die een virtuele verbinding gebruikt, kunt u een extractvernieuwingsschema maken voor de tabellen in uw verbinding nadat u de verbinding hebt gepubliceerd.

U kunt ook extractvernieuwingen inplannen van databronnen en werkmappen die gebruikmaken van virtuele verbindingen. Zie [Vernieuwingen in Tableau Cloud plannen](https://help.tableau.com/current/online/nl-nl/schedule_add.htm) en [Data vernieuwen volgens een schema](https://help.tableau.com/current/server/nl-nl/schedule_add.htm) (Tableau-server).

## Tabellen extraheren

Zie [Tabeldata extraheren](https://help.tableau.com/current/online/nl-nl/dm_vconn_create_conn.htm#vconn_extract_table_data).

## Extractvernieuwingen in Tableau Cloud plannen

1. Ga naar de pagina voor virtuele verbinding. (Klik vanaf de pagina Startpagina of Verkennen op Virtuele verbindingen in het vervolgkeuzemenu en selecteer uw virtuele verbinding.)
2. Boven aan de pagina moet een koptekst staan met de tekst Data is extract. Als er staat Data is live, vernieuwt u de browser.
3. Selecteer het tabblad Geplande taken en klik op +Nieuwe taak.
4. Het dialoogvenster Geplande taak maken wordt geopend. Het dialoogvenster Geplande taak maken ziet er in Tableau Server en Tableau Cloud niet hetzelfde uit. Als u Tableau Server gebruikt, raadpleegt u [Extractvernieuwingen inplannen voor een virtuele verbinding](https://help.tableau.com/current/server/nl-nl/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-server) in de Help van Tableau Server-producten.
5. Selecteer de Frequentie voor vernieuwen met behulp van de vervolgkeuzemenu's voor Herhalingen, Elke en Om. Gebruik de knoppen onder Op om de dagen van de week te selecteren.
6. In gevallen waarin meerdere tabellen extracten gebruiken, selecteert u Afhankelijk of Onafhankelijk.
    - Afhankelijk betekent dat geen van de extracten wordt bijgewerkt als de extractvernieuwingstaken van een of meer tabellen mislukken.
    - Onafhankelijk betekent dat het slagen of falen van de extractietaak van een tabel geen invloed heeft op de vraag of de extracties van andere tabellen worden bijgewerkt.
7. Selecteer Type vernieuwing. U kunt het type extract configureren in de virtuele verbindingseditor. Zie de sectie Incrementele extracten op de pagina [Een virtuele verbinding tot stand brengen](https://help.tableau.com/current/online/nl-nl/dm_vconn_create_conn.htm#incremental-extract) voor meer informatie.
    - Volledig betekent dat volledige extractvernieuwingstaken worden uitgevoerd op alle extracten in de virtuele verbinding, ongeacht of ze zijn geconfigureerd voor volledige extractvernieuwing of incrementele extractvernieuwing.
    - Incrementeel betekent dat incrementele extractvernieuwingstaken worden uitgevoerd op alle incrementele extracten in de virtuele verbinding. Voor alle andere extracten in de virtuele verbinding worden volledige extractvernieuwingstaken uitgevoerd.
8. Selecteer Tabellen toevoegen of bewerken en selecteer de tabellen die u wilt vernieuwen.
9. Selecteer OK.
10. Selecteer Toepassen.
![](/tableau/current/nl-nl/online/nl-nl/Img/dm_vconn_online_extract_sched.png)

Virtuele verbindingen die verbinding maken met privénetwerkdata, gebruiken Tableau Bridge om de data actueel te houden. Zie [De Bridge-clientpool configureren en beheren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) voor meer informatie.

## Tijdlimiet voor extractvernieuwingen

Om te voorkomen dat langlopende vernieuwingstaken al uw systeembronnen in beslag nemen of andere extractvernieuwingen op uw site verhinderen, geldt voor extractvernieuwingen voor een virtuele verbinding een tijdlimiet van twee uur. Zie [Tijdlimiet voor extractvernieuwingen](https://help.tableau.com/current/online/nl-nl/schedule_add.htm#timeout) voor meer informatie over de time-outlimiet voor vernieuwingstaken en suggesties voor het oplossen van deze fouten. Let op: vanaf Tableau Cloud June 2024 en Tableau Server 2024.2 ondersteunen virtuele verbindingen incrementele vernieuwing voor tabelextracten. Vóór deze release werden alleen volledige vernieuwingen ondersteund door virtuele verbindingen.

## Wie kan dit doen?

Als u een virtuele verbinding wilt publiceren of er machtigingen voor wilt instellen,

- hebt u referenties nodig voor de database waarmee de virtuele verbinding verbinding maakt, en
- moet u een server- of sitebeheerder bent, of een Creator.

## Volgende stap

Nadat u extractvernieuwingen voor een virtuele verbinding hebt gepland, kunt u [Een virtuele verbinding gebruiken](https://help.tableau.com/current/online/nl-nl/dm_vconn_use.htm).[Een virtuele verbinding gebruiken](https://help.tableau.com/current/online/nl-nl/dm_vconn_use.htm)