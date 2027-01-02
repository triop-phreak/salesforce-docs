---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 499e44936d63805b7efdd31d3c25450d872c7fafeb444735d57bb4e6170be8cd
title: AnalyticsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-analyticssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-analyticssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84669983f9114b58cf8898daabccd3389ef27b018791e8864741918804a3c721
products:
  - Salesforce Platform
---

# AnalyticsSettings

Represents Analytics settings in Salesforce. CRM Analytics lets you explore all your data quickly and easily by providing AI-powered advanced Analytics right inside Salesforce. Manage your datasets, query data with Salesforce Analytics Query Language (SAQL), and customize dashboards. You can use these settings to configure which Analytics features are available to users in your organization.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AnalyticsSettings values are stored in the `Analytics.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 46.0.

## Special Access Rules

The AnalyticsSettings metadata type is accessible in all organizations. The fields that pertain to Reports and Dashboards are available in all organizations. Fields that pertain to CRM Analytics, Data 360 Reports and Dashboards, Tableau, and Tableau Next are only available in orgnizations with CRM Analytics, Data 360, Tableau, and Tableau Next licenses and enablement.

## Fields

### alwaysGenPreviews

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether Analytics asset previews are generated (`true`) or not (`false`).

### analyticsAdoptionMetadata

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether Adoption Analytics metadata collection can be installed via a dataflow in Salesforce (`true`) or not (`false`).

### analyticsCalendarApp

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 50.0.
- **Description:** Indicates whether the Analytics Calendar app for Industry templates can be installed in Salesforce (`true`) or not (`false`). Available in API version 49.0.

### autoInstallApps

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether CRM Analytics apps can be auto-installed in Salesforce (`true`) or not (`false`).

### bundleCachingOptOut

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether the default CRM Analytics dashboard bundle caching behavior is disabled (`true`) or enabled (`false`).

### canAccessAnalyticsViaAPI

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether Analytics assets can be accessed via the Analytics REST API in Salesforce (`true`) or not (`false`).

### canAnnotateDashboards

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the Analytics dashboards Chatter annotation feature is enabled in Salesforce (`true`) or not (`false`).

### canEnableBYOMZeroDayScoring

- **Type:** boolean
- **Required:** No
- **Version:** Available in API version 54.0 to 56.0.

Removed in API version 57.0.
- **Description:** Indicates whether zero day scoring on user uploaded Einstein Discover model is enabled in Salesforce (`true`) or not (`false`).

### canEnableLiveMetrics

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 50.0.
- **Description:** Indicates whether the Data Discovery live model metrics calculation feature is enabled in Salesforce (`true`) or not (`false`). Available in API version 48.0 and 49.0.

### canEnableSavedView

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the saved view feature for Analytics dashboards is enabled in Salesforce (`true`) or not (`false`).

### canExploreDataConversationally

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether Analytics data can be explored via NLQ (`true`) rather than using strict SAQL statements (`false`). For example, "Show me all accounts that are closed won".

### canShareAppsWithCommunities

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether Analytics apps can be shared with Experience Builder sites and their users, outside of the standard Analytics Studio experience (`true`) or not (`false`).

### canSubscribeDashboardWidgets

- **Type:** boolean
- **Required:** No
- **Version:** Available in API version 47.0 to 50.0.

Removed in API version 51.0.
- **Description:** Indicates whether a user can subscribe to Analytics dashboard widgets in Salesforce (`true`) or not (`false`).

### canViewThumbnailAssets

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the thumbnail representations of Analytics lenses and dashboards are viewable (`true`) or not (`false`).

### cdpQueryCachingOptIn

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether caching is enabled for direct queries to Data 360 (`true`) or not (`false`).

### concurrencyLimitSharing

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether the concurrency limits of Data Prep dataflows and recipes can be shared (`true`) or not (`false`).

### disableIncrementalDatasetCreation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether incremental dataset optimization is disabled (`true`) or not (`false`).

### enableAiSentimentInDcrPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether AI sentiment analysis is enabled for Data 360 reports (`true`) or not (`false`).

### enableAmazonRedshiftOutputConnector

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether the Amazon Redshift Output connector is enabled in Salesforce (`true`) or not (`false`).

### enableAnalyticsEncryption

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether encryption is enabled for Analytics in Salesforce (`true`) or not (`false`).

### enableAnalyticsSharingEnable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether the Analytics sharing is enabled in Salesforce (`true`) or not (`false`).

### enableAnalyzeInTableauNext

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the Analyze in Tableau Next feature is enabled in Data 360 reports (`true`) or not (`false`).

### enableAutoCompleteCombo

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether using auto-complete when choosing reports and dashboards is enabled in Salesforce (`true`) or not (`false`).

### enableAutonomousExperience

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Ask Salesforce for Data is enabled in Salesforce (`true`) or not (`false`). Available as Beta in API version 54.0 and later.

### enableAzureDLGen2OutputConnector

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether the Azure DL Gen2 output connector is enabled in Salesforce (`true`) or not (`false`).

### enableC360GlobalProfileData

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether the Customer 360 data validation dashboard connector is enabled in Salesforce (`true`) or not (`false`).

### enableCdpBetaConnectors

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether beta Data 360 connectors are enabled for Tableau Next (`true`) or not (`false`).

### enableCioHistoryReportingPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether CIO history reporting is enabled for Data 360 reports (`true`) or not (`false`).

### enableCreateLegacyDataflows

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Indicates whether access to creating dataflows is available in Salesforce (`true`) or not (`false`).

### enableCrmaDataCloudIntegration

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether platform integration between CRM Analytics and Data 360 is enabled (`true`) or not (`false`).

### enableCrmaSubsForExpCloud

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether CRM Analtyics subscriptions are available in Experience Cloud (`true`) or not (`false`).

### enableCrossCloudCsi

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether cross-cloud calculated insights (CSI) are enabled for Data 360 reports and Tableau Next (`true`) or not (`false`).

### enableCrtSetupLightningUiPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether the enhanced custom report type setup pages is enabled in Salesforce (`true`) or not (`false`).

### enableCurrencySupportInDCRPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether currency fields are enabled for Data 360 reports (`true`) or not (`false`).

### enableDashboardChangeOwnerPref

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 60.0.
- **Description:** Indicates whether changing ownership of Lightning Experience dashboards from one owner to another owner is enabled in Salesforce (`true`) or not (`false`). Available in API version 59.0.

### enableDashboardCmpRefreshPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Lightning Experience dashboard component refresh is enabled in Salesforce (`true`) or not (`false`). Available in API version 64.0. Removed in API 65.0.

### enableDashboardComponentSnapshot

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether posting dashboard component snapshots to feeds that are visible to all users is enabled in Salesforce (`true`) or not (`false`).

### enableDashboardFlexiTable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether access is enabled to flexible dashboard tables for all users in Salesforce (`true`) or not (`false`).

### enableDashboardSubOrgEmailPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether the unique org email for Lightning Experience dashboard subscriptions is enabled (`true`) or not (`false`).

### enableDashboardToPDFEnable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether a dashboard can be exported to a PDF in Salesforce (`true`) or not (`false`).

### enableDataBlending

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 50.0.
- **Description:** Indicates whether the Analytics Explorer data blending feature is available in Salesforce (`true`) or not (`false`). Available in API version 48.0 and 49.0.

### enableDataCloudReportingPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether Data 360 reporting with the analytics query engine is enabled (`true`) or not (`false`).

### enableDimensionalHierarchyInDCRPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether dimenional hierarchy is enabled for Data 360 reports (`true`) or not (`false`).

### enableEasySetupAI

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Easy Setup AI experience is enabled for Tableau Next (`true`) or not (`false`).

### enableEmailReportsToPortalUsers

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether this org allows Classic reports and dashboards to be sent to Portal Users (`true`) or not (`false`).

### enableExploreInTableau

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether the Explore in Tableau feature is enabled for Salesforce analytics features (`true`) or not (`false`).

### enableFirebirdEditor

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether the Firebird editor is available in Salesforce (`true`) or not (`false`).

### enableFloatingReportHeaders

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether report results display floating headers when scrolling (`true`) or not (`false`).

### enableHeadlessBrowserServiceTOS

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the terms of service for the Analytics headless browser service are available in Salesforce (`true`) or not (`false`).

### enableIncludeDisclaimerMessage

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether confidental data disclaimers are included with analytics assets (`true`) or not (`false`).

### enableIncrementalUpsert

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Indicates whether the incremental upsert operation is enabled for CRM Analytics recipe output nodes (`true`) or not (`false`).

### enableInsights

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether CRM Analytics is enabled in Salesforce (`true`) or not (`false`).

### enableInsightsHCMode

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether CRM Analytics for Public Cloud is enabled in Salesforce (`true`) or not (`false`).

### enableJoinedReportInDcrPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether joined reports are enabled for Data 360 reports (`true`) or not (`false`).

### enableLightningDashboardLWRPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Lightning Web Runtime (LWR) is enabled for Lightning Experience dashboards (`true`) or not (`false`).

### enableLightningReportBuilder

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the Lightning Report Builder feature can be enabled or disabled on the Setup page in Salesforce (`true`) or not (`false`).

### enableLightningReportLWRPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Lightning Web Runtime (LWR) is enabled for Lightning Experience reports (`true`) or not (`false`).

### enableLotusNotesImages

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the use of Lotus Notes-friendly images in dashboards and report emails is available in Salesforce (`true`) or not (`false`).

### enableLwcInDashboards

- **Type:** boolean
- **Required:** No
- **Version:** Removed for GA in API version 54.0.
- **Description:** Indicates whether Lightning Web Components are enabled for use in CRM Analytics Dashboards (`true`) or not (`false`). Available as Beta in API version 53.0.

### enableMassEnableReportBuilder

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the Report Builder is available in Salesforce (`true`), overriding profile level settings, or not (`false`).

### enableMDW

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether the metadata warehouse (MDW) is enabled for semantic authoring in Salesforce Analytics (`true`) or not (`false`).

### enableNativeTableauLWC

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether native Tableau Lightning Web Components are enabled in Salesforce (`true`) or not (`false`).

### enableNewChartsEngine

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the New Charts Engine for reports and dashboards is available in Salesforce (`true`) or not (`false`).

### enableNullDimension

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether null values are supported as a grouping key value in a SAQL query in Salesforce (`true`) or not (`false`).

### enableOrgCanSeeLivePreviews

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Indicates whether admins can enable live previews of data in Salesforce (`true`) or not (`false`).

### enableOrgCanViewTableau

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Indicates whether admins can enable Tableau dashboards in Salesforce (`true`) or not (`false`).

### enableOrgCanViewThumbnailForOA

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Indicates whether admins can enable thumbnails for Lightning Experience reports and dashboards in Salesforce (`true`) or not (`false`).

### enableOrgHasMobileOfflineEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether admins can enable mobile offline access in Salesforce (`true`) or not (`false`).

### enableOrgHasWatchlistEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether admins can turn on watchlists for assets in Salesforce (`true`) or not (`false`).

### enableOrgHierarchy

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the org hierarchy feature is enabled for Tableau Next (`true`) or not (`false`).

### enableOrgHierarchyInDcrPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether org hierarchy is enabled for Data 360 reports (`true`) or not (`false`).

### enableOrgWideEmailNotification

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether a unique org email for CRM Analytics dashboard subscriptions and notifications is enabled (`true`) or not (`false`).

### enablePowerInsights

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 51.0.
- **Description:** Indicates whether admins can turn on Power Insights for this org (`true`) or not (`false`).

### enablePredictFunction

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the creating Predict Caluculated Fields is enabled for semantic authoring in Salesforce Analytics (`true`) or not (`false`).

### enablePupparazziForNotifications

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the CRM Analytics Hyperforce headless browser service is enabled (`true`) or not (`false`). Available in API version 66.0 and above.

### enableQueryLiveConnectors

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether querying live connectors is available in Salesforce (`true`) or not (`false`).

### enableRecommendedReportTypePref

- **Type:** boolean
- **Required:** No
- **Version:** Available in API version 54.0 to 56.0.

Removed in API version 57.0.
- **Description:** Indicates whether recommended report types for Lightning Reports are available in Salesforce (`true`) or not (`false`).

### enableRemoteHomeOrgOps

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether remote home org operations are enabled for the App Template Framework in Salesforce (`true`) or not (`false`).

### enableRemoveFooterForRepDisplay

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the default disclaimer for the report run page and printable view page is removed (`true`) or not (`false`) in Salesforce.

### enableRemoveFooterFromRepExp

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the default footer from the exported (csv/excel) report is removed (`true`) or not (`false`) in Salesforce.

### enableReportCdnPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether the content delivery network (CDN) feature in Lightning Experience Reports is available in Salesforce (`true`) or not (`false`).

### enableReportCrtAutoAddPref

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 52.0.
- **Description:** Indicates whether the feature to automatically add new fields to relevant custom Lightning Experience report types when they’re created is available in Salesforce (`true`) or not (`false`). Available in API version 50.0 and 51.0.

### enableReportCustomTextExportPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Indicates whether the export of custom text in Lightning Experience Reports is available in Salesforce (`true`) or not (`false`).

### enableReportEscapeCharsPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether the sanitization of malicious characters in CSV exports to prevent formula injection feature in Lightning Experience Reports is available in Salesforce (`true`) or not (`false`).

### enableReportFieldToFieldPref

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 48.0.
- **Description:** Indicates whether the field-to-field filters feature in Lightning Experience Reports is available in Salesforce (`true`) or not (`false`). Available in API version 47.0.

### enableReportHideXlsExportPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether the XLS export feature for Lightning Experience Reports is visible in Salesforce (`true`) or not (`false`).

**note:** To manage this setting, users must have the Export Reports user permission.

### enableReportingOnSDMPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether reporting on Data 360 semantic models (SDM) is enabled (`true`) or not (`false`).

### enableReportInlineEditPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the inline editing feature for Lightning Experience Reports is available in Salesforce (`true`) or not (`false`).

### enableReportInterfacePref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Indicates whether interfaces on Data 360 reports during packaging are enabled (`true`) or not (`false`).

### enableReportNotificationsEnable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether the notification feature for Lightning Experience Reports is available in Salesforce (`true`) or not (`false`).

### enableReportRecordPreviewOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the report record preview feature is enabled for Data 360 reports (`true`) or not (`false`).

### enableReportSubOrgEmailPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether the unique org email for Lightning Experience Report subscriptions is enabled (`true`) or not (`false`).

### enableReportTypeSearchPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether report type search is enabled for Data 360 reports (`true`) or not (`false`).

### enableReportUniqueRowCountPref

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 48.0.
- **Description:** Indicates whether the unique row count aggregate feature in Lightning Experience Reports is available in Salesforce (`true`) or not (`false`). Available in API version 47.0.

### enableRequestPrioritySchdl

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether priority-based dataflow request scheduling is available in Salesforce (`true`) or not (`false`).

### enableS1AnalyticsEclairEnable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether EclairNG charts can be enabled for S1 Mobile Analytics in Salesforce (`true`) or not (`false`).

### enableS3OutputConnector

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether the S3 output data connector is available in Salesforce (`true`) or not (`false`).

### enableSalesforceOutputConnector

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether the Salesforce output data connector is available in Salesforce (`true`) or not (`false`).

### enableSecureImageSharing

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether secure image sharing and downloading is enabled in Salesforce (`true`) or not (`false`).

### enableSemanticAuthoringAI

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether semantic authoring AI is enabled for Salesforce Analytics (`true`) or not (`false`).

### enableSFXJoinedReportsEnable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the Lightning Experience joined report feature can be enabled or disabled on the Setup page in Salesforce (`true`) or not (`false`).

### enableShowHighContrastChart

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether high-contrast charts are enabled for Tableau Next dashboards (`true`) or not (`false`).

### enableSmartDataDiscovery

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 51.0.
- **Description:** Indicates whether the org admin can enable Einstein Discovery in Salesforce (`true`) or not (`false`). Available in API version 49.0 and 50.0.

### enableSnowflakeOutputConnector

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether the Snowflake output data connector is available in Salesforce (`true`) or not (`false`).

### enableSqlDataset

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 53.0.
- **Description:** Indicates whether SQL datasets are available in Salesforce (`true`) or not (`false`). Available in API version 52.0.

### enableSqlLiveDataset

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 53.0.
- **Description:** Indicates whether SQL live datasets are available in Salesforce (`true`) or not (`false`). Available in API version 51.0 and 52.0.

### enableSummaryFilterOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether Lightning Experience Report summary filters are enabled (`true`) or not (`false`).

### enableTableauAdoptionInsights

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Admin Adoption Insights is enabled (`true`) or not (`false`).

### enableTableauAgent

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Agent is enabled in Agentforce (`true`) or not (`false`).

### enableTableauAgentAnalyzeData

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the standard Tableau Agent Data Analysis topic and Analyze Data action are enabled in Agentforce (`true`) or not (`false`).

### enableTableauAgentBeacon

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Agent Beacon, which generates analytical insights that surface relevant business findings and recommendations proactively, is enabled in Agentforce (`true`) or not (`false`).

### enableTableauAgentCreateAlert

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the standard Tableau Agent Data Alert Management topic and Create Data Alert action are enabled in Agentforce (`true`) or not (`false`).

### enableTableauAgentDataExploration

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Agent Data Connection and Analytics Creation are enabled in Agentforce (`true`) or not (`false`).

### enableTableauAgentDataPro

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the standard Tableau Agent Semantic Model Curation topic and Create Calculated Field actions are enabled in Agentforce (`true`) or not (`false`).

### enableTableauAgentDescriptionGeneration

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Agent Description Generation action is enabled in Agentforce (`true`) or not (`false`).

### enableTableauAgenticTransforms

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Agent agentic transforms are enabled in Agentforce (`true`) or not (`false`).

### enableTableauAnalyticsFeedbackStreaming

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Agent analytics feedback streaming is enabled (`true`) or not (`false`).

### enableTableauAnalyticsInteractions

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Agent analytics interactions testing center is enabled (`true`) or not (`false`).

### enableTableauAnnotations

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau annotations are enabled for Slack (`true`) or not (`false`).

### enableTableauAssetCompareUseLlm

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau asset comparison API uses LLM-powered comparison (`true`) or the deterministic engine (`false`).

### enableTableauAssetThumbnail

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next asset thumbnails are enabled (`true`) or not (`false`).

### enableTableauAudit

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next auditing is enabled (`true`) or not (`false`).

### enableTableauClientMonitor

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Next client monitor is enabled (`true`) or not (`false`).

### enableTableauConciergeV2

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next Concierge V2 is enabled (`true`) or not (`false`).

### enableTableauEnhancedVisualizationAuthoring

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether beta features for Tableau Next visualization authoring are enabled (`true`) or not (`false`).

### enableTableauExternalDataExploration

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next external data exploration is enabled (`true`) or not (`false`).

### enableTableauFollowing

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Next following feature is enabled (`true`) or not (`false`).

### enableTableauGenerateVisualization

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Agent generate visualization feature is enabled in Agentforce (`true`) or not (`false`).

### enableTableauHyperOutputConnector

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether the Tableau hyper output data connector is available in Salesforce (`true`) or not (`false`).

### enableTableauMaps

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next maps are enabled (`true`) or not (`false`).

### enableTableauMISummary

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Next metrics insights (MI) summary is enabled (`true`) or not (`false`).

### enableTableauPersonalOrg

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next personal orgs are enabled (`true`) or not (`false`).

### enableTableauPersonalOrgSfSupport

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Salesforce support login as SysAmdin is enabled for Tableau Next personal orgs (`true`) or not (`false`).

### enableTableauPlatform

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Next platform is enabled (`true`) or not (`false`).

### enableTableauPrivateMarketplaceConsumeFlow

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next marketplace is enabled (`true`) or not (`false`).

### enableTableauPrivateMarketplaceMetricConsumeFlow

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next marketplace metric templates are enabled (`true`) or not (`false`).

### enableTableauPrivateMarketplaceTemplateBuilderFlow

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Next marketplace template builder is enabled (`true`) or not (`false`).

### enableTableauSdmAiOptimization

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau semantic model (SDM) AI optimization is enabled (`true`) or not (`false`).

### enableTableauSeamlessAuth

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Tableau Next configuration for token-based authentication is enabled (`true`) or not (`false`).

### enableTableauSlackApp

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Next Slack app is enabled (`true`) or not (`false`).

### enableTableauSlackCollab

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Next integration for Slack is enabled (`true`) or not (`false`).

### enableTableauTemplateBldr

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether the Tableau Next template builder is enabled (`true`) or not (`false`).

### enableTNAppAutoInstall

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether Tableau Next templated apps can be auto-installed in Salesforce (`true`) or not (`false`).

### enableTNAppAutoUpdate

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether Tableau Next templated apps are automatically updated in Salesforce (`true`) or not (`false`).

### enableUseOldChartsLookAndFeel

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether this org allows the old charts look and feel for Lightning Experience reports and dashboards (`true`) or not (`false`).

### enableWaveAssetsNewDateVersion

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether the new date version for timezone support in Analytics assets is enabled in Salesforce (`true`) or not (`false`).

### enableWaveCustomFiscal

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether custom fiscal year is enabled for Analytics in Salesforce (`true`) or not (`false`). When enabled, custom fiscal year lets admins import custom fiscal year definitions from Salesforce to Analytics.

### enableWaveIframeDashboard

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Indicates whether using legacy iframe embedding instead of LWC for CRM Analytics dashboards is enabled (`true`) or not (`false`).

### enableWaveIndexMVDim

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether multivalve dimension indexing is enabled in Salesforce (`true`) or not (`false`).

### enableWaveIndexMVDimV2

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Indicates whether version 2 multivalve dimension indexing is enabled in Salesforce (`true`) or not (`false`).

### enableWaveLwcDashboards

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 57.0.
- **Description:** Indicates whether embedded Analytics dashboards are rendered in Lightning Experience using a Lightning Web Component (`true`) or the legacy Aura Component (`false`). Available in API version 55.0 and 56.0.

### enableWaveMultiCurrency

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether CRM Analytics multiple currencies is enabled (`true`) or not (`false`). (Beta)

### enableWaveRecordNavigation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether browser tab navigation for record actions from Analytics is enabled in Salesforce (`true`) or not (`false`).

### enableWaveReplication

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether replication (extract) for Salesforce objects is enabled in Salesforce (`true`) instead of SFDC Digest (`false`).

### enableWaveSharingInheritance

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether Analytics data can inherit sharing and security settings for their source object in Salesforce (`true`) or not (`false`).

### enableWaveSqlCFIndexing

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether indexing for custom fiscal dates in SQL queries is enabled in Salesforce (`true`) or not (`false`).

### enableWaveSqlInQueryApi

- **Type:** boolean
- **Required:** No
- **Version:** Removed for GA in API version 54.0.
- **Description:** Indicates whether SQL is enabled for CRM Analytics in the Query API in Salesforce (`true`) or not (`false`). Available as Beta in API version 53.0.

### enableWaveTemplate

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 51.0.
- **Description:** Indicates whether Analytics templates are enabled for this org (`true`) or not (`false`).

### enableWaveTrendedDatasetCleanup

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether this org allows automatic deletion of inactive trended datasets (`true`) or not (`false`).

### enableWriteToDataCloud

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether CRM Analytics recipe output to Data 360 is enabled (`true`) or not (`false`). (Beta)

### etlOrchestrationPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether Data Prep recipe orchestration is enabled (`true`) or not (`false`). (Beta)

### incrementalUpsertEnabled

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 68.0.
- **Description:** Indicates whether the incremental upsert operation is enabled for CRM Analytics recipe output nodes (`true`) or not (`false`). Available in API version 66.0.

### inheritSharingForNonOpptyObjects

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 50.0.
- **Description:** Indicates whether medium visibility support for Analytics sharing inheritance for all Salesforce objects besides the Opportunity object is available in Salesforce (`true`) or not (`false`). Available in API version 48.0 and 49.0.

### inheritSharingForOpptyObject

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 50.0.
- **Description:** Indicates whether medium visibility support for Analytics sharing inheritance for the Opportunity object is available in Salesforce (`true`) or not (`false`). Available in API version 48.0 and 49.0.

### isDiscoveryOptimizationEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether Einstein Discovery optimization is enabled (`true`) or not (`false`). (Beta)

### isHighVolumePushbackEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether Einstein Discovery high volume push back is enabled in Salesforce (`true`) or not (`false`).

### maxHoursAppInProgress

- **Type:** int
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The maximum number of hours an embedded application can have the status `InProgress` before it’s canceled.

### queryCachingOptOut

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether the option to cache query results is enabled (`true`) or not (`false`).

### recipeDirectDataPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the option to enable Data Prep recipe direct data loading is available (`true`) or not (`false`).

### recipeFiscalPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the option to enable Data Prep recipe custom fiscal settings is available (`true`) or not (`false`).

### recipePreCachingOptOut

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the option to disable Data Prep recipe pre-step caching is available (`true`) or not (`false`).

### recipeScheduleExportPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether exporting schedules for CRM Analytics recipes is enabled (`true`) or not (`false`).

### recipeStagedDataPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether staged data for Data Prep recipes is available in Salesforce (`true`) or not (`false`).

### replaceBlankMeasuresWithNulls

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether null values are supported in measures (`true`) or not (`false`). If enabled (`true`), the implicit default value for blank measures is null.

### setWaveIsYearEndFiscalYear

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether the Analytics year end is the fiscal year end (`true`) or not (`false`). This preference is only applicable when `enableWaveCustomFiscal` is `true`. If `false`, the fiscal year end is the calendar year end.

### sonicEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether the Sonic feature is available in Salesforce (`true`) or not (`false`).

### turnOnTimeZones

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether the timezone feature is available in Salesforce (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of the Analytics.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<AnalyticsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableWaveTemplate>true</enableWaveTemplate>
    <enableInsights>true</enableInsights>
    <canAccessAnalyticsViaAPI>true</canAccessAnalyticsViaAPI>
</AnalyticsSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the Analytics settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>Analytics</members>
 <name>Settings</name>
 </types>
 <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

