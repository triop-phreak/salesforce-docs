---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c5c6d4ee66fc828c91e9cdaa4b10263d3f4d97d51ef3ebb00d2b7402b513730
title: Om Data Management
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f344bf7df78c6b7dcdb1adebb16bd4b4c4e62968ae863ab5287b616a44fc18a
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Om Data Management

**Viktigt:** Från och med den 16 september 2024 är Data Management inte längre tillgängligt som ett oberoende tilläggsalternativ. Data Management-funktioner är endast tillgängliga om du har köpt Data Management tidigare eller om du köper vissa licensutgåvor: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (tillgänglig för Tableau Cloud), Tableau Enterprise eller Tableau Server+ (tillgänglig för Tableau Server).

Data Management är en samling funktioner och egenskaper som kunder kan använda för att hantera Tableau-innehåll och dataresurser i Tableau Server- eller Tableau Cloud-miljöer.

Från och med Tableau Server 2019.1 och Tableau Cloud 2019.3 kan Tableau Prep Conductor användas för att schemalägga och övervaka flöden.

Från och med Tableau 2019.3 ingår Tableau Catalog i Data Management, vilket gör en mängd ytterligare funktioner tillgängliga i datahanteringsutrymmet.Med Tableau Catalog kan du upptäcka data, ordna dataresurser, informera om datakvalitet, utföra effektutvärderingar och spåra ursprunget för data som används i Tableau-innehåll.

Från och med Tableau 2021.4 läggs fler styrnings- och säkerhetsfunktioner till i Data Management: virtuella anslutningar och datapolicyer.Med hjälp av den virtuella anslutningsredigeraren kan du skapa:

- Virtuella anslutningar skapar en central åtkomstpunkt till data.
- Datapolicyer för att tillämpa radnivåsäkerhet på anslutningsnivå.

## Funktioner för Data Management

I följande tabell listas funktionerna för Data Management, inklusive Tableau Catalog, Tableau Prep Conductor, virtuella anslutningar och datapolicyer.

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>Funktion</strong></th><th colspan="2">Beskrivning</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/dm_perms_assets.htm#perms" class="xref">Behörigheter för metadata</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> gör det möjligt att styra vem som kan se och hantera externa resurser och vilka metadata som visas genom ursprung genom att ställa in behörigheter.</td></tr><tr><td>Utökad upplevelse av anslutningen - datafynd</td><td colspan="2">Oavsett om du skriver på webben eller i <a href="https://help.tableau.com/current/pro/desktop/sv-se/examples_tableauserver.htm" target="_blank">Tableau Desktop</a>, kan du nu söka efter och ansluta till de specifika databaser och tabeller som används av publicerade datakällor och arbetsböcker på din <a href="https://help.tableau.com/current/server/sv-se/creator_connect.htm" target="_blank">Tableau Server</a> eller <a href="https://help.tableau.com/current/online/sv-se/creator_connect.htm" target="_blank">Tableau Cloud</a>-webbplats.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/search.htm">Utökad sökning</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> expanderar sökningen för att inkludera resultat baserade på kolumner, databaser och tabeller.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/tags.htm" target="_blank">Tagga externa tillgångar</a></td><td colspan="2">Du kan kategorisera objekt på Tableau Server och Tableau Cloud med taggar vilket hjälper användare att filtrera externa resurser (databaser, filer, tabeller och kolumner).</td></tr><tr><td><a href="https://help.tableau.com/current/server/sv-se/datasource_certified.htm" target="_blank">Certifiera databaser och tabeller</a></td><td colspan="2">Hjälp användare att hitta tillförlitliga data som uppfyller de standarder du anger genom att certifiera databaser och tabeller.</td></tr><tr><td><a href="https://help.tableau.com/current/server/sv-se/dm_dqw.htm">Ställ in datakvalitetsvarningar</a></td><td colspan="2">Du kan ställa in varningar för att varna användare om datakvalitetsproblem, till exempel inaktuell eller föråldrad data.</td></tr><tr><td><a href="https://help.tableau.com/current/server/sv-se/dm_lineage.htm" target="_blank">Analys av ursprung och effekt</a></td><td colspan="2">Ursprungsverktyget spårar datakällan.Du kan använda den för att analysera effekten av ändringar i dina data, identifiera vilka användare som kan påverkas och <a href="https://help.tableau.com/current/server/sv-se/dm_lineage.htm#email" target="_blank">e-posta ägare</a> av en arbetsbok, datakälla eller flöde, eller kontakter för en databas eller tabell, om datarelaterade uppdateringar.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">Datainformation</a></td><td colspan="2">Gör det möjligt för användare att bättre förstå en publicerad visualisering genom att se information om de data som används.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm#add-or-edit-descriptions">Lägg till beskrivningar till tillgångar</a></td><td colspan="2">Hjälp användare att hitta de data de letar efter genom att lägga till beskrivningar till databaser, tabeller och kolumner.</td></tr><tr><td rowspan="3">Resurser för utvecklare</td><td><a href="https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_metadata.htm" target="_blank">Metadatametoder i Tableau REST API</a></td><td>Programmatiskt lägga till, uppdatera och ta bort externa tillgångar, och lägga till ytterligare metadata till Tableau innehåll och externa tillgångar som beskrivningar.</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/sv-se/index.html" target="_blank">Tableaus metadata-API</a></td><td><p>Programmatiskt fråga metadata från det publicerade innehållet till Tableau Server eller Tableau Cloud.Programmatiskt uppdatera vissa metadata med hjälp av <a href="https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_metadata.htm" target="_blank">metadatametoderna</a> i Tableau Server REST API.</p><p>(Obs! <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> kräver <span class="mc-variable Variables.DM_sku variable">Data Management</span> för att komma åt metadata-API:et, men det gör inte <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>.Detta krav infördes i Tableau Cloud i oktober&nbsp;2026.Om du använde metadata-API:et utan <span class="mc-variable Variables.DM_sku variable">Data Management</span> vid den tidpunkten kan du fortsätta göra det fram till juni&nbsp;2027.)</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/sv-se/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>Utforska och testa frågor mot Metadata API-schemat med hjälp av ett interaktivt webbläsarverktyg som kallas GraphiQL.</p><p>(Obs! <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> kräver <span class="mc-variable Variables.DM_sku variable">Data Management</span> för att komma åt GraphiQL, men det gör inte <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>.Detta krav infördes i Tableau Cloud i oktober&nbsp;2026.Om du använde metadata-API:et utan <span class="mc-variable Variables.DM_sku variable">Data Management</span> vid den tidpunkten kan du fortsätta göra det fram till juni&nbsp;2027.)</p></td></tr></tbody></table>

### Tableau Prep Conductor

| Funktion | Beskrivning |
| --- | --- |
| Schemalägg flödesuppgifter i hjälpen för [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_conductor_online_schedule_flow_task.htm) eller [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_conductor_schedule_flow_task.htm). | Du kan skapa schemalagda flödesuppgifter för att köra ett flöde vid en viss tidpunkt eller på återkommande basis. |
| [Övervaka flödets status och prestanda](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_monitor_flow.htm) | Ställ in e-postmeddelanden på webbplats- eller servernivå när flöden misslyckas, visa och återuppta inaktiverade flödesuppgifter och visa fel och varningar. |
| [Administratörsvyer för flöden](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_admin_views.htm) | Använd Administratörsvyer för att övervaka aktiviteter relaterade till flöden, prestandahistorik och det diskutrymme som används på server- eller platsnivå. |
| Tableau REST API - [flödesmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_flow.htm) | Programmatiskt schemalagda flöden. |

### Virtuella anslutningar och datapolicyer

| Funktion | Beskrivning |
| --- | --- |
| [Skapa en virtuell anslutning](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_conn.htm) | En Tableau-innehållstyp som gör att du kan skapa en delbar och återanvändbar anslutning till utvalda data. |
| [Skapa en datapolicy för säkerhet på radnivå](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_rlspolicy.htm) | Använd den virtuella redigeraren för anslutning för att skapa datapolicyer med policyvillkor som tillämpar radnivåsäkerhet för data på anslutningsnivå. |
| [Testa säkerhet på radnivå med Förhandsgranska som användare](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_test_preview.htm) | Testa datapolicyn med Förhandsgranska som användare för att säkerställa att användarna endast kan se sina data. |
| [Schemalägg extraktuppdateringar för en virtuell anslutning](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_extract.htm) | Skapa ett uppdateringsschema för extrakt för tabellerna i din anslutning och se till att all data är uppdaterad för allt innehåll som använder den virtuella anslutningen. |

## Andra artiklar i det här avsnittet