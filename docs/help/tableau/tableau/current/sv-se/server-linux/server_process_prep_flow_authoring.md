---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 163ec1e46a8bbbad48699544e51ae7057f922ee341d09404807b975acdb73521
title: Tableau Prep Flow Authoring
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_prep_flow_authoring.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_prep_flow_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fc5a9eb43dca8173432da577fd145930a9142408417e7761466e611d5fecb48
description: Understand the Tableau Prep Flow Authoring process for web flow creation.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Prep Flow Authoring

Processen Tableau Prep Flow Authoring ger användaren funktionen interaktivt Prep-flöde i webbläsaren samt gör det möjligt att skapa och interagera med flöden på Tableau Server för att rensa och förbereda data. Mer information finns i [Skapa och interagera med flöden på webben](https://help.tableau.com/current/server-linux/sv-se/web_author_flows.htm). Det lades till i version 2020.4.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Flow Authoring </p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen Tableau Prep Flow Authoring visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen Tableau Prep Flow Authoring finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>floweditor</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Tableau Prep Flow Authoring är aktiverat som standard. Det använder dessa komponenter:

- **Tableau Prep Minerva Service**: Används av Tableau Prep Flow Authoring för sökning av datakällor. Som standard aktiveras den automatiskt på en nod där Tableau Prep Flow Authoring är aktiverat.
- **Datamotor**: Datamotorn skapar datautdrag och bearbetar frågor. Som standard aktiveras den automatiskt på en nod där Tableau Prep Flow Authoring är aktiverat.
- **Gateway**: Gateway-processen hanterar alla förfrågningar till Tableau Server från webbläsare, Tableau Desktop och andra klienter. Som standard aktiveras den automatiskt på en nod där Tableau Prep Flow Authoring är aktiverat.

## Rekommendationer för prestanda och skala

Tableau Prep Flow Authoring kan vara CPU och RAM-intensiv. Det rekommenderas att övervaka servern och justera driftsättningen vid behov genom att isolera flödesredigeringen till en separat nod eller lägga till serverresurser.

### Isolera flödesredigering till en separat nod

Att köra Tableau Prep Flow Authoring på en separat nod isolerar arbetsflöden för flödesredigering från andra Tableau-arbetsbelastningar. Om du har en server med många extraktuppdateringar och många redigeringar och visningar av visualiseringar, och du inte vill störa denna arbetsbelastning, rekommenderar vi att isolera Prep-flödesredigering på en separat servernod. Detta innebär att all flödesredigering riktas till en dedikerad nod. Mer information finns i [Konfigurera noder](https://help.tableau.com/current/server-linux/sv-se/config_nodes.htm).

**Obs!** Vid Prep-webbredigering används delade tjänster som programservern (VizPortal), PostgreSQL-lagringsplatsen, cacheservern och Hyper. Om dessa tjänster redan har nått sin maximala kapacitet kan de kräva ytterligare resurser på grund av den extra arbetsbelastningen från Prep-webbredigeringen. För att Prep-webbredigering ska fungera måste cacheservern köras på den lägsta nod som den är konfigurerad på. Om cacheservern till exempel är konfigurerad på nod 2, 3 och 4, men ligger nere på nod 2, kommer Prep-webbredigering inte att fungera. Mer information finns i [When Cache Server is not running in the lowest numbered node, Flow Authoring is not available](https://help.salesforce.com/s/articleView?id=003962421&type=1) i kunskapsbasen (på engelska).

Om du kör Tableau Server på ett kluster med flera noder kan en eller flera noder dedikeras för att köra bakgrundsprocessorn. Genom att använda processen för bakgrundsprocessorn går det att isolera bakgrundsarbetsbelastningar som Tableau Prep Conductor från alla interaktiva arbetsbelastningar som Prep-flödesredigering och VizQL Server. Mer information finns i [Tableau Server Backgrounder-processen](https://help.tableau.com/current/server-linux/sv-se/server_process_backgrounder.htm) och[Hantera arbetsbelastning via nodroller](https://help.tableau.com/current/server-linux/sv-se/server_node_roles.htm).

För kärn- och användarbaserade driftsättningar rekommenderas det starkt att minst en nod dedikeras till flöden för bästa prestanda. Även om det är möjligt att köra flöden på vilken licensierad serverkärna som helst bör inköp av ytterligare resurskärnor endast köra Tableau Prep Conductor och inte extraktuppdateringar eller VizQL-processer.

### Lägga till resurser

När du behöver mer resurser kan du lägga till fler noder i servermiljön. När du planerar noder kan flera faktorer påverka beslutet om hur mycket ytterligare maskinvara du behöver allokera.

 De viktigaste aspekterna att tänka på när du planerar noder är:

- Antalet samtidiga användare eller samtidiga sessioner som förväntas under högtrafik. Antalet samtidiga sessioner per användare kan konfigureras med TSM-alternativet `maestro.sessionmanagement.maxConcurrentSessionPerUser`. Mer information finns i [Alternativ för tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm).
- Antalet datainmatningsnoder flödena har i genomsnitt och mängden data de har. Gränsen för maximal radsampling kan konfigureras med TSM-alternativet `maestro.app_settings.sampling_max_row_limit`. Mer information finns i [Alternativ för tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm).
- Komplexiteten i de flöden som skapas och antalet noder. Nodtyper som anslutningar, föreningar, aggregeringar och pivoter kräver i allmänhet mer resurser.

### Licensiera ytterligare erbjudanden (offerings)

Ytterligare licenstillägg för Data Management och Advanced Management krävs för att konfigurera noder.

<table style="width: 100%;"><colgroup><col style="width: 206px;"><col></colgroup><thead><tr><th>OFFERING</th><th>Gör att du kan:</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.DM_sku variable">Data Management</span></td><td><p>Konfigurera en nod så den endast kör flöden, eller konfigurera en nod så den kör alla jobb utom flöden. Tableau Prep Conductor måste köras på noden.</p><p><span class="mc-variable Variables.DM_sku variable">Data Management</span>-licensen inkluderarTableau Prep Conductor, som gör det möjligt att schemalägga och spåra flöden. Licensen är för en enskild Tableau Server-driftsättning, som kan vara rollbaserad eller kärnbaserad.</p><p>Som Creator krävs inte <span class="mc-variable Variables.DM_sku variable">Data Management</span> för att skapa och redigera flöden direkt på din server.</p></td></tr><tr><td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Konfigurera var de olika typerna av arbetsbelastningar bearbetas genom nodregler. Du kan till exempel köra flöden på en nod och prenumerationer och aviseringar på en annan nod.</td></tr></tbody></table>

## Topologi och konfiguration

För att ge Tableau Prep Flow Authoring hög tillgänglighet ska du konfigurera två instanser av Tableau Prep Flow Authoring på noder när du aktiverar det.

Här är ett exempel på en tvånodskonfiguration:

![Exempel på tvånodskonfiguration](/tableau/current/sv-se/server-linux/sv-se/Img/prep_flow_authoring_config2.png)

Här är ett exempel på statussidan för en tvånodskonfiguration:

![Exempel på status för en tvånodskonfiguration](/tableau/current/sv-se/server-linux/sv-se/Img/prep_flow_authoring_status2.png)

Här är ett exempel på en fyrnodskonfiguration:

![Exempel på tvånodskonfiguration](/tableau/current/sv-se/server-linux/sv-se/Img/prep_flow_authoring_config4.png)

Här är ett exempel på en statussida för en fyrnodskonfiguration:

![Exempel på status för en tvånodskonfiguration](/tableau/current/sv-se/server-linux/sv-se/Img/prep_flow_authoring_status4.png)