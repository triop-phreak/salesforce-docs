---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e97fe563e7ecde2cdc818279758b40a821cfa5de5c58a72dd3cde943b1179853
title: Om Advanced Management
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f71d6b916b8afc2414c5452d2d0c8f322a7fc055606d75f4a6b5ec0bc673823c
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Om Tableau Advanced Management på Tableau Server

**Viktigt:** Från och med den 16 september 2024 är Advanced Management inte längre tillgängligt som ett oberoende tilläggsalternativ. Advanced Management-funktionerna är endast tillgängliga om du har köpt Advanced Management tidigare eller om du köper vissa licensutgåvor: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (tillgänglig för Tableau Cloud), Tableau Enterprise eller Tableau Server+ (tillgänglig för Tableau Server).

Tableau Advanced Management är en samling funktioner för Tableau Server, som bidrar med förbättrad säkerhet, hanterbarhet och skalbarhet. Funktionerna för avancerad hantering är tillgängliga om du har Tableau Enterprise.

**Obs!** Tableau Advanced Management innehåller flera Tableau Server-funktioner och två separat installerade verktyg: Tableau Content Migration Tool och Tableau Resource Monitoring Tool. Mer information finns i [funktionstabellen](#feature_table) senare i detta ämne.

## Licensieringskrav för Advanced Management

Advanced Management licensieras per driftsättning på Tableau Server, vilket kan vara användarbaserat eller kärnbaserat. En driftsättning inkluderar en licensierad Tableau Server\-installation för produktionsmiljön och två licensierade Tableau Server\-installationer för användning utanför produktionsmiljön, som stöder produktionsinstallationen. Mer information om driftsättning finns i [dokumentationen om slutanvändaravtal (EULA)](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172).

- Advanced Management kan bara aktiveras för en licensierad driftsättning av Tableau Server. Det innebär att din Tableau Server först måste aktiveras med en giltig nyckel som antingen är användarbaserad eller kärnbaserad, innan du använder produktnyckeln för Advanced Management. Om du vill ha mer information om hur du skaffar funktionerna i Advanced Management och får produktnyckeln kontaktar du den kontoansvarige.
- När produktnyckeln är aktiverad kan du använda alla funktioner som ingår i Advanced Management.
- När produktnyckeln för Advanced Management tas bort eller inaktiveras kommer du inte längre att kunna använda de funktioner som kräver en giltig licens för Advanced Management. Eventuella associerade data kommer inte att raderas. Varje funktion kan ha små skillnader i vad som händer när licensen löper ut. Använd länkarna i tabellen nedan för mer information om de enskilda funktionerna.

Följande tabell listar de funktioner som ingår och kräver en giltig Advanced Management\-licens:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Funktion</th><th>Beskrivning</th><th>Krav för att använda funktionen</th><th>Version</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/rmt-intro.htm" class="xref">Om Tableau Resource Monitoring Tool</a></td><td>Ger en omfattande överblick av hälsan hos <span class="mc-variable Variables.ProductName variable">Tableau Server</span>. Med <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> kan du identifiera problem som orsakar långsamma laddningstider, extraktfel och andra kritiska problem och kan hjälpa dig att proaktivt ta itu med de problem som påverkar användarupplevelsen.</td><td>Den installation av <span class="mc-variable Variables.ProductName variable">Tableau Server</span> som du övervakar måste ha en licens för <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Tillgänglig i 2019.3 och senare.</p><p>Linux-stöd introducerades i version 2020.4.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/cmt-intro.htm" class="xref">Om Tableau Content Migration Tool</a></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> ger ett enkelt sätt att kopiera eller migrera innehåll mellan Tableau Server-projekt, webbplatser och driftsättningar. Du kan göra detta mellan projekt på separata Tableau Server-installationer (till exempel mellan en utvecklingsinstans av Tableau Server och en produktionsinstans av Tableau Server), eller mellan projekt på en enda Tableau Server-installation.</td><td><ul><li>Både källkoden Tableau Server (Server som du flyttar innehållet från) och målet Tableau Server (Server som du flyttar innehållet till) måste ha en giltig <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens.</li><li>Content Migration Tool måste vara installerat på en version av Microsoft Windows som stöder.NET 4.6.1 (Windows 7 eller senare, Windows Server 2008R2 eller senare).</li></ul></td><td>Tillgänglig i version 2019.3 och senare.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/activity_log_overview.htm" class="xref">Aktivitetslogg</a></td><td>Aktivitetsloggen skriver logghändelser i loggfilen för vizportal på den lokala hårddisken för vidare analys och granskning.</td><td><p>Tableau Servern måste ha en giltig <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens.</p></td><td>Tillgängligt i version 2022.3 och senare.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/server_external_repo.htm" class="xref">Extern Tableau Server-lagringsplats</a></td><td>Låter dig distribuera Tableau Server-lagringsplatsen externt till Tableau Server. Tableau Server-lagringsplatsen är en PostgreSQL-databas som lagar data om alla användarinteraktioner, extraktuppdateringar och annat.</td><td>Den Tableau Server som använder en extern lagringsplats måste ha en <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens.</td><td><p>Tillgänglig i version 2019.3 och senare.</p><p>– AWS stöds på Tableau Server-version 2019.3 och senare.</p><p>– Azure stöds på Tableau Server-version 2020.4 och senare.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/server_node_roles.htm" class="xref">Hantera arbetsbelastning via nodroller</a></td><td>Med nodroller kan du konfigurera var i din Tableau Server-installation som vissa typer av arbetsbelastningar ska bearbetas. Funktionerna för nodroller låter dig dedikera och skala resurser till specifika arbetsbelastningar (t.ex. extraktuppdateringar, prenumerationer).</td><td>Tableau Servern måste ha en giltig <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens.</td><td>Tillgänglig i version 2019.3 och senare.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/security_kms.htm" class="xref">Nyckelhanteringssystem på Tableau Server</a></td><td>Ger dig ytterligare funktionalitet för att konfigurera Tableau Server att använda AWS som KMS för extraktkryptering.</td><td>Tableau Server måste ha en giltig <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens.</td><td><p>Tillgänglig i version 2019.3 och senare.</p><p>– AWS stöds på Tableau Server-version 2019.3 och senare.</p><p>– Azure stöds på Tableau Server-version 2021.1 och senare.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage.htm" class="xref">Extern fillagring på Tableau Server</a></td><td>Gör att du kan använda nätverksansluten lagring(NAS) som din fillagring. Detta tar bort behovet av att köra fillagring lokalt på din Tableau Server</td><td>Tableau Server måste ha en giltig <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens.</td><td>Tillgänglig i version 2020.1 och senare.</td></tr><tr><td>Resursgränser för bakgrundsprocessorn i Tableau</td><td>Resursgränshanteraren i Tableau Server spårar bakgrundsprocessorns resursförbrukning i förhållande till de inställda resursgränserna för att säkerställa att resursgränserna används korrekt.</td><td>Tableau Server måste ha en giltig <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens.</td><td>Tillgänglig i version 2022.1 och senare.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/server_tsig_overview.htm" class="xref">Oberoende gateway för Tableau Server</a></td><td>Med den oberoende gatewayen för Tableau Server kan du installera en Tableau Server-hanterad omvänd proxy på en separat dator. Installera den oberoende gatewayen i DMZ för att skydda Tableau Server-installationen och alla data. Den oberoende gatewayen kan användas i en mängd olika konfigurationer och kan skalas för att möta kraven för klientanslutningen.</td><td>Tableau Server måste ha en giltig <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens.</td><td>Tillgänglig i version 2022.1 och senare.</td></tr></tbody></table>

## Aktivera produktnyckeln för Advanced Management

Advanced Management\-licensen tillämpas på en Tableau Server-installation och kan användas för både användarbaserade och kärnbaserade installationer.

Här är en kort översikt över hur du aktiverar Advanced Management i Tableau Server-installationen.

Använd webbgränssnittet för TSM

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850
2. Klicka på **Licensiering** på fliken **Konfiguration**. Klicka på **Aktivera licens**.
3. Ange eller klistra in produktnyckeln för Advanced Management och klicka på **Aktivera**.
4. På sidan **Registrera** fyller du i dina uppgifter och klickar på **Registrera**.
5. Följ anvisningarna och starta om Tableau Server när registreringen är klar.
    
    **Obs!** Om det här är en ny installation av Tableau Server och du använder en Advanced Management\-nyckel innan du använder produktnyckeln för Tableau Server, kommer du att se ett fel. Du kan dock fortsätta installationen och tillämpa produktnyckeln för Tableau Server genom att använda samma steg som beskrivs ovan.

Använd TSM CLI

1. Öppna en kommandotolk som administratör på en nod i Tableau Server-klustret.
2. Kör följande kommando med din Advanced Management\-produktnyckel för att aktivera licensen:
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **Obs!** Om det här är en ny installation av Tableau Server ska du köra kommandot två gånger, först med produktnyckeln för Tableau Server och sedan med en produktnyckel för Advanced Management.
3. Tillämpa ändringarna och starta om servern:
    
    `tsm pending-changes apply`

### Vem kan göra detta?

Endast serveradministratörer kan aktivera Advanced Management\-produktnycklar.

## Andra artiklar i det här avsnittet