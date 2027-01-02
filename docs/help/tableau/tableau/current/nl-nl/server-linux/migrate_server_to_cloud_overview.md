---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08ca28a01077b9c3518fc83281a24d53def22a3eadf14c8619de9ecac5ca0c94
title: Technische overwegingen bij het migreren van Tableau Server naar Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71ec7def0b9f245eeafb42fa234841547dd8cb2226af09d049e57a86f113fd2a
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Technische overwegingen bij het migreren van Tableau Server naar Tableau Cloud

In dit onderwerp worden de meeste technische overwegingen behandeld die u kunt tegenkomen bij een migratie van Tableau Server naar Tableau Cloud. Het is geschreven voor beheerders die momenteel Tableau Server beheren en die een migratie naar Tableau Cloud overwegen. We adviseren u dit onderwerp te beschouwen als een primaire stap in uw migratieplan. Werk daarnaast samen met uw accountteam om te bepalen of een migratie zinvol is voor uw organisatie.

Het onderwerp weerspiegelt de productmogelijkheden in Tableau Server 2023.3.

Ga naar de site [Tableau Cloud-migratie](https://www.tableau.com/nl-nl/solutions/tableau-migration) op Tableau.com voor aanvullende informatie en om een migratie naar Tableau Cloud te starten.

## Samenvatting

Dit onderwerp is onderverdeeld in vier hoofdgebieden die bekend zijn bij Tableau-beheerders. De volgende tabellen tonen een samenvattende vergelijking van de functies van Tableau Cloud en Tableau Server binnen elk belangrijk gebied. Zie de overeenkomstige sectie verderop in dit onderwerp voor meer informatie over een bepaalde functie.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Veiligheid, administratie en beheer</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Compliance</td><td>Zie het portaal <a href="https://compliance.salesforce.com/nl" target="_blank">Salesforce Compliance</a>. Voor toegang tot deze site is mogelijk toestemming van uw accountmanager vereist.</td><td>Beheerd door klant</td></tr><tr><td>Hosting en upgrades</td><td>Beheerd door Tableau</td><td>Beheerd door klant</td></tr><tr><td>Beheer op siteniveau</td><td>Standaard voor enkele site</td><td>Beheerd door klant</td></tr><tr><td>Telemetriedata</td><td>Beperkt</td><td>Beheerd door klant</td></tr><tr><td>Observatiedata</td><td><a href="https://help.tableau.com/current/online/nl-nl/adminview_insights.htm" target="_blank">Beheerdersinzichten</a> met <a href="https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm" target="_blank">Activiteitenlogboek</a></td><td>Beheerd door de klant met toegang tot de opslagplaats en het <a href="https://help.tableau.com/current/server/nl-nl/activity_log_overview.htm" target="_blank">Activiteitenlogboek</a></td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Dataverbindingen</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Bestanden</td><td>Ondersteund</td><td>Ondersteund</td></tr><tr><td>Toepassingen en databases</td><td>Ondersteund, met databasespecifieke beperkingen</td><td>Ondersteund</td></tr><tr><td>Aangepaste connectiviteit</td><td>Beperkte ondersteuning</td><td>Ondersteund</td></tr><tr><td>Kubusdatabronnen</td><td>Niet ondersteund</td><td>Ondersteund</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Gebruikersbeheer en licenties</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Licenties</td><td><p>Intern: op rol gebaseerd</p><p>Extern: op rol en gebruik gebaseerd</p></td><td><p>Intern: op rol en core gebaseerd</p><p>Extern: op rol en core gebaseerd</p></td></tr><tr><td>Eenmalige aanmelding</td><td>Ondersteund</td><td>Ondersteund</td></tr><tr><td>Active Directory, Kerberos, LDAP-map</td><td>Niet ondersteund</td><td>Ondersteund</td></tr><tr><td>Geautomatiseerd gebruikers- en groepsbeheer</td><td>Okta, OneLogin, Azure AD en <a href="https://github.com/tableau/TabProvision" target="_blank">Aangepaste tools</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Uitbreidbaarheid en externe integraties</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Geautomatiseerde tools via API's</td><td>Ondersteund</td><td>Ondersteund</td></tr><tr><td>R- en Python-integratie</td><td>Ondersteund</td><td>Ondersteund</td></tr><tr><td>Insluiten</td><td>Ondersteund</td><td>Ondersteund</td></tr><tr><td>Aangepast</td><td>Beperkte ondersteuning</td><td>Ondersteund</td></tr></tbody></table>

## Veiligheid, administratie en beheer

### Beveiliging en compliance

Zorg dat de beveiligingscertificeringen van Tableau Cloud voldoen aan de vereisten van uw organisatie. Tableau Cloud voldoet aan ISO 27001/27017/27018 en SOC 2/3 en voldoet aan de vereisten voor dataprivacy, zoals uiteengezet in de AVG. Ga u naar het portaal [Salesforce-compliance](https://compliance.salesforce.com/nl) voor een volledige en actuele lijst met certificeringen. Voor toegang tot deze site is mogelijk toestemming van uw accountmanager vereist.

Bovendien voldoen Tableau Cloud en Salesforce aan de strengste normen voor regionale databeveiliging en privacy. Klantdata verlaten de regio waar ze worden gehost nooit. Salesforce hanteert een model van gedeelde verantwoordelijkheid. In dit model werken we met u samen om te zorgen dat Salesforce en uw organisatie alle passend maatregelen voor beveiliging en compliance inschakelen.

### Hosting en upgrades

Tableau host en beheert Tableau Cloud voor klanten. In Tableau Cloud wordt altijd de nieuwste versie van Tableau uitgevoerd. Grote upgrades worden uitgevoerd zonder enige uitvaltijd. Er wordt routinematig onderhoud (activiteiten zoals upgrades, back-ups, prestatie-afstemming, enz.) uitgevoerd om de uitvaltijd tot een minimum te beperken. Indien er sprake is van uitvaltijd, vindt het onderhoud plaats binnen de vooraf gecommuniceerde periodes. Zie [Onderhoud van Tableau Cloud-systeem](https://help.tableau.com/current/online/nl-nl/to_maintenance_schedule.htm) voor meer informatie over het Tableau-onderhoudsschema en hoe u zich kunt aanmelden voor onderhoudsmeldingen van Tableau Trust.

Tableau Cloud wordt uitgevoerd in Amazon Web Services. U kunt er [hier](https://help.tableau.com/current/pro/desktop/nl-nl/publish_tableau_online_ip_authorization.htm) voor kiezen om uw site in een van de vermelde AWS-regio's te implementeren.

Tableau maakt dagelijks een back-up van de omgeving voor noodherstel. Deze back-ups zijn echter bedoeld om het systeem als geheel te herstellen. Klanten zijn verantwoordelijk voor het maken van back-ups van bestanden die ze willen herstellen als ze worden verwijderd uit Tableau Cloud.

### Beheer op siteniveau

Tableau Cloud-implementaties bieden standaard één site voor de implementatie van Tableau voor uw gebruikers. Een model met een enkele site vereenvoudigt het beheer van de omgeving en maakt uitgebreide scenario's voor beheer mogelijk, zoals aanbevolen in [Blauwdruk](https://help.tableau.com/current/blueprint/nl-nl/bp_governance_in_tableau.htm#content-governance-in-tableau).

Om consistente prestaties op het hele platform te garanderen, beperkt Tableau Cloud sites met limieten voor sitecapaciteit. Zie [Capaciteit van Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm) voor een lijst met capaciteitstypen en bijbehorende kortingen. De capaciteitsbeperkingen omvatten limieten voor totale opslag en voor taken die u op de site kunt uitvoeren. U kunt evalueren of een van uw gebruikscases door deze limieten wordt beïnvloed door verbinding te maken met de Tableau Server-opslagplaats en het gebruik te vergelijken met de capaciteitslimieten van de site. Zie [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/perf_collect_server_repo.htm) voor meer informatie over verbinding maken met de opslagplaats.

### Observatiedata

In Tableau Cloud kunt u geen rechtstreekse verbinding maken met de database van de Tableau Server-opslagplaats. In plaats daarvan hebben sitebeheerders toegang tot een project met de naam Beheerdersinzichten. Dit bevat vooraf gebouwde observatiedashboards en databronnen. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm). Met Beheerdersinzichten krijgt u inzicht in gebruik, prestaties, licenties, gebruikersbeheer en meer. U kunt de meegeleverde databronnen ook gebruiken om aangepaste rapporten te maken of Accelerators gebruiken die op basis van deze data zijn gebouwd. Zie de [Versneller voor laadtijden van dashboard](https://exchange.tableau.nl/products/834) voor een voorbeeld. De standaard bewaarperiode in Beheerdersinzichten bedraagt 90 dagen. Met Advanced Management ontvangt u een verlengde bewaartermijn van 365 dagen en krijgt u toegang tot het [Activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm) voor meer gedetailleerde observatiedata.

### Snelheid van weergave laden

Het laden van weergaven kan variëren tussen Tableau Cloud en Tableau Server. Dit is te wijten aan verschillen in de configuratie van de serveromgeving en de beschikbaarheid van resources. De prestaties worden beïnvloed door een aantal factoren, waaronder:

- **Multitenancy:** Tableau Cloud is een multitenantomgeving waarin resources worden gedeeld tussen alle sites op de pod.
- **Geoptimaliseerde serverconfiguraties:** de infrastructuur en configuraties van Tableau Server kunnen worden aangepast op basis van de prestaties van de inhoud, terwijl de instellingen van Tableau Cloud grotendeels vastliggen.
- **Resourcecapaciteit:** beschikbare CPU, RAM en lees-/schrijfsnelheden van en naar de opslag beïnvloeden de parseer-, query- en rendertijden.
- **Verkeer naar weergaven:** het aantal verzoeken heeft rechtstreeks invloed op het resourcegebruik en op de belasting van processen die betrokken zijn bij het laden van weergaven.
- **Activiteit van peergebruikers:** taken die veel resources verbruiken en door andere gebruikers op dezelfde pod worden uitgevoerd, kunnen de prestaties beïnvloeden.

## Dataverbindingen

Waar uw data zich bevinden, bepaalt welke van de twee opties voor connectiviteit u met Tableau Cloud gebruikt:

- Tableau Cloud kan rechtstreeks verbinding maken met de hieronder vermelde clouddatabronnen. Voor sommige databases is het voor directe verbindingen nodig dat u Tableau Cloud toestemming geeft voor toegang tot deze databronnen voordat u verbinding maakt. Zie [Toegang autoriseren tot Cloud-data die worden gepubliceerd naar Tableau Cloud](https://help.tableau.com/current/pro/desktop/nl-nl/publish_tableau_online_ip_authorization.htm).
    
    Ondersteunde Tableau Cloud-connectors
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB voor MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (compatibel met SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama van Salesforce‡</p><p>Denodo‡</p><p>Dremio van Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri-connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatibel met MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL-database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (alleen voor virtuele verbindingen)‡</p><p>SharePoint-lijsten‡</p><p>SingleStore (voorheen MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \*Zie [OAuth-verbindingen](https://help.tableau.com/current/online/nl-nl/protected_auth.htm) voor meer informatie over het gebruik van de OAuth 2.0-standaard voor Google BigQuery-, OneDrive- en Dropbox-verbindingen in Tableau Cloud.
    
    \*\*Teradata-webauthoring ondersteunt momenteel geen functionaliteit voor querybanding. Zie [Teradata](https://help.tableau.com/current/pro/desktop/nl-nl/examples_teradata.htm) voor details.
    
    ‡Ondersteunt virtuele verbindingen als u Databeheer hebt. Zie [Over virtuele verbindingen en databeleid](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm) in de Help bij Tableau Cloud voor details.
    
    §Tableau Cloud ondersteunt geen SSL met Google Cloud SQL.
- Voor data die on premises of in een privé-cloudnetwerk zijn opgeslagen, kunt u Tableau Bridge implementeren. Zie [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm) voor een lijst met alle connectors die Tableau Bridge wel en niet ondersteunt.

Als uw werkmappen ingesloten databronextracten bevatten die langer dan 10 minuten nodig hebben om te worden vernieuwd, raden wij u aan om elke databron afzonderlijk vanuit de werkmap te publiceren en ze vervolgens ook afzonderlijk te vernieuwen. Met deze aanpak worden time-outs bij langlopende query's vermeden. Zie [De prestaties van Bridge-vernieuwingen optimaliseren](https://help.tableau.com/current/online/nl-nl/to_bridge_eds_performance.htm) en [Een databron publiceren](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources.htm) voor meer informatie.

### Bestanden

Tableau Cloud ondersteunt verschillende bestandstypen. Bestanden die worden gehost op cloudplatforms, zoals Google Drive, Dropbox, Box en S3, kunnen Tableau Cloud Direct Connectors gebruiken ter ondersteuning van zowel live- als extractverbindingen. Tableau Bridge ondersteunt op bestanden gebaseerde dataverbindingen voor extracten, maar geen live connectiviteit met op bestanden gebaseerde data.

### Toepassingen en databases

Tableau Cloud ondersteunt de meeste Connectors die Tableau Server ondersteunt. Maar er zijn enkele verschillen. Voor sommige databases is een specifieke configuratie vereist om directe Tableau Cloud-connectiviteit mogelijk te maken. Zie [Rechtstreekse verbindingen met data die worden gehost op een Cloud-platform toestaan](https://help.tableau.com/current/online/nl-nl/to_connect_live_sql.htm).

Tableau Cloud en Tableau Bridge ondersteunen geen verificatie bij een database die Kerberos gebruikt.

### Aangepaste connectiviteit

Tableau Cloud gebruikt dezelfde databaseconnector voor elke Tableau Cloud-klant en ondersteunt daarom geen klantspecifieke oplossingen voor connectiviteit. Twee opvallende uitzonderingen zijn de Hyper API en Tableau Bridge, waarmee u uw connectiviteit kunt uitbreiden of aanpassen. Met de Hyper API kunt u extracten maken die u kunt publiceren in Tableau Cloud. Met Tableau Bridge kunt u bepaalde opties voor connectiviteit uitbreiden, bijvoorbeeld ODBC, JDBC en Web Data Connectors. Zie [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm).

Bij Tableau Cloud of Tableau Bridge kunt u de connectiviteit niet aanpassen met de Connector SDK (.taco).

Als u virtuele verbindingen gebruikt als onderdeel van het aanbod voor databeheer, kunnen er verschillen zijn die specifiek zijn voor de door u gewenste connector. Controleer of Tableau Cloud of Tableau Bridge uw scenario ondersteunt.

### Kubusdatabronnen

Tableau Cloud ondersteunt geen kubusdatabronnen. In plaats daarvan raden we aan om rechtstreeks verbinding te maken met de onderliggende database waarop de kubus is gebouwd. Zo beschikt u over meer flexibiliteit bij uw analyses.

### Datavoorbereiding

Tableau Bridge ondersteunt het uitvoeren van Tableau Prep Flows met Prep Conductor niet. Volg in plaats daarvan het proces in het KB-artikel: [Hoe u Tableau Prep Conductor Flows uitvoert met on-premises data in Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=nl-nl). Dan kunt u de voorbereiding van data automatiseren.

## Licenties en gebruikersbeheer

### Licenties

Tableau Cloud ondersteunt licenties met op rollen gebaseerde abonnementen. Meer informatie vindt u op de pagina [Tableau-prijzen](https://www.tableau.com/nl-nl/pricing/teams-orgs). Om belangrijke beheertaken te elimineren, is Tableau Cloud standaard ingesteld op het toekennen van licenties aan gebruikers met licentiebeheer op basis van inloggen ([LBLM](https://help.tableau.com/current/online/nl-nl/license_lblm.htm)). Oudere, eeuwigdurende licenties en op servercore gebaseerde licenties worden niet ondersteund.

Tableau Cloud biedt geen optie voor 'Gast'-gebruiker. Gekoppelde toepassingen kunnen echter worden gebruikt om inhoud aan te bieden voor breder gebruik binnen uw organisatie. Zie [Met Tableau verbonden apps gebruiken voor toepassingsintegratie](https://help.tableau.com/current/online/nl-nl/connected_apps.htm).

Als u Tableau Cloud in licentie geeft voor gebruikers buiten uw organisatie, zijn op gebruik gebaseerde licenties voor die externe gebruikscases beschikbaar. Zie [Inkomsten verhogen en kosten verlagen met op gebruik gebaseerde licenties voor Tableau Embedded Analytics](https://www.tableau.nl/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility).

### Eenmalige aanmelding

Tableau Cloud ondersteunt eenmalige aanmelding (SSO) via SAML en OIDC. Directe integraties met Okta, Azure AD, One Login, Salesforce, PingOne en meer worden ondersteund.

Alle gebruikers met toegang tot Tableau Cloud moeten gebruikmaken van multi-factor authentication (MFA of meervoudige verificatie) om zich te verifiëren bij Tableau Cloud.

Als u geen SSO-provider gebruikt, kunt u het ingebouwde verificatietype van Tableau Cloud gebruiken: TableauID met MFA. U kunt ook aangepaste oplossingen maken met SAML of [Verbonden toepassingen](https://help.tableau.com/current/online/nl-nl/connected_apps.htm) gebruiken voor ingesloten oplossingen.

Zie het deel [Verificatie](https://help.tableau.com/current/online/nl-nl/security_auth.htm) in Help bij Tableau Cloud voor meer informatie.

### Active Directory, Kerberos en LDAP

Tableau Cloud ondersteunt geen directe integratie met Active Directory. Om met Tableau Cloud te integreren, kunt u echter kiezen voor [SAML configureren met Azure AD](https://help.tableau.com/current/online/nl-nl/saml_config_azure_ad.htm).

Bovendien beschikken de meeste IdP's over een Active Directory-integratie die voldoende is voor verificatie met Tableau Cloud. Zie [Active Directory-integratie (Okta)](https://help.okta.com/nl-nl/Content/Topics/Directory/ad-agent-main.htm) voor een voorbeeld.

Tableau Cloud ondersteunt geen Kerberos-verificatie of het gebruik van LDAP als identiteitenarchief.

### Geautomatiseerd gebruikers- en groepsbeheer

Tableau Cloud maakt gebruik van System for Cross-domain Identity Management (SCIM) voor het automatiseren van de uitwisseling van informatie over gebruikersidentiteiten. In Tableau Cloud zijn verschillende IdP-specifieke configuraties beschikbaar. Zie [Gebruikersbevoegdheden en groepssynchronisatie automatiseren via een externe identiteitsprovider](https://help.tableau.com/current/online/nl-nl/scim_config_online.htm).

De [Tableau REST-API](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api.htm) en [tabcmd 2.0](https://help.tableau.com/current/online/nl-nl/tabcmd.htm) ondersteunen veel automatiseringstaken voor gebruikers en groepen.

Tableau Cloud ondersteunt geen directe integratie met Active Directory voor gebruikers- of groepsinrichting.

## Uitbreidbaarheid en externe integraties

### Geautomatiseerde tools

Tableau Cloud ondersteunt REST API's, Javascript API's, Metadata API's, Dashboard API's, Webhooks en insluiting op HTML-pagina's voor geverifieerde gebruikers. Zie [Tableau-ontwikkelaarstools](https://www.tableau.nl/developer/tools) voor meer informatie.

We raden aan om uw gebruikscases te verifiëren vóórdat u een migratie uitvoert.

Er zijn een aantal verschillen waar u rekening mee moet houden bij het plannen van uw geautomatiseerde strategie voor tools voor Tableau Cloud:

- Tableau Server ondersteunt REST API's voor beheer op serverniveau. Tableau Cloud ondersteunt beheer op siteniveau.
- Tableau Server ondersteunt een wereldwijde lijst met Web Data Connectors. Voor Tableau Cloud is Bridge vereist om extractvernieuwingen uit te voeren voor Web Data Connectors.
- De connectors in Tableau Exchange worden alleen ondersteund door Tableau Server.

De door Tableau Cloud ondersteunde API's zijn geoptimaliseerd voor verificatie met Tableau Personal Access Tokens (PAT's). Plan om uw tools opnieuw in te stellen om PAT-verificatie te gebruiken als onderdeel van uw migratie naar Tableau Cloud. Zie [Persoonlijke toegangstokens](https://help.tableau.com/current/online/nl-nl/security_personal_access_tokens.htm).

### Uitbreidbaarheid

Tableau Cloud ondersteunt analyse-extensies met R en Python. Zie [Verbindingen met analyse-uitbreidingen configureren](https://help.tableau.com/current/online/nl-nl/config_r_tabpy.htm). Tableau Bridge ondersteunt echter geen analyse-extensies. Deze extensies zijn daarom alleen compatibel met databronnen die Tableau Bridge niet nodig hebben.

Tableau Cloud ondersteunt geen [R- of Python-scriptstappen in een Prep-flow](https://help.tableau.com/current/prep/nl-nl/prep_scripts.htm) die zijn geschreven in of gepubliceerd op Tableau Cloud.

### Insluiten

Tableau Cloud ondersteunt de integratie van Tableau in andere toepassingen. Het ondersteunt de Embedding API, diverse SSO-opties en Tableau REST API voor gebruikers- en inhoudsbeheer.

Er zijn twee belangrijke verschillen tussen insluiten met Tableau Cloud en Tableau Server:

- Tableau Cloud ondersteunt een op abonnementen gebaseerd licentiemodel en een op gebruik gebaseerd licentiemodel voor insluiting.
- Tableau Cloud maakt gebruik van een single-tenantmodel. Om data te scheiden, kunt u verschillende methoden gebruiken. Welke strategie voor datascheiding u het beste kunt gebruiken, hangt af van uw zakelijke behoeften en de oplossing voor insluiten. De volgende onderwerpen in Help bij Tableau Cloud bieden meer informatie:
    - [Projecten gebruiken om toegang tot inhoud te beheren](https://help.tableau.com/current/online/nl-nl/projects.htm)
    - [Met Tableau verbonden apps gebruiken voor toepassingsintegratie](https://help.tableau.com/current/online/nl-nl/connected_apps.htm)
    - [Zichtbaarheid van sitegebruikers beheren](https://help.tableau.com/current/online/nl-nl/user_visibility.htm)
    - [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm)

### Aanpassingen

Met Tableau Cloud kunt u bepaalde aspecten van de gebruikerservaring aanpassen, zoals taal, landinstellingen, aangepaste logo's en aangepaste projectafbeeldingen. Zie De site- en inhoudsinstellingen aanpassen.

Tableau Cloud ondersteunt geen aangepaste URL's, aangepaste lettertypen of aangepaste welkomstbanners.