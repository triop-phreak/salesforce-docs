---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd0a927432c88a8c431ef28bf236dbf3aac8f305f5fd003596528c13d4bb7ab5
title: Planera migreringen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8797920fa077e5da2e37af444c9be53bf0f39b179b2ae11b400319bb1c608615
description: Du är i Guide till manuell migrering för Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Planera migreringen

Du är i [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm). I den här guiden beskrivs hur du migrerar Tableau Server-distributioner med färre än 100 användare manuellt till Tableau Cloud.

I det här ämnet vägleds du genom två viktiga planeringsuppgifter som bör slutföras innan migreringen: dataanslutningsstrategin och upprättandet av autentiseringsmekanismen. Du hittar en sammanfattad lista över funktionsskillnaderna i avsnittet _Tekniska avvägningar vid migrering från Tableau Server till Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/sv-se/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/migrate_server_to_cloud_overview.htm)) i hjälpen för Tableau Server. Utför en [utvärdering av teknisk beredskap inför en migrering till Tableau Cloud](https://exchange.tableau.com/products/921) för att förstå om det finns några användningsfall som kan behöva anpassas innan migreringen till Tableau Cloud.

## Läs mer om Tableau Cloud

Om du är en nybörjare med Tableau Cloud rekommenderar vi att du lär dig mer om plattformen genom att anmäla dig till en [självständig kurs](https://www.tableau.com/sv-se/learn/training/elearning) online. Dessa kurser kan användas som en introduktion till Tableau Cloud och erbjuder sammanhang när du planerar migreringen.

Om du redan är bekant med administrationen av Tableau Server kommer du att märka att uppgifterna är i stort sett likadana i Tableau Cloud. Flytten till Tableau Cloud innebär dock att uppgifter relaterade till driftsättning och hantering av programvaran hanteras av Tableau som en hanterad tjänst. Låt oss ta hand om uppgraderingarna. Gå till blogginlägget [Should I Move My Analytics to Tableau Cloud?](https://www.tableau.com/sv-se/blog/should-i-move-my-analytics-cloud) om du vill veta mer. Tableau Cloud låter dig fokusera mer av energin på att säkerställa smidiga dataanslutningar, utrusta användare med bästa praxis och utveckla en community för analys. Besök [Tableau Cloud-sidan för platsadministratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin) där du hittar mer information om vad det innebär att hantera en Tableau Cloud-plats samt mängder med resurser om att komma igång som administratör.

## Planera datastrategin för Tableau Cloud

Tableau Cloud kan ansluta till dussintals olika datakällor, men det är viktigt att du utvecklar en dataanslutningsplan innan en migrering påbörjas. I det här avsnittet går vi igenom det bästa sättet att göra det och beskriver även de två sätt som Tableau Cloud ansluter till data.

Målet är att garantera att du kan stödja dina nuvarande datakrav efter migreringen till Tableau Cloud.

### Ordning och reda: har ni någon nytta av innehållet?

Innan du börjar utvärdera olika datatyper och hur migreringen av alla datakällor, arbetsböcker och projekt till Tableau Cloud ska gå till bör du ta tillfället i akt och bringa lite ordning i materialet. De flesta organisationer som har kört Tableau Server i mer än ett eller två år samlar på sig en viss mängd inaktuellt innehåll, som arbetsböcker, datakällor, projekt och flöden. Vi rekommenderar att följande steg utförs innan migreringen:

- Du kan använda adminvyn _Inaktuellt innehåll_ ([Windows](https://help.tableau.com/current/server/sv-se/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/adminview-stale-content.htm)) i Tableau Server för att identifiera innehåll som inte längre används. Vanligtvis är det inte meningsfullt att flytta gammalt och arkiverat innehåll till Tableau Cloud. Gör dig av med det!
- De flesta organisationer som har kört Tableau Server ett tag upplever att innehållshierarkin och behörighetsstrukturen ”utvecklas” organiskt och blir enkelt lite rörig. När migreringen planeras är det viktigt att utveckla en strategi som optimerar projekt-, grupp- och behörighetsstrukturer på din nya Tableau Cloud-plats.
- Tableau Data Management-kunder kan använd verktygen för att hantera datarensning, kombinerande och bearbetning för den pågående flytten.

### Optimera instrumentpanelsprestanda

När det kommer till prestanda är en bra tumregel att om dina instrumentpaneler är långsamma i Tableau Server, kommer de sannolikt även att vara långsamma i Tableau Cloud. Innan du migrerar bör du därför åtgärda eventuella prestandaproblem i instrumentpanelen med hjälp av stegen i [Optimera arbetsboksprestanda](https://help.tableau.com/current/pro/desktop/sv-se/performance_tips.htm). Genom att göra justeringar innan migreringen säkerställer du att du får samma förbättrade prestanda i Tableau Cloud.

### Gör en lista och skapa en strategi för dina datakällor

När befintligt innehåll har rensats ordentligt är det dags att inventera datakällorna. Målet med den här övningen är att komma fram till hur användare ska stödjas i organisationen med de datakällor som de för närvarande använder.

För varje datakälla:

- Dubbelkolla det med Tableau Cloud-anslutningstabellen i följande avsnitt. Om det stöds är allt redo. Om det inte finns i tabellen ...
- Dubbelkolla det med [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm) för att avgöra om datatypen stöds av Tableau Bridge.
- Om datakällan är en statisk fil har Tableau Cloud stöd för uppladdning av Excel eller textbaserade datakällor (.xlsx, .csv, .tsv) direkt från en webbläsare eller Tableau Desktop. Den maximala filstorleken du kan ladda upp är 1 GB. Mer troligt är att användare ansluter till dessa filtyper i en delad och gemensam katalog. Om så är fallet kan dessa filer laddas upp till en offentlig molnlagring såsom Google Drive, Dropbox eller OneDrive. Alternativt kan du använda Bridge. Du (eller dina användare) kan sedan konfigurera Tableau Cloud för att ansluta till dessa lagringsutrymmen för en livedataanslutning.
- Utför en [utvärdering av teknisk beredskap inför en migrering till Tableau Cloud](https://exchange.tableau.com/products/921) för att förstå om det finns några användningsfall som kan behöva anpassas innan migreringen till Tableau Cloud.

#### Tableau Cloud-kopplingar som stöds

Följande kopplingar stöds i Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB för MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora för MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(SQL&nbsp;Server-kompatibelt)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(MySQL-kompatibelt)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum-databas‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (endast för virtuella anslutningar)‡</p><p>SharePoint-listor‡</p><p>SingleStore (tidigare MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Mer information om hur du använder OAuth 2.0-standarden för Google BigQuery-, OneDrive- och Dropbox-anslutningar i Tableau Cloud finns i [OAuth-kopplingar](https://help.tableau.com/current/online/sv-se/protected_auth.htm).

\*\*Teradatas webbredigering har för närvarande inte stöd för funktionaliteten frågemärkning (”query banding”). Mer information finns i avsnittet: [Teradata](https://help.tableau.com/current/pro/desktop/sv-se/examples_teradata.htm).

‡Stöder virtuella anslutningar om du har Data Management. Se [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm) i hjälpen för Tableau Cloud för mer information.

§Tableau Cloud stöder inte SSL med Google Cloud SQL.

## Användarkonton och autentisering

Följande viktiga planeringssteg är att identifiera den autentiseringsmekanism ska användas för Tableau Cloud-användare.

Det standardiserade användarkontot i Tableau Cloud kallas för TableauID. TableauID kräver flerfaktorsautentisering (MFA) för att säkerställa säker åtkomst till Tableau Cloud. Se [Om flerfaktorsautentisering och Tableau Cloud](https://help.tableau.com/current/online/sv-se/security_auth.htm#mfa_requirement) i Tableau Cloud-dokumentationen.

Om organisationen använder en identitetsleverantör (IdP) för att möjliggöra autentisering kan du med största sannolikhet använda den för Tableau Cloud. Vi erbjuder inbyggt stöd för Salesforce-autentisering och Google OpenID. Du kan även konfigurera SAML för Azure, Okta, OneLogin, AD FS, PingOne eller en annan IdP som har stöd för standardiserad SAML 2.0-autentisering.

Se över alternativen för Tableau Cloud-[autentisering](https://help.tableau.com/current/online/sv-se/security_auth.htm) för att utveckla en plan, innan du fortsätter.

Om organisationen hanterar identiteter med Azure AD, Okta eller OneLogin kan du även automatiskt tillhandahålla användare och grupper i Tableau Cloud. Se [Automatisera användaretablering och gruppsynkronisering via en extern identitetsprovider](https://help.tableau.com/current/online/sv-se/scim_config_online.htm).

## Arbetsflöde för migrering

Den här guiden är ordnad i en stegvis process för migreringen till Tableau Cloud:

1. **Du är här**: Planera migreringen
2. [Skapa och konfigurera en Tableau Cloud-plats](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2.htm)
3. [Migrera virtuella anslutningar](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2-5.htm)
4. [Migrera datakällor, arbetsböcker och Prep-flöden till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part3.htm)
5. [Återskapa uppdateringsscheman för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part4.htm)
6. [Konfigurera behörighet och innehållsåtkomst för migrerade användare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm)
7. [Lägg till återstående användare till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part6.htm)
8. [Checklista för migrering av slutanvändare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm)