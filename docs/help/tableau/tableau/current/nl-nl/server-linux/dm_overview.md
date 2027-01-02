---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26eb058d173fd265a927af2f5ae94be0cacd3b5f79c8e05d5b211eb2174c84c3
title: Over Databeheer
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 926fdffabd629ccb7bc20d5f85258b2f0b4685e1b5aa9074c581bbe80aba8af4
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over Databeheer

**Belangrijk:** vanaf 16 september 2024 is Databeheer niet langer beschikbaar als onafhankelijke add-on. Data Management-functies zijn alleen beschikbaar als u Advanced Management eerder hebt aangeschaft of als u bepaalde licentie-edities aanschaft: Tableau Enterprise, Tableau Cloud+ of Tableau+ Bundle (beschikbaar voor Tableau Cloud), of Tableau Enterprise of Tableau Server+ (beschikbaar voor Tableau Server).

Databeheer is een verzameling functies en mogelijkheden waarmee klanten Tableau-inhoud en data-assets in hun Tableau Server- of Tableau Cloud-omgeving kunnen beheren.

Vanaf Tableau Server 2019.1 en Tableau Cloud 2019.3 is Tableau Prep Conductor beschikbaar voor het plannen en monitoren van flows.

Vanaf Tableau 2019.3 is Tableau Catalog inbegrepen Databeheer. Hierdoor hebt u een verscheidenheid aan extra functies op het gebied van databeheer tot uw beschikking.U kunt Tableau Catalog gebruiken om data te verkennen, data-assets te beheren, datakwaliteit te communiceren, impactanalyses uit te voeren en de herkomst van data te traceren die in Tableau-inhoud wordt gebruikt.

Vanaf Tableau 2021.4 zijn er meer beheer- en beveiligingsfuncties toegevoegd aan Databeheer: virtuele verbindingen en databeleid.Met de virtuele verbindingseditor kunt u het volgende maken:

- Virtuele verbindingen voor een centraal toegangspunt tot data dat kan worden gedeeld.
- Databeleid om beveiliging op rijniveau toe te passen op het verbindingsniveau.

## Databeheer Functies

In de volgende tabel staan de functies voor Databeheer, waaronder Tableau Catalog, Tableau Prep Conductor, virtuele verbindingen en databeleid.

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>Functie</strong></th><th colspan="2">Beschrijving</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/dm_perms_assets.htm#perms" class="xref">Machtigingen voor metadata</a></td><td colspan="2">Met <span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> kunt u bepalen wie externe assets kan zien en beheren en welke metadata via de herkomst worden weergegeven door machtigingen in te stellen.</td></tr><tr><td>Uitgebreide ervaring bij verbindingen: datadetectie</td><td colspan="2">Of u nu op internet schrijft of in <a href="https://help.tableau.com/current/pro/desktop/nl-nl/examples_tableauserver.htm" target="_blank">Tableau Desktop</a>: u kunt nu zoeken naar en verbinding maken met de specifieke databases en tabellen die worden gebruikt door gepubliceerde databronnen en werkmappen op uw site met <a href="https://help.tableau.com/current/server/nl-nl/creator_connect.htm" target="_blank">Tableau Server</a> of <a href="https://help.tableau.com/current/online/nl-nl/creator_connect.htm" target="_blank">Tableau Cloud</a>.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/nl-nl/search.htm">Uitgebreid zoeken</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> breidt de zoekopdracht uit met resultaten op basis van kolommen, databases en tabellen.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/nl-nl/tags.htm" target="_blank">Tags toepassen op externe assets</a></td><td colspan="2">U kunt items in Tableau Server en Tableau Cloud indelen met tags, zodat gebruikers externe assets (databases, bestanden, tabellen en kolommen) kunnen filteren.</td></tr><tr><td><a href="https://help.tableau.com/current/server/nl-nl/datasource_certified.htm" target="_blank">Databases en tabellen certificeren</a></td><td colspan="2">Help gebruikers betrouwbare data te vinden die voldoen aan de door u gestelde normen door databases en tabellen te certificeren.</td></tr><tr><td><a href="https://help.tableau.com/current/server/nl-nl/dm_dqw.htm">Datakwaliteitswaarschuwingen instellen</a></td><td colspan="2">U kunt waarschuwingen instellen om gebruikers te waarschuwen voor problemen met de datakwaliteit, zoals inactieve of verouderde data.</td></tr><tr><td><a href="https://help.tableau.com/current/server/nl-nl/dm_lineage.htm" target="_blank">Herkomst- en impactanalyse</a></td><td colspan="2">Het hulpmiddel Herkomst traceert de bron van uw data.U kunt het gebruiken om de impact van wijzigingen in uw data te analyseren, te identificeren welke gebruikers mogelijk worden getroffen en om <a href="https://help.tableau.com/current/server/nl-nl/dm_lineage.htm#email" target="_blank">een e-mail te sturen naar eigenaren</a> van een werkmap, databron of flow, of contactpersonen voor een database of tabel over aan data gerelateerde updates.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/nl-nl/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">Datadetails</a></td><td colspan="2">Hiermee kunnen gebruikers een gepubliceerde visualisatie beter begrijpen door informatie over de gebruikte data te bekijken.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/nl-nl/qs_content_page.htm#add-or-edit-descriptions">Beschrijvingen toevoegen aan assets</a></td><td colspan="2">Help gebruikers de data te vinden waarnaar ze op zoek zijn door beschrijvingen toe te voegen aan databases, tabellen en kolommen.</td></tr><tr><td rowspan="3">Resources voor ontwikkelaars</td><td><a href="https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_metadata.htm" target="_blank">Metadatamethoden in de Tableau REST API</a></td><td>Programmatisch externe assets toevoegen, bijwerken en verwijderen en extra metadata toevoegen aan Tableau-inhoud en externe assets zoals beschrijvingen.</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/nl-nl/index.html" target="_blank">Tableau Metadata-API</a></td><td><p>Programmatisch query's uitvoeren voor metadata van de inhoud die is gepubliceerd naar Tableau Server of Tableau Cloud.Bepaalde metadata programmatisch bijwerken met de <a href="https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_metadata.htm" target="_blank">Metadatamethoden</a> in de Tableau Server REST API.</p><p>(Opmerking: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> heeft <span class="mc-variable Variables.DM_sku variable">Databeheer</span> nodig voor toegang tot de metadata-API, maar <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> niet.Deze vereiste geldt sinds de Tableau Cloud-versie van oktober 2026.Als u op dat moment de metadata-API zonder <span class="mc-variable Variables.DM_sku variable">Databeheer</span> gebruikte, kunt u dit blijven doen tot juni 2027.)</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/nl-nl/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>Verken en test query's aan de hand van het Metadata-API-schema met GraphiQL, een interactief hulpmiddel binnen browsers.</p><p>(Opmerking: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> heeft <span class="mc-variable Variables.DM_sku variable">Databeheer</span> nodig voor toegang tot GraphiQL, maar <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> niet.Deze vereiste geldt sinds de Tableau Cloud-versie van oktober 2026.Als u op dat moment de metadata-API zonder <span class="mc-variable Variables.DM_sku variable">Databeheer</span> gebruikte, kunt u dit blijven doen tot juni 2027.)</p></td></tr></tbody></table>

### Tableau Prep Conductor

| Functie | Beschrijving |
| --- | --- |
| Flowtaken plannen in de hulp bij [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_conductor_online_schedule_flow_task.htm) of [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_conductor_schedule_flow_task.htm). | U kunt geplande flowtaken maken om een flow op een specifiek tijdstip of op terugkerende basis uit te voeren. |
| [Flowstatus en -prestaties monitoren](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_monitor_flow.htm) | Stel e-mailmeldingen in op site- of serverniveau wanneer flows mislukken, bekijk en hervat opgeschorte flowtaken en bekijk fouten en waarschuwingen. |
| [Beheerweergaven voor flows](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_admin_views.htm) | Met beheerweergaven kunt u de activiteiten bij flows, prestatiegeschiedenis en de gebruikte schijfruimte op server- of siteniveau bewaken. |
| Tableau REST-API: [Flowmethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_flow.htm) | Flows programmatisch plannen. |

### Virtuele verbindingen en databeleid

| Functie | Beschrijving |
| --- | --- |
| [Een virtuele verbinding tot stand brengen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_create_conn.htm) | Een Tableau-inhoudstype waarmee u een deelbare, herbruikbare verbinding met beheerde data kunt maken. |
| [Een databeleid maken voor beveiliging op rijniveau](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_create_rlspolicy.htm) | Gebruik de virtuele verbindingseditor om databeleid te maken met beleidsvoorwaarden die beveiliging op rijniveau toepassen op de data op verbindingsniveau. |
| [Beveiliging op rijniveau testen met Voorbeeld weergeven als gebruiker](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_test_preview.htm) | Test het databeleid met Voorbeeld weergeven als gebruiker om te zorgen dat gebruikers alleen hun data kunnen zien. |
| [Extractvernieuwingen inplannen voor een virtuele verbinding](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_extract.htm) | Maak een schema voor het vernieuwen van extracten voor de tabellen in uw verbinding. Zo weet u zeker dat de data actueel zijn voor alle inhoud die deze virtuele verbinding gebruikt. |

## Andere artikelen in deze sectie