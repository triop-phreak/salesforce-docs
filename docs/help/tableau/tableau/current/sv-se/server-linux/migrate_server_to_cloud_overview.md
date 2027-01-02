---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b508a67bd4664a2ed48a807a1b53b879683606e6860f7bff37e2f2f85264340
title: Tekniska avvägningar vid migrering från Tableau Server till Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f7533e3f0aac44b36fa63c8d393d0493b0911c4090c282ba6a459cae64afd73
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Tekniska avvägningar vid migrering från Tableau Server till Tableau Cloud

I det här avsnittet beskrivs de flesta tekniska avvägningar som kan behöva beaktas vid en migrering från Tableau Server till Tableau Cloud. Det är skrivet för administratörer som sköter Tableau Server just nu och som funderar på att migrera till Tableau Cloud. Vi rekommenderar att du läser det här avsnittet noga som ett första steg i migreringsplaneringen. Du bör dessutom samarbeta med Tableau-kontoteamet för att förstå om det passar er organisation att migrera.

Avsnittet speglar produktfunktionerna i Tableau Server 2023.3.

Om du vill veta mer och inleda en migrering till Tableau Cloud besöker du platsen om [Tableau Cloud-migrering](https://www.tableau.com/sv-se/solutions/tableau-migration) på Tableau.com.

## Sammanfattande översikt

Det här avsnittet är indelat i fyra huvudområden som är bekanta för Tableau-administratörer. Följande tabeller visar en sammanfattande jämförelse av funktionerna i Tableau Cloud och Tableau Server inom de olika huvudområdena. Mer information om de olika funktionerna finns i motsvarande del längre fram i det här avsnittet.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Säkerhet, administration och styrning</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Efterlevnad</td><td>Besök <a href="https://compliance.salesforce.com/en" target="_blank">Salesforce Compliance</a>-portalen. Tillgång till den här webbplatsen kan kräva tillstånd från den kontoansvarige.</td><td>Hanteras av kund</td></tr><tr><td>Värdtjänster och uppgraderingar</td><td>Hanteras av Tableau</td><td>Hanteras av kund</td></tr><tr><td>Administration på platsnivå</td><td>En plats som standard</td><td>Hanteras av kund</td></tr><tr><td>Telemetridata</td><td>Begränsad</td><td>Hanteras av kund</td></tr><tr><td>Observerbarhetsdata</td><td><a href="https://help.tableau.com/current/online/sv-se/adminview_insights.htm" target="_blank">Admin Insights</a> med <a href="https://help.tableau.com/current/online/sv-se/activity_log_overview.htm" target="_blank">Aktivitetslogg</a></td><td>Hanteras av kund med åtkomst till lagringsplats och <a href="https://help.tableau.com/current/server/sv-se/activity_log_overview.htm" target="_blank">Aktivitetslogg</a></td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Dataanslutning</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Filer</td><td>Stöds</td><td>Stöds</td></tr><tr><td>Program och databaser</td><td>Stöds, med databasspecifika begränsningar</td><td>Stöds</td></tr><tr><td>Anpassad anslutning</td><td>Begränsat stöd</td><td>Stöds</td></tr><tr><td>Kubdatakällor</td><td>Stöds inte</td><td>Stöds</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Användarhantering och licensiering</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Licensiering</td><td><p>Intern: rollbaserad</p><p>Extern: roll- och användningsbaserad</p></td><td><p>Intern: roll- och kärnbaserad</p><p>Extern: roll- och kärnbaserad</p></td></tr><tr><td>Enkel inloggning</td><td>Stöds</td><td>Stöds</td></tr><tr><td>Active Directory, Kerberos, LDAP-katalog</td><td>Stöds inte</td><td>Stöds</td></tr><tr><td>Automatiserad användar- och grupphantering</td><td>Okta, OneLogin, Azure AD och <a href="https://github.com/tableau/TabProvision" target="_blank">anpassade verktyg</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Utbyggbarhet och externa integreringar</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Automatiserade verktyg via API:er</td><td>Stöds</td><td>Stöds</td></tr><tr><td>R- och Python-integrering</td><td>Stöds</td><td>Stöds</td></tr><tr><td>Inbäddning</td><td>Stöds</td><td>Stöds</td></tr><tr><td>Anpassning</td><td>Begränsat stöd</td><td>Stöds</td></tr></tbody></table>

## Säkerhet, administration och styrning

### Säkerhet och regelefterlevnad

Se till att säkerhetscertifieringarna för Tableau Cloud uppfyller organisationens krav. Tableau Cloud är kompatibelt med ISO 27001/27017/27018 och SOC 2/3 och följer datasekretesskraven som de beskrivs i dataskyddsförordningen (GDPR). Du hittar en komplett och aktuell lista över certifieringar på [Salesforce Compliance](https://compliance.salesforce.com/en)\-portalen. Tillgång till den här webbplatsen kan kräva tillstånd från den kontoansvarige.

Tableau Cloud och Salesforce följer dessutom de striktaste reglerna för regional datasäkerhet och integritet. Kunddata lämnar aldrig den region där de lagras. Salesforce arbetar efter en princip om delat ansvar. Det innebär att vi samarbetar med dig för att säkerställa att alla säkerhets- och efterlevnadskontroller har aktiverats av Salesforce och din organisation.

### Värdtjänster och uppgraderingar

Tableau är värd för och hanterar Tableau Cloud för kunderna. Tableau Cloud kör alltid den senaste versionen av Tableau. Större uppgraderingar slutförs utan driftstopp. Rutinunderhåll (som uppgraderingar, säkerhetskopieringar, prestandajusteringar osv.) utförs för att minimera driftstopp. I de fall driftstopp krävs sker underhållet inom tidsperioder som meddelas i förväg. Mer information om underhållsscheman för Tableau och om hur du registrerar dig för underhållsmeddelanden från Tableau Trust finns i [Systemunderhåll för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_maintenance_schedule.htm).

Tableau Cloud körs i Amazon Web Services (AWS). Du kan välja att distribuera platsen i valfri AWS-region i den [här listan](https://help.tableau.com/current/pro/desktop/sv-se/publish_tableau_online_ip_authorization.htm).

Tableau säkerhetskopierar miljön varje dag för katastrofåterställning. De här säkerhetskopiorna är emellertid avsedda för att återställa systemet som helhet. Kunderna ansvarar själva för att säkerhetskopiera filer de vill kunna återställa om de tas bort eller flyttas från Tableau Cloud.

### Administration på platsnivå

Som standard tillhandahåller Tableau Cloud-driftsättningar en enda plats för att driftsätta Tableau till användarna. Denna modell med en enda plats förenklar administrationen av miljön samtidigt som de omfattande styrningsscenarier som rekommenderas i [Blueprint](https://help.tableau.com/current/blueprint/sv-se/bp_governance_in_tableau.htm#content-governance-in-tableau) tillgodoses.

I Tableau Cloud begränsas platser med hjälp av platskapacitetsbegränsningar för att allt ska fungera enhetligt på hela plattformen. Gå till [Platskapacitet för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm) där du hittar en lista över kapacitetstyper och tillhörande begränsningar. Kapacitetsbegränsningarna inkluderar gränser för övergripande lagring och för uppgifter som du kan utföra på platsen. Du kan undersöka om några av dina scenarier skulle påverkas av de här gränserna genom att ansluta till Tableau Server-lagringsplatsen och jämföra användningen med platsens kapacitetsgränser. Mer information om hur du ansluter till lagringsplatsen finns i [Samla in data med Tableau Server-lagringsplatsen](https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm).

### Observerbarhetsdata

I Tableau Cloud kan du inte ansluta direkt till databasen för Tableau Server-lagringsplatsen. I stället har platsadministratörerna tillgång till ett projekt som heter Admin Insights, som innehåller färdiga instrumentpaneler och datakällor för observerbarhet. Mer information finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm). Med Admin Insights får du ett bättre grepp om bland annat användning, prestanda, licensiering och användarhantering. Du kan också använda dessa datakällor för att skapa anpassade rapporter eller dra nytta av acceleratorer som bygger på dessa data. Du hittar ett exempel i [acceleratorn för inläsningstider för instrumentpaneler](https://exchange.tableau.com/products/834). Standarddatalagring i Admin Insights är 90 dagar. Med Advanced Management får du en förlängd lagringstid på 365 dagar och tillgång till [aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_overview.htm) med mer detaljerade observerbarhetsdata.

### Visa inläsningsprestanda

Prestanda för vyinläsning kan variera mellan Tableau Cloud och Tableau Server på grund av skillnader i servermiljökonfigurationer och resursers tillgänglighet. Prestanda kan påverkas av ett antal faktorer, bland annat följande:

- **Flera klienter:** Tableau Cloud är en miljö med flera klienter, där resurser delas mellan alla platser i podden.
- **Optimerade serverkonfigurationer:** Infrastruktur och konfigurationer för Tableau Server kan anpassas för bästa prestanda för innehållet, medan inställningarna för Tableau Cloud till stor del är förinställda.
- **Resurskapacitet:** Tillgängligheten avseende processorkraft, RAM-minne och lagring påverkar tiden det tar att tolka, fråga och återge.
- **Trafik till vyer:** Mängden anrop har en direkt påverkan på resursutnyttjandet och belastningen på de processer som används för inläsning av vyer.
- **Peer-användaraktivitet:** Resurskrävande uppgifter som körs av andra användare på samma podd kan påverka prestanda.

## Dataanslutning

Var data finns avgör vilket av de två anslutningsalternativen du använder med Tableau Cloud:

- Tableau Cloud kan ansluta direkt till de molndatakällor som anges nedan. För direktanslutning kräver vissa databaser att Tableau Cloud auktoriseras för att få tillgång till dessa datakällor innan du ansluter. Mer information finns i [Auktorisera åtkomst till molndata som har publicerats till Tableau Cloud](https://help.tableau.com/current/pro/desktop/sv-se/publish_tableau_online_ip_authorization.htm).
    
    Tableau Cloud-kopplingar som stöds
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB för MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora för MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(SQL&nbsp;Server-kompatibelt)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(MySQL-kompatibelt)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum-databas‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (endast för virtuella anslutningar)‡</p><p>SharePoint-listor‡</p><p>SingleStore (tidigare MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \*Mer information om hur du använder OAuth 2.0-standarden för Google BigQuery-, OneDrive- och Dropbox-anslutningar i Tableau Cloud finns i [OAuth-kopplingar](https://help.tableau.com/current/online/sv-se/protected_auth.htm).
    
    \*\*Teradatas webbredigering har för närvarande inte stöd för funktionaliteten frågemärkning (”query banding”). Mer information finns i avsnittet: [Teradata](https://help.tableau.com/current/pro/desktop/sv-se/examples_teradata.htm).
    
    ‡Stöder virtuella anslutningar om du har Data Management. Se [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm) i hjälpen för Tableau Cloud för mer information.
    
    §Tableau Cloud stöder inte SSL med Google Cloud SQL.
- För data som lagras på plats eller i ett privat molnnätverk kan du driftsätta Tableau Bridge. Du hittar en lista över alla kopplingar som Tableau Bridge har stöd för (och saknar stöd för) i [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

Om dina arbetsböcker innehåller inbäddade datakällextrakt som tar mer än 10 minuter att uppdatera rekommenderar vi att du publicerar varje datakälla separat från arbetsboken och sedan uppdaterar dem individuellt. Detta tillvägagångssätt undviker timeoutfel för långvariga frågor. Mer information finns i [Optimera uppdateringar i Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_eds_performance.htm) och [Publicera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm).

### Filer

Tableau Cloud har stöd för olika filtyper. Filer som finns på molnplattformar som Google Drive, Dropbox, Box och S3 kan använda Tableau Cloud-direktkopplingar för att ge stöd för både live- och extraktanslutningar. Tableau Bridge har stöd för filbaserade dataanslutningar för extrakt, men har inte stöd för liveanslutningar till filbaserade data.

### Program och databaser

Tableau Cloud har stöd för de flesta av de kopplingar som Tableau Server har stöd för, men det finns vissa skillnader. Vissa databaser kräver en specifik konfiguration för direkt Tableau Cloud-anslutning. Mer information finns i [Tillåta direktanslutningar till data som lagras på en molnplattform](https://help.tableau.com/current/online/sv-se/to_connect_live_sql.htm).

Tableau Cloud och Tableau Bridge har inte stöd för autentisering till en databas med Kerberos.

### Anpassad anslutning

Tableau Cloud är konstruerat för att använda samma databaskoppling för alla Tableau Cloud-kunder och har därför inte stöd för kundspecifika anslutningslösningar. De två viktiga undantagen är Hyper API och Tableau Bridge, som kan användas för att utöka eller anpassa anslutningar. Hyper API kan skapa extrakt som kan publiceras till Tableau Cloud. Tableau Bridge kan användas för att utöka vissa anslutningsalternativ, till exempel ODBC, JDBC och webbdatakopplingar. Läs mer i [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

Du kan inte anpassa anslutningar med SDK:t för kopplingar (.taco) på Tableau Cloud eller med Tableau Bridge.

Om du använder virtuella anslutningar som en del av datahanteringen kan det finnas skillnader som bara gäller din koppling. Kontrollera att Tableau Cloud eller Tableau Bridge har stöd för ditt scenario.

### Kubdatakällor

Tableau Cloud har inte stöd för kubdatakällor. Vi rekommenderar i stället att du ansluter direkt till den underliggande databasen som kuben bygger på för att få större flexibilitet i analyserna.

### Dataförberedelse

Tableau Bridge har inte stöd för att köra Tableau Prep-flöden med Prep Conductor. Följ i stället processen i kunskapsbasartikeln [How to Run Tableau Prep Conductor Flows with On-Premises Data in Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=sv-se) (på engelska) om du vill automatisera dataförberedelserna.

## Licensiering och användarhantering

### Licensiering

Tableau Cloud har stöd för licensiering med rollbaserade prenumerationsplaner. Läs mer på sidan med [Tableaus priser](https://www.tableau.com/sv-se/pricing/teams-orgs). För att undanröja behovet av nyckelhantering licensieras användare i Tableau Cloud som standard med hjälp av [inloggningsbaserad licenshantering](https://help.tableau.com/current/online/sv-se/license_lblm.htm). Äldre permanenta licenser och servrar med kärnbaserad licensiering stöds inte.

På Tableau Cloud finns inga gästanvändare. Däremot kan anslutna program användas för att göra innehåll tillgängligt för bredare användning inom organisationen. Läs mer i [Använda Tableau-anslutna program för programintegrering](https://help.tableau.com/current/online/sv-se/connected_apps.htm).

Om du licensierar Tableau Cloud för användare utanför organisationen kan du använda användningsbaserad licensiering för dessa externa användare. Läs mer i blogginlägget [Raise Revenue and Lower Costs with Usage-Based Licensing for Tableau Embedded Analytics](https://www.tableau.com/sv-se/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility) (på engelska).

### Enkel inloggning

Tableau Cloud har stöd för enkel inloggning (SSO) med både SAML och OIDC. Direkta integreringar med Okta, Azure AD, One Login, Salesforce, PingOne med flera stöds också.

Alla användare som vill komma åt Tableau Cloud måste använda flerfaktorsautentisering (MFA) för att autentisera sig i Tableau Cloud.

Om du inte använder någon leverantör för enkel inloggning kan du använda Tableau Clouds inbyggda autentiseringstyp, TableauID med flerfaktorsautentisering. Du kan också skapa anpassade lösningar med SAML eller använda [anslutna program](https://help.tableau.com/current/online/sv-se/connected_apps.htm) för inbäddade lösningar.

Mer information finns i avsnittet [Autentisering](https://help.tableau.com/current/online/sv-se/security_auth.htm) i Tableau Cloud-hjälpen.

### Active Directory, Kerberos och LDAP

Tableau Cloud har inte stöd för direkt integrering med Active Directory. Du kan dock [konfigurera SAML med Azure AD](https://help.tableau.com/current/online/sv-se/saml_config_azure_ad.htm) för att integrera med Tableau Cloud.

Dessutom har de flesta identitetsleverantörer en Active Directory-integrering som räcker för autentisering med Tableau Cloud. Du hittar ett exempel i [Active Directory integration (Okta)](https://help.okta.com/en-us/Content/Topics/Directory/ad-agent-main.htm) (på engelska).

Tableau Cloud har inte stöd för Kerberos-autentisering eller för användning av LDAP som ett identitetsregister.

### Automatiserad användar- och grupphantering

Tableau Cloud använder ett system för identitetshantering över flera domäner (SCIM) för att automatisera utbytet av information om användaridentiteter. Det finns flera IdP-specifika konfigurationer i Tableau Cloud. Se [Automatisera användaretablering och gruppsynkronisering via en extern identitetsprovider](https://help.tableau.com/current/online/sv-se/scim_config_online.htm).

[Tableau REST API](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api.htm) och [tabcmd 2.0](https://help.tableau.com/current/online/sv-se/tabcmd.htm) har stöd för många automatiseringsuppgifter för användare och grupper.

Tableau Cloud har inte stöd för direkt integrering med Active Directory för provisionering av användare eller grupper.

## Utbyggbarhet och externa integreringar

### Automatiserade verktyg

Tableau Cloud har stöd för REST API:er, Javascript-API:er, metadata-API:er, instrumentpanels-API:er, Webhooks och inbäddning på HTML-sidor för autentiserade användare. Mer information finns på sidan med [Tableaus utvecklarverktyg](https://www.tableau.com/sv-se/developer/tools) (på engelska).

Du bör kontrollera alla användningsfall innan en migrering.

Det finns några skillnader du bör vara medveten om när du planerar verktygsstrategin för Tableau Cloud:

- Tableau Server har stöd för REST API:er för administration på servernivå. Tableau Cloud har stöd för administration på platsnivå.
- Tableau Server har stöd för en global lista med webbdatakopplingar. Tableau Cloud måste använda Bridge för att köra extraktuppdateringar för webbdatakopplingar.
- Kopplingarna på Tableau Exchange stöds bara av Tableau Server.

API:er som stöds av Tableau Cloud är optimerade för autentisering med Tableaus personliga åtkomsttoken. Du behöver omstrukturera verktygen för att använda autentisering med personliga åtkomsttoken som en del av migreringen till Tableau Cloud. Läs mer i [Personliga åtkomsttoken](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm).

### Utbyggbarhet

Tableau Cloud har stöd för analystillägg med både R och Python. Läs mer i [Konfigurera anslutningar med analystillägg](https://help.tableau.com/current/online/sv-se/config_r_tabpy.htm). Tableau Bridge har emellertid inte stöd för analystillägg, så de här tilläggen är bara kompatibla med datakällor som inte kräver Tableau Bridge.

Tableau Cloud har inte stöd för [R- eller Python-skriptsteg i Prep-flöden](https://help.tableau.com/current/prep/sv-se/prep_scripts.htm) som tagits fram för eller publicerats i Tableau Cloud.

### Inbäddning

Tableau Cloud har stöd för att bädda in Tableau i andra program. Det har stöd för inbäddnings-API:et, olika alternativ för enkel inloggning och Tableau REST API för användar- och innehållshantering.

Det finns två huvudsakliga skillnader mellan Tableau Cloud och Tableau Server när det gäller inbäddning:

- Tableau Cloud har stöd för licensiering med rollbaserade prenumerationer och för användningsbaserad licensiering för inbäddningsscenarier.
- Tableau Cloud använder en modell med en enda klient. Du kan använda ett antal olika metoder för att garantera dataseparation. Vilken dataseparationsstrategi du ska använda beror på företagets affärsbehov och inbäddningslösning. Följande avsnitt i hjälpen för Tableau Cloud innehåller mer information:
    - [Använda projekt för att hantera åtkomst till innehåll](https://help.tableau.com/current/online/sv-se/projects.htm)
    - [Använda Tableau-anslutna appar för programintegrering](https://help.tableau.com/current/online/sv-se/connected_apps.htm)
    - [Hantera användarsynlighet för platsen](https://help.tableau.com/current/online/sv-se/user_visibility.htm)
    - [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm)

### Anpassningar

I Tableau Cloud kan du anpassa vissa delar av användarupplevelsen, som språk, språkzon, logotyper och projektbilder. Läs mer i Anpassa plats- och innehållsinställningar.

Tableau Cloud har inte stöd för anpassade URL:er, anpassade teckensnitt eller anpassade välkomstmeddelanden.