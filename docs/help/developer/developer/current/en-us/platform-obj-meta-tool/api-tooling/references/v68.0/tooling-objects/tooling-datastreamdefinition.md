---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10421dabb6dcfd10998ddd9c61bf043731624d841086cea501891855a8cee402
title: DataStreamDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-datastreamdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-datastreamdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b7fba393eaab6fc67318036965024b7ea23cd913c981db40b716fd48c58561f
products:
  - Salesforce Platform
---
# DataStreamDefinition

## Version

Introduced in API version 50.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AreHeadersIncludedInFile

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### BulkIngest

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### CreationType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Possible values:**
  - **Standard** — Standard
  - **Custom** — Custom
  - **System** — System
  - **Derived** — Derived
  - **Bridge** — Bridge
  - **Curated** — Curated
  - **Segment_Membership** — Segment Membership
  - **Calculated_Insight** — Calculated Insight
  - **Ml_Prediction** — Ml Prediction
  - **Activation_Audience** — Activation Audience
  - **CG_Audience** — CG_Audience
  - **Ad_Audience_Insights** — Ad Audience Insights
  - **Transform** — Transform
  - **ADG** — Data Graph
  - **External** — External
  - **Vector_Embedding** — Vector Embedding
  - **Chunk** — Chunk
  - **Directory_Table** — Directory Table
  - **Semantic** — Semantic
  - **Problem_Records** — Problem Records
  - **Clean_Room** — Clean_Room
  - **Deletion_Records** — Deletion_Records
  - **Auxiliary** — Auxiliary

### DataConnectorId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DataConnector
- **Relationship type:** polymorphic
- **Refers to:** ExternalDataConnector, InternalDataConnector, MktDataConnection

### DataConnectorType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 57.0
- **Possible values:**
  - **ADP** — ADP
  - **AIPlatform** — AIPlatform Connector
  - **AwsAthena** — AWS Athena
  - **AwsRdsAuroraMySql** — AWS Aurora MySQL
  - **AwsRdsAuroraPostgres** — AWS Aurora PostgreSQL
  - **AwsDynamoDB** — AWS DynamoDB
  - **GLUE_IRC** — AWS Glue Data Catalog
  - **AwsRdsMariaDB** — AWS RDS MariaDB
  - **AwsRdsMySql** — AWS RDS MySQL
  - **AwsRdsOracle** — AWS RDS Oracle
  - **AwsRdsPostgres** — AWS RDS PostgreSQL
  - **AwsRdsSqlServer** — AWS RDS SQL Server
  - **act** — Act! CRM
  - **ActOn** — Act-On
  - **ActiveCampaign** — ActiveCampaign
  - **Acumatica** — Acumatica
  - **AdFormMI** — Adform MI
  - **AdobeAnalytics** — Adobe Analytics
  - **AdobeAnalytics2MI** — Adobe Analytics 2.0 for MI
  - **AdobeAnalyticsMI** — Adobe Analytics for MI
  - **AdobeCommerce** — Adobe Commerce
  - **uEkAem** — Adobe Experience Manager (AEM)
  - **AdobeMarketoEngage** — Adobe Marketo Engage
  - **Airtable** — Airtable
  - **AjnaKafka** — Ajna Kafka
  - **AmazonAdsMI** — Amazon Ads for MI
  - **AmazonDspEMI** — Amazon DSP for MI
  - **AwsKinesisDS** — Amazon Kinesis
  - **AmazonKafka** — Amazon MSK
  - **AmazonMarketingCloud** — Amazon Marketing Cloud
  - **AmazonMarketplace** — Amazon Marketplace
  - **REDSHIFT** — Amazon Redshift
  - **AwsS3** — Amazon S3
  - **AwsS3** — Amazon S3
  - **Cassandra** — Apache Cassandra
  - **ApacheCouchDB** — Apache CouchDB
  - **ApacheHBase** — Apache HBase
  - **ApacheHive** — Apache Hive
  - **ICEBERG** — Apache Iceberg
  - **ApacheImpala** — Apache Impala
  - **ApachePhoenix** — Apache Phoenix
  - **Asana** — Asana
  - **AzureAnalysisServices** — Azure Analysis Services
  - **AzureCosmosDB** — Azure Cosmos DB
  - **AzureMariaDB** — Azure MariaDB
  - **AzureMySql** — Azure MySQL
  - **AzurePostgres** — Azure PostgreSQL
  - **AzureSql** — Azure SQL Server
  - **AzureSynapse** — Azure Synapse
  - **SalesforceCommerceCloud** — B2C Commerce
  - **BigCommerce** — BigCommerce
  - **uEkBox** — Box
  - **BridgeFT** — BridgeFT, a field product
  - **CUBE** — CUBE
  - **CleanroomAwsS3** — Cleanroom S3 Connector
  - **CockroachDB** — CockroachDB
  - **Confluence** — Confluence Structured Data
  - **ConfluenceUnstructured** — Confluence Unstructured Data
  - **ConversationTranscripts** — Conversation Transcripts
  - **CreativeAssetsDownloader** — Creative Assets Downloader For MI
  - **CriteoMarketingMI** — Criteo Marketing for MI
  - **CriteoRetailMI** — Criteo Retail for MI
  - **CrowdStrikeFalcon** — CrowdStrike Falcon
  - **DataCleanRoomSnowflake** — Data Clean Room Snowflake Connector
  - **DataCloud** — Data Cloud
  - **CuratedEntity** — Data Cloud (Loyalty)
  - **DataCustomCode** — Data Custom Code Connector
  - **Databricks** — Databricks
  - **DATABRICKS_UNITY** — Databricks File Federation
  - **Demandbase** — Demandbase
  - **DigitSec** — DigitSec
  - **ECI** — ECI Connector
  - **ESO** — ESO Connector
  - **Elasticsearch** — Elasticsearch
  - **EnterpriseDB** — EnterpriseDB
  - **EpicorERP** — Epicor Kinetic
  - **ExternalPlatform** — External Platform
  - **Facebook** — Facebook
  - **FacebookPageInsightMI** — Facebook Page & Insight for MI
  - **FacebookPostInsightMI** — Facebook Posts Insights for MI
  - **UploadedFiles** — File Upload
  - **EdcMlModelBYOConnector** — Generic OAuth connector for EDC BYO MlModels
  - **uEkGitHub** — GitHub
  - **GlblConsentEventConnector** — Global Consent Events
  - **GoogleAdManager** — Google Ad Manager
  - **GoogleAdManagerMI** — Google Ad Manager for MI
  - **GoogleAds** — Google Ads
  - **CDataJdbcGoogleAnalytics** — Google Analytics
  - **GoogleAnalyticsEMI** — Google Analytics for MI
  - **BIGQUERY** — Google Big Query
  - **GoogleCampaignManager** — Google Campaign Manager
  - **GOOGLE_CLOUD_LAKEHOUSE** — Google Cloud Lakehouse
  - **GCS** — Google Cloud Storage
  - **GoogleCloudStorage** — Google Cloud Storage
  - **GoogleContacts** — Google Contacts
  - **GoogleDfaEMI** — Google DFA for MI
  - **GoogleDVMI** — Google Display & Video 360 For MI
  - **GoogleDV360** — Google Display and Video 360
  - **GoogleDrive** — Google Drive Structured Data
  - **GDriveUnstructured** — Google Drive Unstructured Data
  - **GoogleSearchAds360MI** — Google Search Ads 360 for MI
  - **GoogleSearchConsoleMI** — Google Search Console For MI
  - **GoogleSheet** — Google Sheets
  - **GoogleSpanner** — Google Spanner
  - **GraphQL** — GraphQL
  - **Greenplum** — Greenplum
  - **GreenplumNative** — Greenplum (Native)
  - **uEkGuru** — Guru
  - **uEkHelpJuice** — Helpjuice
  - **uEkHeretto** — Heretto
  - **HerokuPostgres** — Heroku PostgreSQL
  - **StreamingFlow** — High Scale Flow Streaming
  - **hubspot** — HubSpot
  - **IBMCloudObjectStorage** — IBM Cloud Object Storage
  - **Cloudant** — IBM Cloudant
  - **DB2** — IBM Db2
  - **Informix** — IBM Informix
  - **IBM_ICEBERG** — IBM watsonx.data
  - **uEkIxiasoft** — IXIASOFT
  - **IngestApi** — Ingestion API
  - **Instagram** — Instagram
  - **InstagramMI** — Instagram Business & Insight for MI
  - **Intercom** — Intercom
  - **Jira** — Jira
  - **uEkJira** — Jira
  - **JiraServiceDesk** — Jira Service Desk
  - **KakaoAdsMI** — Kakao Ads For MI
  - **LineAdsMI** — Line Ads for MI
  - **Linkedin** — LinkedIn
  - **LinkedinAds** — LinkedIn Ads
  - **LinkedInAdsSPActivation** — LinkedIn Ads Activation
  - **LinkedInAdsEMI** — LinkedIn Ads for MI
  - **LinkedInCompanyMI** — LinkedIn Company for MI
  - **LinkedInCapiSPActivation** — LinkedIn Conversions API Activation
  - **LinkedInSalesNavigator** — LinkedIn Sales Navigator
  - **LinkedInSalesNavigatorEgress** — LinkedIn Sales Navigator
  - **MciReportsMI** — MCI Reports for MI
  - **EMIMock** — MI Mock
  - **uEkMadcapFlare** — Madcap Flare
  - **Mailchimp** — Mailchimp
  - **SalesforceInteractionStudio** — Marketing Cloud Personalization
  - **MarketingDataConnector** — Marketing Data Connector
  - **FacebookAds** — Meta Ads
  - **MetaAdsSPActivation** — Meta Ads Activation
  - **FacebookConversion** — Meta Conversion API
  - **MetaCapiSPActivation** — Meta Conversions API Activation
  - **ExcelOnline** — Microsoft 365 Excel Online
  - **MicrosoftAds** — Microsoft Advertising
  - **BingAdsEMI** — Microsoft Advertising for MI
  - **AzureBlob** — Microsoft Azure Blob Storage
  - **MicrosoftDynamics365** — Microsoft Dynamics 365
  - **MicrosoftFabric** — Microsoft Fabric
  - **MSFABRIC_ONELAKE** — Microsoft Fabric OneLake
  - **MicrosoftOneDrive** — Microsoft OneDrive
  - **OneNoteUnstructured** — Microsoft OneNote Unstructured Connector
  - **MicrosoftPowerBiXmla** — Microsoft Power BI XMLA
  - **MicrosoftAnalysisServices** — Microsoft SQL Server Analysis Services
  - **MicrosoftSharePoint** — Microsoft SharePoint Structured Data
  - **SPUnstructuredDocument** — Microsoft SharePoint Unstructured Data (Documents)
  - **SPUnstructuredPageAsset** — Microsoft SharePoint Unstructured Data (Site Pages & Site Assets)
  - **MicrosoftTeams** — Microsoft Teams
  - **Monday** — Monday
  - **MongoDB** — MongoDB
  - **MuleSoftDirect** — MuleSoft Content
  - **Neo4j** — Neo4j
  - **OData** — OData
  - **Observability** — Observability
  - **Odoo** — Odoo
  - **Okta** — Okta
  - **OCI** — Omnichannel Inventory
  - **OracleEloqua** — Oracle Eloqua
  - **OracleFusionCloudFinancials** — Oracle Fusion Cloud Financials
  - **OracleFusionCloudHCM** — Oracle Fusion Cloud HCM
  - **OracleSCM** — Oracle Fusion Cloud SCM
  - **OracleNetSuite** — Oracle NetSuite
  - **OracleSalesCloud** — Oracle Sales Cloud
  - **OracleServiceCloud** — Oracle Service Cloud
  - **OutbrainMI** — Outbrain for MI
  - **PayPal** — PayPal
  - **Paylocity** — Paylocity
  - **Pinterest** — Pinterest
  - **PinterestAdsSPActivation** — Pinterest Ads Activation
  - **PinterestAdsEMI** — Pinterest Ads for MI
  - **PinterestCapiSPActivation** — Pinterest Conversions API Activation
  - **Pipedrive** — Pipedrive
  - **PlatformTraces** — Platform Traces
  - **RedditAdsMI** — Reddit Ads for MI
  - **Redis** — Redis
  - **AmazonS3** — S3 (Legacy)
  - **CatalogMdloConnection** — S3 ARN Extended Connector for Catalog MDLO Creation
  - **SybaseASE** — SAP ASE
  - **SAPConcur** — SAP Concur
  - **SAPHana** — SAP HANA
  - **SAPHybris** — SAP Hybris
  - **SybaseIQ** — SAP IQ
  - **SapSuccessFactors** — SAP SuccessFactors
  - **uEkGenericSftp** — SFTP Unstructured Data
  - **SalesforceArchive** — Salesforce Archive
  - **SalesforceArchiveFiles** — Salesforce Archive Files
  - **B2CE** — Salesforce B2C Commerce Intelligence
  - **SalesforceDotCom** — Salesforce CRM
  - **SalesforceDotCom** — Salesforce CRM
  - **SalesforceCommerceCloud** — Salesforce Commerce Cloud
  - **DATACLOUD** — Salesforce Data Cloud
  - **SalesforceMarketingCloud** — Salesforce Marketing Cloud
  - **SalesforceMarketingCloud** — Salesforce Marketing Cloud
  - **EventBusConnector** — Salesforce Platform Events
  - **Salesloft** — Salesloft
  - **SFTP** — Secure File Transfer (SFTP)
  - **SendGrid** — SendGrid
  - **servicenow** — ServiceNow
  - **ShipStation** — ShipStation
  - **Shopify** — Shopify
  - **SingleStore** — SingleStore
  - **Slack** — Slack Connector
  - **Smartsheet** — Smartsheet
  - **SnapchatAds** — Snapchat Ads
  - **SnapchatAdsSPActivation** — Snapchat Ads Activation
  - **SnapchatAdsEMI** — Snapchat Ads for MI
  - **SnapchatCapiSPActivation** — Snapchat Conversions API Activation
  - **SNOWFLAKE** — Snowflake
  - **SNOWFLAKE_POLARIS** — Snowflake File Federation
  - **SparkSQL** — Spark SQL
  - **Splunk** — Splunk
  - **Square** — Square
  - **Starburst** — Starburst Galaxy
  - **Streak** — Streak
  - **Stripe** — Stripe
  - **SugarCRM** — SugarCRM
  - **SuiteCRM** — SuiteCRM
  - **SurveyMonkey** — SurveyMonkey
  - **TPMDataConnector** — TPM Data Connector
  - **TaboolaEMI** — Taboola for MI
  - **TenantBillingUsageConnector** — Tenant Billing Usage
  - **TheTradeDeskEMI** — The Trade Desk for MI
  - **TigerGraph** — TigerGraph
  - **TikTokAdsSPActivation** — TikTok Ads Activation
  - **TikTokCapiSPActivation** — TikTok Conversions API Activation
  - **TiktokAdsEMI** — Tiktok Ads for MI
  - **Trello** — Trello
  - **uEkTridionDocs** — Tridion Docs
  - **Trino** — Trino
  - **Twilio** — Twilio
  - **UPLOAD** — Upload
  - **VeevaVault** — VeevaVault
  - **uEkWebsite** — Web Content (Crawler)
  - **uEkSitemap** — Web Content (Sitemap)
  - **StreamingApp** — Websites & Mobile Apps
  - **WooCommerce** — WooCommerce
  - **WordPress** — WordPress
  - **Workday** — Workday
  - **WORKDAY_ICEBERG** — Workday Data Connect
  - **WorkdayDirect** — Workday Direct
  - **TwitterAds** — X Ads
  - **XAdsEMI** — X Ads for MI
  - **XSocialMI** — X Social for MI
  - **uEkYoutube** — YouTube
  - **YoutubeAdsEMI** — YouTube Ads for MI
  - **YoutubeAnalytics** — YouTube Analytics
  - **YoutubeInsightsMI** — YouTube Insights for MI
  - **Zendesk** — Zendesk
  - **ZoomInfo** — ZoomInfo
  - **Zuora** — Zuora
  - **eBay** — eBay
  - **eBayAnalytics** — eBay Analytics

### DataExtensionIdentifier

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### DataExtractField

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### DataPlatDataSetBundleId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### DataPlatformDataSetItemName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### DataSourceId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Relationship name:** DataSource
- **Relationship type:** relationship
- **Refers to:** DataSource

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for the Data Stream Definition object.

### FileNameWildcard

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 50.0
- **Description:** The internal name of the object. White spaces and special characters are escaped for validity. The name must:
- Contain characters, letters, or the underscore (_) character
- Must start with a letter
- Can't end with an underscore
- Can't contain two consecutive underscore characters.
Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### InternalOrganizationId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** InternalOrganization
- **Relationship type:** relationship
- **Refers to:** InternalOrganization

### IsLimitedToNewFiles

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsMissingFileFailure

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the Data Stream Definition.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Label for the Data Stream Definition. In the UI, this field is MasterLabel.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 50.0
- **Description:** Data Stream Definition metadata. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### MktDataLakeObjectId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** MktDataLakeObject
- **Relationship type:** relationship
- **Refers to:** MktDataLakeObject

### MktDataTranObjectId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation.
The namespace prefix can have one of the following values:
- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

