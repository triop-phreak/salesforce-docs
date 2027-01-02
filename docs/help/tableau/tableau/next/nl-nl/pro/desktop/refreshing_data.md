---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a20ba95e215f2942edeb24efa1bfe66712c2f8396c7c9ff6b2d3e3d2569ddf58
title: Databronnen vernieuwen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c033c76ca7fe5475d75700eca832a200ab979d3da21b2e915bea3268d784388
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databronnen vernieuwen

Als u bent verbonden met een databron die is gewijzigd, kunt u Tableau Desktop onmiddellijk bijwerken met de wijzigingen door een databron te selecteren in het menu Data en vervolgens Vernieuwen te selecteren.

Niet elke verbinding gedraagt zich op dezelfde manier. Er zijn drie primaire verbindingstypen: Liveverbinding, Extract en Gepubliceerde databron. Het type verbinding wordt weergegeven door het pictogram naast uw databron in het deelvenster Data.

### Liveverbinding

![Het pictogram Databron.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/Menu_Ds.png)

Via een liveverbinding worden query's naar de database verzonden en wordt de weergave bijgewerkt op basis van de resultaten. De specifieke velden die worden opgevraagd, worden echter gedefinieerd wanneer de verbinding voor het eerst wordt gemaakt. Wanneer u de databron vernieuwt, worden alle nieuwe of gewijzigde velden bijgewerkt. Zie [Verbinding maken met uw data](https://help.tableau.com/v0.0/pro/desktop/nl-nl/basicconnectoverview.htm) voor meer informatie.

### Extract

![Het pictogram Databronextract.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/Menu_Ds_Extract.png)

Wanneer u een extract vernieuwt, wordt de databron geraadpleegd waaruit het extract is gemaakt en wordt het extract opnieuw opgebouwd. Dit proces kan enige tijd duren, afhankelijk van het formaat van het extract.

Zie [Uw data extraheren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.

### Gepubliceerde databron

![Tableau Cloud-sprankeldiagram.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/Online_Tableau_Sparkle.png)

Wanneer u bent verbonden met een gepubliceerde databron, kan de databron een liveverbinding of een extract zijn. Door het tabblad Databron te selecteren, wordt weergegeven of de gepubliceerde databron een liveverbinding of een extract is. Als de databron een extract is, worden alle vernieuwingen van het extract beheerd door Tableau Server en kunnen deze alleen door de server worden vernieuwd.

Zie [Best practices voor gepubliceerde databronnen](https://help.tableau.com/v0.0/pro/desktop/nl-nl/publish_datasources_about.htm) voor meer informatie.

## Wijzigingen in onderliggende data

Als een veld dat in een Tableau-werkblad wordt gebruikt, wordt verwijderd uit de onderliggende data van de databron en de databron vervolgens wordt vernieuwd, wordt er een waarschuwingsbericht weergegeven waarin staat dat het veld wordt verwijderd uit de weergave en dat het werkblad niet correct wordt weergegeven vanwege het ontbrekende veld.

Als de onderliggende data wijzigen, bijvoorbeeld als er nieuwe velden of rijen worden toegevoegd, datawaarden of veldnamen worden gewijzigd of data worden verwijderd, worden deze wijzigingen door Tableau weergegeven de volgende keer dat u verbinding maakt met de databron. Omdat Tableau Desktop de data echter opvraagt en niet importeert, kunt u Tableau direct bijwerken om de wijzigingen in de data door te voeren zonder de verbinding te verbreken. Dit geldt op voorwaarde dat de wijzigingen eerst in de onderliggende data zijn opgeslagen.

**Opmerking over webauthoring (Tableau Cloud en Tableau Server):** Als u rechtstreeks in Tableau Cloud of Tableau Server verbinding maakt met een gepubliceerd **plat bestand** (Excel of tekst), worden die data niet vernieuwd, zelfs niet als ze worden gewijzigd. Als de data zich op een **on-premises server** bevinden en via Tableau Desktop op internet wordt gepubliceerd, worden deze als een extract gerenderd en niet vernieuwd. Als u data die via Tableau Desktop zijn gepubliceerd, actueel wilt houden op internet, kunt u Tableau Bridge gebruiken. Zie [Data actueel houden](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm) en [Bridge gebruiken om data actueel te houden](https://help.tableau.com/v0.0/pro/desktop/nl-nl/qs_refresh_local_data.htm) voor meer informatie over de vereisten.