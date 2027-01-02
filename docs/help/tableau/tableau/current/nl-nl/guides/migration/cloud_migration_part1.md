---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcdedff1adc80a8a874773675b1597194abd02cef488eacbec66afb94e7d4120
title: De migratie plannen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d664d3c1623a5bda914552aa6132d140a640d370a6bce0de0e488935383cf955
description: U bekijkt de Gids voor handmatige migratie naar Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# De migratie plannen

U bekijkt de [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm). In deze gids wordt beschreven hoe u Tableau Server-implementaties met minder dan 100 gebruikers handmatig naar Tableau Cloud kunt migreren.

In dit onderwerp wordt u door twee belangrijke planningstaken geleid die u moet voltooien voordat u migreert: uw dataconnectiviteitsstrategie en het instellen van uw verificatiemechanisme. U kunt een samengevatte lijst met functieverschillen vinden in het Help-onderwerp van Tableau Server, _Technische overwegingen bij het migreren van Tableau Server naar Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/nl-nl/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/migrate_server_to_cloud_overview.htm)). Voer de [Beoordeling van technische gereedheid voor Tableau Cloud-migratie](https://exchange.tableau.com/products/921) uit om te weten of er gebruikscases zijn die mogelijk moeten worden aangepast voordat u naar Tableau Cloud migreert.

## Ontdek meer over Tableau Cloud

Als u nieuw bent bij Tableau Cloud, raden we u aan meer over het platform te leren door u aan te melden voor een [zelfstudiecursus](https://www.tableau.com/nl-nl/learn/training/elearning) online. Deze cursussen kunnen dienen als introductie tot Tableau Cloud en bieden u wat context bij het plannen van uw migratie.

Als u bekend bent met het huidige beheer van Tableau Server, zult u merken dat veel van uw taken grotendeels hetzelfde zijn in Tableau Cloud. Met de overstap naar Tableau Cloud zullen taken die verband houden met het implementeren en beheren van de software echter door Tableau worden afgehandeld als beheerde service. U kunt de upgrades aan ons overlaten. Ga naar de blogpost [Moet ik mijn Analytics naar Tableau Cloud verplaatsen?](https://www.tableau.com/nl-nl/blog/should-i-move-my-analytics-cloud) voor meer details. Met Tableau Cloud kunt u meer energie steken in het zorgen voor soepele dataconnectiviteit, het uitrusten van gebruikers met best practices en het ontwikkelen van een analysegemeenschap. Ga naar de pagina [Tableau Cloud-sitebeheerder](https://www.tableau.com/nl-nl/learn/get-started/online-admin) voor meer details over wat het beheren van een Tableau Cloud-site inhoudt en voor een heleboel bronnen om u als beheerder op weg te helpen.

## Uw datastrategie voor Tableau Cloud plannen

Tableau Cloud kan verbinding maken met tientallen databronnen, maar het is essentieel dat u een dataconnectiviteitsplan ontwikkelt voordat u met een migratie begint. In deze sectie laten we zien hoe u dat het beste kunt doen en beschrijven we de twee manieren waarop Tableau Cloud verbinding maakt met data.

Het doel is om te valideren dat u na uw migratie naar Tableau Cloud aan uw huidige datavereisten kunt voldoen.

### Alles opschonen: wordt u blij van uw inhoud?

Voordat u begint met het evalueren van de verschillende datatypen en de manier waarop u al uw databronnen, werkmappen en projecten naar Tableau Cloud migreert, raden we u aan deze migratie te gebruiken als een kans om wat opschoonwerk te doen. De meeste organisaties die Tableau Server langer dan een jaar of twee gebruiken, verzamelen een bepaalde hoeveelheid verouderde inhoud: werkmappen, databronnen, projecten en flows. We raden u aan deze stappen te ondernemen voordat u migreert:

- U kunt gebruikmaken van de beheerweergave _Verouderde inhoud_ ([Windows](https://help.tableau.com/current/server/nl-nl/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/adminview-stale-content.htm)) in Tableau Server om inhoud te identificeren die niet langer in gebruik is. Het heeft meestal geen zin om oude, gearchiveerde inhoud naar Tableau Cloud te verplaatsen. Laat deze achter!
- Zoals bij de meeste organisaties die al een tijdje met Tableau Server werken, is uw inhoudhiërarchie en machtigingsstructuur waarschijnlijk organisch geëvolueerd en daardoor waarschijnlijk wat rommelig. Terwijl u de migratie inplant, kunt u een strategie ontwikkelen die de project-, groeps- en machtigingsstructuren in uw nieuwe Tableau Cloud-site optimaliseert.
- Als u een Tableau Data Management-klant bent, kunt u de tools voor het opschonen, combineren en verwerken van data gebruiken voor de aanstaande verhuizing.

### Dashboardprestaties optimaliseren

Als het om prestaties gaat, is een goede vuistregel dat als uw dashboards traag zijn in Tableau Server, ze waarschijnlijk ook traag zullen zijn in Tableau Cloud. Voordat u migreert, moet u eventuele problemen met de prestaties van het dashboard oplossen met behulp van de stappen in [De prestaties van werkmappen optimaliseren](https://help.tableau.com/current/pro/desktop/nl-nl/performance_tips.htm). Door aanpassingen te maken vóór de migratie, profiteert u van dezelfde verbeterde prestaties in Tableau Cloud.

### Een lijst en een databronstrategie maken

Nadat u de bestaande inhoud hebt opgeschoond, is het tijd om uw databronnen te inventariseren. Het doel van deze oefening is om te bepalen hoe u gebruikers in uw organisatie gaat ondersteunen met de databronnen die zij momenteel gebruiken.

Doe het volgende voor elke databron:

- Controleer deze ten opzichte van de Tableau Cloud-connectortabel in de volgende sectie. Als deze wordt ondersteund, hebt u een directe weg vooruit. Als deze niet in de tabel staat...
- Controleer deze ten opzichte van [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm) om te bepalen of uw datatype wordt ondersteund door Tableau Bridge.
- Als de databron een statisch bestand is, ondersteunt Tableau Cloud het uploaden van Excel- of tekstgebaseerde databronnen (.xlsx, .csv, .tsv) rechtstreeks vanuit de browser of Tableau Desktop. De maximale bestandsgrootte die u kunt uploaden is 1 GB. Het is waarschijnlijker dat uw gebruikers verbinding maken met dit soort bestanden in een gedeelde, gemeenschappelijke directory. Als dit het geval is, kunt u deze bestanden uploaden naar een openbare cloudruimte zoals bijvoorbeeld Google Drive, Dropbox of OneDrive. U kunt hiervoor ook Bridge gebruiken. U (of uw gebruikers) kunnen Tableau Cloud vervolgens configureren om verbinding te maken met deze ruimtes voor een livedataverbinding.
- Voer de [Beoordeling van technische gereedheid voor Tableau Cloud-migratie](https://exchange.tableau.com/products/921) uit om te weten of er gebruikscases zijn die mogelijk moeten worden aangepast voordat u naar Tableau Cloud migreert.

#### Ondersteunde Tableau Cloud-connectors

De volgende connectors worden ondersteund in Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB voor MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (compatibel met SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama van Salesforce‡</p><p>Denodo‡</p><p>Dremio van Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri-connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatibel met MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL-database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (alleen voor virtuele verbindingen)‡</p><p>SharePoint-lijsten‡</p><p>SingleStore (voorheen MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Zie [OAuth-verbindingen](https://help.tableau.com/current/online/nl-nl/protected_auth.htm) voor meer informatie over het gebruik van de OAuth 2.0-standaard voor Google BigQuery-, OneDrive- en Dropbox-verbindingen in Tableau Cloud.

\*\*Teradata-webauthoring ondersteunt momenteel geen functionaliteit voor querybanding. Zie [Teradata](https://help.tableau.com/current/pro/desktop/nl-nl/examples_teradata.htm) voor details.

‡Ondersteunt virtuele verbindingen als u Databeheer hebt. Zie [Over virtuele verbindingen en databeleid](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm) in de Help bij Tableau Cloud voor details.

§Tableau Cloud ondersteunt geen SSL met Google Cloud SQL.

## Gebruikersaccounts en verificatie

De tweede essentiële planningsstap is het identificeren van het verificatiemechanisme dat u wilt gebruiken voor Tableau Cloud-gebruikers.

Het standaardgebruikersaccount op Tableau Cloud heet TableauID. TableauID vereist meervoudige verificatie (MFA) om veilige toegang tot Tableau Cloud te garanderen. Zie [Over meervoudige verificatie en Tableau Cloud](https://help.tableau.com/current/online/nl-nl/security_auth.htm#mfa_requirement) in de Tableau Cloud-documentatie.

Als uw organisatie een identiteitsprovider (IdP) gebruikt om verificatie mogelijk te maken, kunt u die waarschijnlijk gebruiken voor Tableau Cloud. We ondersteunen op een systeemeigen manier Salesforce-verificatie en Google OpenID. U kunt SAML ook configureren voor Azure, Okta, OneLogin, AD FS, PingOne of elke andere IdP die standaard SAML 2.0-verificatie ondersteunt.

Bekijk voordat u verdergaat de mogelijkheden voor [Verificatie](https://help.tableau.com/current/online/nl-nl/security_auth.htm) in Tableau Cloud om een plan te ontwikkelen.

Als uw organisatie identiteiten beheert met Azure AD, Okta of OneLogin, dan kunt u ook automatisch gebruikers en groepen inrichten in Tableau Cloud. Zie [Gebruikersbevoegdheden en groepssynchronisatie automatiseren via een externe identiteitsprovider](https://help.tableau.com/current/online/nl-nl/scim_config_online.htm).

## Migratieworkflow

Deze gids is opgebouwd volgens een stapsgewijs proces voor het migreren naar Tableau Cloud:

1. **U bent hier**: De migratie plannen
2. [Een Tableau Cloud-site maken en configureren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2.htm)
3. [Virtuele verbindingen migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2-5.htm)
4. [Databronnen, werkmappen en Prep-flows naar Tableau Cloud migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part3.htm)
5. [Vernieuwingsschema's opnieuw maken voor Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part4.htm)
6. [Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part5.htm)
7. [Resterende gebruikers toevoegen aan Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part6.htm)
8. [Checklist voor migratie van eindgebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part7.htm)