---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b79586339b5ff4161a1adfa00104ae1dd98718a5d715dc09faefc3ee32351a4c
title: Scratch Org Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-def-file-config-values.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-def-file-config-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3d8df850edbf96da0d4c57df18b5770e63ec9fd597b7830a8a34274e5b68209
products:
  - Salesforce Platform
---

# Scratch Org Features

The scratch org definition file contains the configuration values that determine the shape of the scratch org. You can enable these supported add-on features in a scratch org.

**note:** Some scratch org features require a license or permissions in the Dev Hub org. If you can’t create the scratch org by just specifying the feature name in the scratch org definition file, see your Salesforce admin for assistance.

## Supported Features

Features aren’t case-sensitive. You can indicate them as all-caps, or as we define them here for readability. If a feature is followed by `VALUE`, you must specify a value as an incremental allocation or limit.

You can specify multiple feature values in a comma-delimited list in the scratch org definition file.

```nolang
"features": ["ServiceCloud", "API", "AuthorApex"],
```

- **[AccountInspection](#accountinspection)**


    Enables the Account Intelligence view. The Account Intelligence view is a consolidated dashboard showing account metrics, activities, and related opportunities and cases.

- **[AccountPlans](#accountplans)**


    Enables access to the Sales Account Plan features and objects, which give your sales teams a dedicated workplace to nurture and grow key accounts.

- **[AccountingSubledgerGrowthEdition](#accountingsubledgergrowthedition)**


    Provides three permission sets that enable access to Accounting Subledger Growth features.

- **[AccountingSubledgerStarterEdition](#accountingsubledgerstarteredition)**


    Provides three permission sets that enable access to Accounting Subledger Starter features.

- **[AccountingSubledgerUser](#accountingsubledgeruser)**


    Enables organization-wide access to Accounting Subledger Growth features when the package is installed.

- **[AddCustomApps\:VALUE](#addcustomappsvalue)**


    Increases the maximum number of custom apps allowed in an org. Indicate a value from 1–30.

- **[AddCustomObjects\:VALUE](#addcustomobjectsvalue)**


    Increases the maximum number of custom objects allowed in the org. Indicate a value from 1–30.

- **[AddCustomRelationships\:VALUE](#addcustomrelationshipsvalue)**


    Increases the maximum number of custom relationships allowed on an object. Indicate a value from 1–10.

- **[AddCustomTabs\:VALUE](#addcustomtabsvalue)**


    Increases the maximum number of custom tabs allowed in an org. Indicate a value from 1–30.

- **[AddDataComCRMRecordCredit\:VALUE](#adddatacomcrmrecordcreditvalue)**


    Increases record import credits assigned to a user in your scratch org. Indicate a value from 1–30.

- **[AddInsightsQueryLimit\:VALUE](#addinsightsquerylimitvalue)**


    Increases the size of your CRM Analytics query results. Indicate a value from 1–30 (multiplier is 10). Setting the quantity to 6 increases the query results to 60.

- **[AdditionalFieldHistory\:VALUE](#additionalfieldhistoryvalue)**


    Increases the number of fields you can track history for beyond the default, which is 20 fields. Indicate a value between 1–40.

- **[AdmissionsConnectUser](#admissionsconnectuser)**


    Enables the Admissions Connect components. Without this scratch org feature parameter, the custom Admissions Connect components render as blank.

- **[AdvisorLinkFeature](#advisorlinkfeature)**


    Enables the Student Success Hub components. Without this scratch org feature parameter, the custom Student Success Hub components render as blank.

- **[AdvisorLinkPathwaysFeature](#advisorlinkpathwaysfeature)**


    Enables the Pathways components. Without this scratch org feature parameter, the custom Pathways components render as blank.

- **[AgentforceVibesIDEForDE](#agentforcevibesideforde)**


    Enables Agentforce Vibes access specifically tailored for Developer Edition (DE) environments and IDE-based development workflows. This feature enables developers to build, test, and iterate on Agentforce-driven AI experiences directly within integrated development environment (IDE) tools in a designated scratch org.

- **[AgentforceVibesUnmeteredAccess](#agentforcevibesunmeteredaccess)**


    Provides unmetered access to Agentforce Vibes with included AI models for standard prompting and development workflows. Enables teams to build, iterate, and experiment with AI-assisted experiences without per-interaction credit consumption.

- **[AIAttribution](#aiattribution)**


    Provides access to Einstein Attribution for Marketing Cloud Account Engagement. Einstein Attribution uses AI modeling to dynamically assign attribution percentages to multiple campaign touchpoints.

- **[AllUserIdServiceAccess](#alluseridserviceaccess)**


    Enables all users to access all users’ information via the user ID service.

- **[AnalyticsAdminPerms](#analyticsadminperms)**


    Enables all permissions required to administer the CRM Analytics platform, including permissions to enable creating CRM Analytics templated apps and CRM Analytics Apps.

- **[AnalyticsAppEmbedded](#analyticsappembedded)**


    Provides one CRM Analytics Embedded App license for the CRM Analytics platform.

- **[ApexGuruCodeAnalyzer](#apexgurucodeanalyzer)**


    Enables ApexGuru's generative AI-powered runtime insights in Salesforce Code Analyzer, which delivers Apex code quality recommendations directly in developer IDEs.

- **[ApexIntegrationTests (Developer Preview)](#apexintegrationtests-developer-preview)**


    Enables you to run end-to-end Apex tests that make callouts to Agentforce and Data 360. Integration tests relax callout restrictions and transaction rollback semantics, so you can validate real service interactions and assert on actual side effects in your scratch org, without mock callouts.

- **[API](#api)**


    Even in the editions (Professional, Group) that don’t provide API access, REST API is enabled by default. Use this scratch org feature to access additional APIs (SOAP, Streaming, Bulk, Bulk 2.0).

- **[ArcGraphCommunity](#arcgraphcommunity)**


    Lets you add Actionable Relationship Center (ARC) components to Experience Cloud pages so your users can view ARC Relationship Graphs.

- **[Assessments](#assessments)**


    Enables dynamic Assessments features, which enables both Assessment Questions and Assessment Question Sets.

- **[AssetScheduling\:VALUE](#assetschedulingvalue)**


    Enables Asset Scheduling license. Asset Scheduling makes it easier to book rooms and equipments. Indicate a value between 1–10.

- **[AssociationEngine](#associationengine)**


    Enables the Association Engine, which automatically associates new accounts with the user’s current branch by creating branch unit customer records.

- **[AuthorApex](#authorapex)**


    Enables you to access and modify Apex code in a scratch org. Enabled by default in Enterprise and Developer Editions.

- **[B2BCommerce](#b2bcommerce)**


    Provides the B2B License. B2BCommerce enables business-to-business (B2B) commerce in your org. Create and update B2B stores. Create and manage buyer accounts. Sell products to other businesses.

- **[B2BLoyaltyManagement](#b2bloyaltymanagement)**


    Enables the B2B Loyalty Management license. Create loyalty programs and set up loyalty program-specific processes that allow you to recognize, rewards, and retain customers.

- **[B2CCommerceGMV](#b2ccommercegmv)**


    Provides the B2B2C Commerce License. B2B2C Commerce allows you to quickly stand up an ecommerce site to promote brands and sell products into multiple digital channels. You can create and update retail storefronts in your org, and create and manage person accounts.

- **[B2CLoyaltyManagement](#b2cloyaltymanagement)**


    Enables the Loyalty Management - Growth license. Create loyalty programs and set up loyalty program-specific processes that allow you to recognize, rewards, and retain customers.

- **[B2CLoyaltyManagementPlus](#b2cloyaltymanagementplus)**


    Enables the Loyalty Management - Advanced license. Create loyalty programs and set up loyalty program-specific processes that allow you to recognize, rewards, and retain customers.

- **[BatchManagement](#batchmanagement)**


    Enables the Batch Management license. Batch Management allows you to process a high volume of records in manageable batches.

- **[BenefitManagement](#benefitmanagement)**


    Enables the objects, features, and permissions for managing benefits programs, benefit disbursements, and benefit applicant tracking in Public Sector Solutions.

- **[BigObjectsBulkAPI](#bigobjectsbulkapi)**


    Enables the scratch org to use BigObjects in the Bulk API.

- **[BillingAdvanced](#billingadvanced)**


    Enables access to all the Billing features and objects that are available with the Revenue Cloud Billing license in the scratch org.

- **[Briefcase](#briefcase)**


    Enables the use of Briefcase Builder in a scratch org, which allows you to create offline briefcases that make selected records available for viewing offline.

- **[BudgetManagement](#budgetmanagement)**


    Gives users access to budget management features and objects. To enable budget management, add this feature to your scratch org definition file.

- **[BusinessRulesEngine](#businessrulesengine)**


    Enables Business Rules Engine, which enables both expression sets and lookup tables.

- **[BYOCCaaS](#byoccaas)**


    Enables you to set up and test a partner contact center that integrates with supported Contact Center as a Service (CCaaS) providers in your scratch org.

- **[BYOOTT](#byoott)**


    Enables you to set up and test a Bring Your Own Channel for Messaging channel that integrates with supported Messaging providers in your scratch org.

- **[CacheOnlyKeys](#cacheonlykeys)**


    Enables the cache-only keys service. This feature allows you to store your key material outside of Salesforce, and have the Cache-Only Key Service fetch your key on demand from a key service that you control.

- **[CalloutSizeMB\:VALUE](#calloutsizembvalue)**


    Increases the maximum size of an Apex callout. Indicate a value between 3–12.

- **[CampaignInfluence2](#campaigninfluence2)**


    Provides access to Customizable Campaign Influence for Sales Cloud and Marketing Cloud Account Engagement. Customizable Campaign Influence can auto-associate or allow manual creation of relationships among campaigns and opportunities to track attribution.

- **[CascadeDelete](#cascadedelete)**


    Provides lookup relationships with the same cascading delete functionality previously only available to master-detail relationships. To prevent records from being accidentally deleted, cascade-delete is disabled by default.

- **[CaseClassification](#caseclassification)**


    Enables Einstein Case Classification. Case Classification offers recommendations to your agents so they can select the best value. You can also automatically save the best recommendation and route the case to the right agent.

- **[CaseWrapUp](#casewrapup)**


    Enables Einstein Case Wrap-Up. To help agents complete cases quickly, Einstein Case Wrap-Up recommends case field values based on past chat transcripts.

- **[CGAnalytics](#cganalytics)**


    Enables the Consumer Goods Analytics org perm in scratch orgs.

- **[ChangeDataCapture](#changedatacapture)**


    Enables Change Data Capture, if the scratch org edition doesn't automatically enable it.

- **[Chatbot](#chatbot)**


    Enables deployment of Bot metadata into a scratch org, and allows you to create and edit bots.

- **[ChatterEmailFooterLogo](#chatteremailfooterlogo)**


    ChatterEmailFooterLogo allows you to use the Document ID of a logo image, which you can use to customize chatter emails.

- **[ChatterEmailFooterText](#chatteremailfootertext)**


    ChatterEmailFooterText allows you to use footer text in customized Chatter emails.

- **[ChatterEmailSenderName](#chatteremailsendername)**


    ChatterEmailSenderName allows you to customize the name that appears as the sender’s name in the email notification. For example, your company’s name.

- **[CleanEnergyProgramManagement](#cleanenergyprogrammanagement)**


    Enables Clean Energy Program Management capabilities in your scratch org. This feature provisions the licenses required for setting up, targeting, deploying, and managing clean energy, energy efficiency, and low-income programs. It includes Omnistudio, Business Rules Engine (BRE), Product Catalog Management, Action Plans, Program Management, Outcome Management, and platform access for the Program Management Console and Contractor Portal.

- **[CloneApplication](#cloneapplication)**


    CloneApplication allows you to clone an existing custom Lightning app and make required customizations to the new app. This way, you don’t have to start from scratch, especially when you want to create apps with simple variations.

- **[CMSMaxContType](#cmsmaxconttype)**


    Limits the number of distinct content types you can create within Salesforce CMS to 21.

- **[CMSMaxNodesPerContType](#cmsmaxnodesperconttype)**


    Limits the maximum number of child nodes (fields) you can create for a particular content type to 15.

- **[CMSUnlimitedUse](#cmsunlimiteduse)**


    Enables unlimited content records, content types, and bandwidth usage in Salesforce CMS.

- **[Communities](#communities)**


    Allows the org to create an Experience Cloud site. Experience Cloud uses the term Communities in its configuration. To use Communities, you must also include communitiesSettings \> enableNetworksEnabled in the settings section of your scratch org definition file.

- **[CompareReportsOrgPerm](#comparereportsorgperm)**


    Enables the org permission to allow for comparison of Lightning Reports.

- **[ConAppPluginExecuteAsUser](#conapppluginexecuteasuser)**


    Enables the pluginExecutionUser field in the ConnectedApp Metadata API object.

- **[ConcStreamingClients\:VALUE](#concstreamingclientsvalue)**


    Increases the maximum number of concurrent clients (subscribers) across all channels and for all event types for API version 36.0 and earlier. Indicate a value between 20–4,000.

- **[ConnectedAppCustomNotifSubscription](#connectedappcustomnotifsubscription)**


    Enables connected apps to subscribe to custom notification types, which are used to send custom desktop and mobile notifications.

- **[ConnectedAppToolingAPI](#connectedapptoolingapi)**


    Enables the use of connected apps with the Tooling API.

- **[ConsentEventStream](#consenteventstream)**


    Enables the Consent Event Stream permission for the org.

- **[ConsolePersistenceInterval\:VALUE](#consolepersistenceintervalvalue)**


    Increases how often console data is saved, in minutes. Indicate a value between 0–500. To disable auto save, set the value to 0.

- **[ContactsToMultipleAccounts](#contactstomultipleaccounts)**


    Enables the contacts to multiple accounts feature. This feature lets you relate a contact to two or more accounts.

- **[ContractApprovals](#contractapprovals)**


    Enables contract approvals, which allow you to track contracts through an approval process.

- **[ContractManagement](#contractmanagement)**


    Enables the Contract Lifecycle (CLM) Management features in the org.

- **[ContractMgmtInd](#contractmgmtind)**


    Enables the Contract Lifecycle Management (CLM) features for Industries.

- **[CoreCpq](#corecpq)**


    Enables read-write access to Revenue Cloud features and objects. To use Revenue Cloud, you must also include revenueManagementSettings \> enableCoreCPQ in the settings section of your scratch org definition file.

- **[CPQ](#cpq)**


    Enables the licensed features required to install the Salesforce CPQ managed package but doesn't install the package automatically.

- **[CustomerDataPlatform](#customerdataplatform)**


    Enables the CustomerDataPlatform license in scratch orgs.

- **[CustomerDataPlatformLite](#customerdataplatformlite)**


    Enables the Data Cloud license in scratch orgs. You must also include the CustomerDataPlatform feature and enableCustomerDataPlatform Metadata API setting in your scratch org definition.

- **[CustomerExperienceAnalytics](#customerexperienceanalytics)**


    Enables the Customer Lifecycle Analytics org perm in scratch orgs.

- **[CustomFieldDataTranslation](#customfielddatatranslation)**


    Enables translation of custom field data for Work Type Group, Service Territory, and Service Resource objects. You can enable data translation for custom fields with Text, Text Area, Text Area (Long), Text Area (Rich), and URL types.

- **[CustomNotificationType](#customnotificationtype)**


    Allows the org to create custom notification types, which are used to send custom desktop and mobile notifications.

- **[DataComDnbAccounts](#datacomdnbaccounts)**


    Provides a license to Data.com account features.

- **[DataComFullClean](#datacomfullclean)**


    Provides a license to Data.com cleaning features, and allows users to turn on auto fill clean settings for jobs.

- **[DataMaskUser](#datamaskuser)**


    Provides 30 Data Mask permission set licenses. This permission set enables access to an installed Salesforce Data Mask package.

- **[DataProcessingEngine](#dataprocessingengine)**


    Enables the Data Processing Engine license. Data Processing Engine helps transform data that's available in your Salesforce org and write back the transformation results as new or updated records.

- **[DebugApex](#debugapex)**


    Enables Apex Interactive Debugger. You can use it to debug Apex code by setting breakpoints and checkpoints, and inspecting your code to find bugs.

- **[DecisionTable](#decisiontable)**


    Enables Decision Table license. Decision tables read business rules and decide the outcome for records in your Salesforce org or for the values that you specify.

- **[DefaultWorkflowUser](#defaultworkflowuser)**


    Sets the scratch org admin as the default workflow user.

- **[DeferSharingCalc](#defersharingcalc)**


    Allows admins to suspend group membership and sharing rule calculations and to resume them later.

- **[DevelopmentWave](#developmentwave)**


    Enables CRM Analytics development in a scratch org. It assigns five platform licenses and five CRM Analytics platform licenses to the org, along with assigning the permission set license to the admin user. It also enables the CRM Analytics Templates and Einstein Discovery features.

- **[DeviceTrackingEnabled](#devicetrackingenabled)**


    Enables Device Tracking.

- **[DevOpsCenter](#devopscenter)**


    Enables DevOps Center in scratch orgs so that partners can create second-generation managed packages that extend or enhance the functionality in the DevOps Center application (base) package.

- **[DisableManageIdConfAPI](#disablemanageidconfapi)**


    Limits access to the LoginIP and ClientBrowser API objects to allow view or delete only.

- **[DisclosureFramework](#disclosureframework)**


    Provides the permission set licenses and permission sets required to configure Disclosure and Compliance Hub.

- **[Division](#division)**


    Turns on the Manage Divisions feature under Company Settings. Divisions let you segment your organization's data into logical sections, making searches, reports, and list views more meaningful to users. Divisions are useful for organizations with extremely large amounts of data.

- **[DocGen](#docgen)**


    Enables the Document Generation Feature in the Org.

- **[DocGenDesigner](#docgendesigner)**


    Enables the designers to create and configure document templates.

- **[DocGenInd](#docgenind)**


    Enables the Industry Document Generation features in the org.

- **[DocumentChecklist](#documentchecklist)**


    Enables Document Tracking and Approval features, and adds the Document Checklist permission set. Document tracking features let you define documents to upload and approve, which supports processes like loan applications or action plans.

- **[DocumentReaderPageLimit](#documentreaderpagelimit)**


    Limits the number of pages sent for data extraction to 5.

- **[DSARPortability](#dsarportability)**


    Enables an org to access the DSARPortability feature in Privacy Center. Also, provides one seat each of the PrivacyCenter and PrivacyCenterAddOn licenses.

- **[DurableClassicStreamingAPI](#durableclassicstreamingapi)**


    Enables Durable PushTopic Streaming API for API version 37.0 and later.

- **[DurableGenericStreamingAPI](#durablegenericstreamingapi)**


    Enables Durable Generic Streaming API for API version 37.0 and later.

- **[DynamicClientCreationLimit](#dynamicclientcreationlimit)**


    Allows the org to register up to 100 OAuth 2.0 connected apps through the dynamic client registration endpoint.

- **[EAndUAgentforce](#eanduagentforce)**


    Enables access to Energy & Utilities Agentforce features in your scratch org. This feature provisions the licenses required for AI-powered agent capabilities specific to the energy and utilities industry, including Einstein GPT Platform, Prompt Builder, Copilot, Field Generation, Formulas, Einstein for Service Innovations, Generative Services, Agentforce Service Agent, Agentforce Employee Agent, and Agentforce Field Service Timesheet capabilities.

- **[EAndUCoreSales](#eanducoresales)**


    Enables Energy & Utilities Core Sales features in your scratch org. This feature provisions the licenses required for core sales capabilities, including Revenue Lifecycle Management, CSV import, and Commerce configurations (B2B and B2C). Use this feature to develop and test sales workflows for energy and utilities companies on the Salesforce platform.

- **[EAndUCoreSelfServicePortal](#eanducoreselfserviceportal)**


    Enables the Energy & Utilities Core Self Service Portal capabilities in your scratch org. This is a comprehensive feature that provisions licenses required for the Salesforce platform-based self-service portal, including Omnistudio, Business Rules Engine (BRE), Product Catalog Management, Action Plans, Program Management, Service Excellence, Experience Cloud (Customer Community), and platform experience capabilities. It also includes platform licenses for Self Service Portal access, Agent Console access, and Programs features.

- **[EAndUCoreService](#eanducoreservice)**


    Enables Energy & Utilities Core Service capabilities in your scratch org. This feature provisions the licenses required for the EU Cloud core data model, service excellence, Omnistudio, Product Catalog Management, Knowledge, and the Agent Console platform access. Use this feature when you need the full core Energy & Utilities data model and service reps capabilities.

- **[EAndUCoreTimeSheetService](#eanducoretimesheetservice)**


    Enables Energy & Utilities Core Time Sheet Service capabilities in your scratch org. This feature provisions the licenses required for field service time sheet management, including Business Rules Engine (BRE), Field Service (with mobile, scheduling, and labor cost optimization), and Context Service capabilities. Use this feature to develop and test time sheet workflows for energy and utilities field service reps.

- **[EAndUDataKits](#eandudatakits)**


    Enables Energy & Utilities Data features in your scratch org. This feature provisions the licenses required for using Commodity Data Kits, including Data 360 (CDP) capabilities, Data Spaces, segments and activations, and additional data storage. Use this feature to connect, harmonize, and analyze customer energy use data for sales and service at scale.

- **[EAndUDigitalSales](#eandudigitalsales)**


    Enables the Energy & Utilities Digital Sales org permission in your scratch org. This feature provisions the sales add-on license required for Energy & Utilities digital sales capabilities, including guided selling flows and sales-specific configurations for energy and utilities companies.

- **[EAndUSelfServicePortal](#eanduselfserviceportal)**


    Enables the Energy & Utilities Self Service Portal org permission in your scratch org. This feature provisions the licenses required for building customer-facing self-service portals, including Omnistudio, Business Rules Engine (BRE), Product Catalog Management, Action Plans, Program Management, and Experience Cloud (Customer Community) capabilities. Use this feature to develop and test self-service digital experiences for energy and utilities customers.

- **[EAOutputConnectors](#eaoutputconnectors)**


    Enable CRM Analytics Output Connectors.

- **[EASyncOut](#easyncout)**


    Enable CRM Analytics SyncOut.

- **[EdPredictionM3Threshold](#edpredictionm3threshold)**


    Sets the number of records in the payload to 10, after which the Einstein Discovery prediction service uses M3.

- **[EdPredictionTimeout](#edpredictiontimeout)**


    Sets the maximum duration of a single Einstein Discovery prediction to 100 milliseconds.

- **[EdPredictionTimeoutBulk](#edpredictiontimeoutbulk)**


    Sets the maximum duration of a single Einstein Discovery prediction when it runs in bulk to 10 milliseconds.

- **[EdPredictionTimeoutByomBulk](#edpredictiontimeoutbyombulk)**


    Sets the maximum duration of a single Bring Your Own Model (BYOM) Einstein Discovery prediction to 100 milliseconds.

- **[EducationCloud: VALUE](#educationcloud-value)**


    Enables use of Education Cloud.

- **[Einstein1AIPlatform](#einstein1aiplatform)**


    Provides access to Einstein generative AI features such as Agentforce, Prompt Builder, Model Builder, and the Models API. To use generative AI features, you must also include einsteinGptSettings \> enableEinsteinGptPlatform in the settings section of your scratch org definition file.

- **[EinsteinAnalyticsPlus](#einsteinanalyticsplus)**


    Provides one CRM Analytics Plus license for the CRM Analytics platform.

- **[EinsteinArticleRecommendations](#einsteinarticlerecommendations)**


    Provides licenses for Einstein Article Recommendations. Einstein Article Recommendations uses data from past cases to identify Knowledge articles that are most likely to help your customer service agents address customer inquiries.

- **[EinsteinDocReader](#einsteindocreader)**


    Provides the license required to enable and use Intelligent Form Reader in a scratch org. Intelligent Form Reader uses optical character recognition to automatically extract data with Amazon Textract.

- **[EinsteinRecommendationBuilder](#einsteinrecommendationbuilder)**


    Provides a license to create recommendations with Einstein Recommendation Builder. Einstein Recommendation Builder lets you build custom AI recommendations.

- **[EinsteinSalesRepFdbk](#einsteinsalesrepfdbk)**


    Enables the Agentforce Sales Coach feature in an org. This scratch org feature also includes a large number of Einstein for Sales Generative AI features.

- **[EinsteinSearch](#einsteinsearch)**


    Provides the license required to use and enable Einstein Search features in a scratch org.

- **[EinsteinVisits](#einsteinvisits)**


    Enables Consumer Goods Cloud. With Consumer Goods cloud, transform the way you collaborate with your retail channel partners. Empower your sales managers to plan visits and analyze your business’s health across stores. Also, allow your field reps to track inventory, take orders, and capture visit details using the Retail Execution mobile app.

- **[EinsteinVisitsED](#einsteinvisitsed)**


    Enables Einstein Discovery, which can be used to get store visit recommendations. With Einstein Visits ED, you can create a visit frequency strategy that allows Einstein to provide optimal store visit recommendations.

- **[EmbeddedLoginForIE](#embeddedloginforie)**


    Provides JavaScript files that support Embedded Login in IE11.

- **[EmergencyManagement](#emergencymanagement)**


    Enables Emergency Management objects in your Energy & Utilities scratch org. This feature provisions the licenses required for emergency and incident management capabilities, including Field Service (with scheduling, dispatcher, and mobile), and incident management. Use this feature to develop and test emergency response workflows for energy and utilities companies.

- **[EmpPublishRateLimit\:VALUE](#emppublishratelimitvalue)**


    Increases the maximum number of standard-volume platform event notifications published per hour. Indicate a value between 1,000–10,000.

- **[EnablePRM](#enableprm)**


    Enables the partner relationship management permissions for the org.

- **[EnableManageIdConfUI](#enablemanageidconfui)**


    Enables access to the LoginIP and ClientBrowser API objects to verify a user's identity in the UI.

- **[Enablement](#enablement)**


    Enables features for creating, taking, and tracking sales programs with Enablement. Business operations experts and sales leaders identify the revenue outcomes they want sales reps to achieve, such as increased average deal sizes or shorter ramp times. Then, they create programs that help sales reps work towards those outcomes as part of their daily work.

- **[EnableSetPasswordInApi](#enablesetpasswordinapi)**


    Enables you to use `sf org generate password` to change a password without providing the old password.

- **[EncryptionStatisticsInterval\:VALUE](#encryptionstatisticsintervalvalue)**


    Defines the interval (in seconds) between encryption statistics gathering processes. The maximum value is 604,800 seconds (7 days). The default is once per 86,400 seconds (24 hours).

- **[EncryptionSyncInterval\:VALUE](#encryptionsyncintervalvalue)**


    Defines how frequently (in seconds) the org can synchronize data with the active key material. The default and maximum value is 604,800 seconds (7 days). To synchronize data more frequently, indicate a value, in seconds, equal to or larger than 0.

- **[EnergyAndUtilitiesCloud](#energyandutilitiescloud)**


    Enables the Energy & Utilities org permission in your scratch org. This feature provides the base Energy & Utilities capabilities, including the core service add-on license. Use this feature to develop and test Energy & Utilities solutions.

- **[Entitlements](#entitlements)**


    Enables entitlements. Entitlements are units of customer support in Salesforce, such as phone support or web support that represent terms in service agreements.

- **[ERMAnalytics](#ermanalytics)**


    Enables the ERM Analytics org perm in your scratch org.

- **[EventLogFile](#eventlogfile)**


    Enables API access to your org's event log files. The event log files contain information about your org’s operational events that you can use to analyze usage trends and user behavior.

- **[EntityTranslation](#entitytranslation)**


    Enables translation of field data for Work Type Group, Service Territory, and Service Resource objects.

- **[ExcludeSAMLSessionIndex](#excludesamlsessionindex)**


    Excludes Session Index in SAML sign-on (SSO) and single logout (SLO) flows.

- **[Explainability](#explainability)**


    Enables an org to use Decision Explainer features.

- **[ExpressionSetMaxExecPerHour](#expressionsetmaxexecperhour)**


    Enables an org to run a maximum of 500,000 expression sets per hour by using Connect REST API.

- **[ExternalIdentityLogin](#externalidentitylogin)**


    Allows the scratch org to use Salesforce Customer Identity features associated with your External Identity license.

- **[FieldAuditTrail](#fieldaudittrail)**


    Enables Field Audit Trail for the org and allows a total 60 tracked fields. By default, 20 fields are tracked for all orgs, and 40 more are tracked with Field Audit Trail.

- **[FieldService\:VALUE](#fieldservicevalue)**


    Provides the Field Service license. Indicate a value between 1–25.

- **[FieldServiceAppointmentAssistantUser\:VALUE](#fieldserviceappointmentassistantuservalue)**


    Adds the Field Service Appointment Assistant permission set license. Indicate a value between 1–25.

- **[FieldServiceDispatcherUser\:VALUE](#fieldservicedispatcheruservalue)**


    Adds the Field Service Dispatcher permission set license. Indicate a value between 1–25.

- **[FieldServiceLastMileUser\:VALUE](#fieldservicelastmileuservalue)**


    Adds the Field Service Last Mile permission set license. Indicate a value between 1–25.

- **[FieldServiceMobileExtension](#fieldservicemobileextension)**


    Adds the Field Service Mobile Extension permission set license.

- **[FieldServiceMobileUser\:VALUE](#fieldservicemobileuservalue)**


    Adds the Field Service Mobile permission set license. Indicate a value between 1–25.

- **[FieldServiceSchedulingUser\:VALUE](#fieldserviceschedulinguservalue)**


    Adds the Field Service Scheduling permission set license. Indicate a value between 1–25.

- **[FinanceLogging](#financelogging)**


    Adds Finance Logging objects to a scratch org. This feature is required for Finance Logging.

- **[FinancialServicesCommunityUser\:VALUE](#financialservicescommunityuservalue)**


    Adds the Financial Services Insurance Community permission set license, and enables access to Financial Services insurance community components and objects. Indicate a value between 1–10.

- **[FinancialServicesInsuranceUser](#financialservicesinsuranceuser)**


    Adds the Financial Services Insurance permission set license, and enables access to Financial Services insurance components and objects.

- **[FinancialServicesUser\:VALUE](#financialservicesuservalue)**


    Adds the Financial Services Cloud Standard permission set license. This permission set enables access to Lightning components and the standard version of Financial Services Cloud. Also provides access to the standard Salesforce objects and custom Financial Services Cloud objects. Indicate a value between 1–10.

- **[FlowSites](#flowsites)**


    Enables the use of flows in Salesforce Sites and customer portals.

- **[ForceComPlatform](#forcecomplatform)**


    Adds one Salesforce Platform user license.

- **[ForecastEnableCustomField](#forecastenablecustomfield)**


    Enables custom currency and customer number fields for use as measures in forecasts based on opportunities.

- **[FSCAlertFramework](#fscalertframework)**


    Makes Financial Services Cloud Record Alert entities accessible in the scratch org.

- **[FSCServiceProcess](#fscserviceprocess)**


    Enables the Service Process Studio feature of Financial Service Cloud. Provides 10 seats each of the IndustriesServiceExcellenceAddOn and FinancialServicesCloudStardardAddOn licenses. To enable the feature, you must also turn on the StandardServiceProcess setting in Setup and grant users the AccessToServiceProcess permission.

- **[Fundraising](#fundraising)**


    Gives users access to Nonprofit Cloud for Fundraising features and objects in Salesforce.

- **[GenericStreaming](#genericstreaming)**


    Enables Generic Streaming API for API version 36.0 and earlier.

- **[GenStreamingEventsPerDay\:VALUE](#genstreamingeventsperdayvalue)**


    Increases the maximum number of delivered event notifications within a 24-hour period, shared by all CometD clients, with generic streaming for API version 36.0 and earlier. Indicate a value between 10,000–50,000.

- **[Grantmaking](#grantmaking)**


    Gives users access to Grantmaking features and objects in Salesforce and Experience Cloud.

- **[GuidanceHubAllowed](#guidancehuballowed)**


    Enables the Guidance Center panel in Lightning Experience. The Guidance Center shows suggested and assigned content in the user’s flow of work. Suggested content is related to the app or page where the user is working. Assigned content includes guidance sets for Salesforce admins, links or Trailhead modules assigned to users with Learning Paths, and Enablement programs for sales reps.

- **[HealthCloudAddOn](#healthcloudaddon)**


    Enables use of Health Cloud.

- **[HealthCloudEOLOverride](#healthcloudeoloverride)**


    Salesforce retired the Health Cloud CandidatePatient object in Spring ‘22 to focus on the more robust Lead object. This scratch org feature allows you to override that retirement and access the object.

- **[HealthCloudForCmty](#healthcloudforcmty)**


    Enables use of Health Cloud for Experience Cloud Sites.

- **[HealthCloudMedicationReconciliation](#healthcloudmedicationreconciliation)**


    Allows Medication Management to support Medication Reconciliation.

- **[HealthCloudPNMAddOn](#healthcloudpnmaddon)**


    Enables use of Provider Network Management.

- **[HealthCloudUser](#healthclouduser)**


    This enables the scratch org to use the Health Cloud objects and features equivalent to the Health Cloud permission set license for one user.

- **[HighVelocitySales](#highvelocitysales)**


    Provides Sales Engagement licenses and enables Salesforce Inbox. Sales Engagement optimizes the inside sales process with a high-productivity workspace. Sales managers can create custom sales processes that guide reps through handling different types of prospects. And sales reps can rapidly handle prospects with a prioritized list and other productivity-boosting features. The Sales Engagement feature can be deployed in scratch orgs, but the settings for the feature can’t be updated through the scratch org definition file. Instead, configure settings directly in the Sales Engagement app.

- **[HighVolumePlatformEventAddOn](#highvolumeplatformeventaddon)**


    Increases the daily delivery allocation of high-volume platform events or change data capture events by 100,000 events. This scratch org feature simulates the purchase of an add-on. If the org has the `HighVolumePlatformEventAddOn`, the daily allocation is flexible and isn’t enforced strictly to allow for usage peaks.

- **[HLSAnalytics](#hlsanalytics)**


    Enables the HLS Analytics org perm in scratch orgs.

- **[HoursBetweenCoverageJob\:VALUE](#hoursbetweencoveragejobvalue)**


    The frequency in hours when the sharing inheritance coverage report can be run for an object. Indicate a value between 1–24.

- **[IdentityProvisioningFeatures](#identityprovisioningfeatures)**


    Enables use of Salesforce Identity User Provisioning.

- **[IgnoreQueryParamWhitelist](#ignorequeryparamwhitelist)**


    Ignores allowlisting rules for query parameter filter rules. If enabled, you can add any query parameter to the URL.

- **[IndustriesActionPlan](#industriesactionplan)**


    Provides a license for Action Plans. Action Plans allow you to define the tasks or document checklist items for completing a business process.

- **[IndustriesBranchManagement](#industriesbranchmanagement)**


    Branch Management lets branch managers and administrators track the work output of branches, employees, and customer segments in Financial Services Cloud.

- **[IndustriesCompliantDataSharing](#industriescompliantdatasharing)**


    Grants users access to participant management and advanced configuration for data sharing to improve compliance with regulations and company policies.

- **[IndustriesMfgAdvncdAccFrcs](#industriesmfgadvncdaccfrcs)**


    Enables Advanced Account Forecasting. With Advanced Account Forecasting, generate comprehensive, multi-horizon forecasts for sales, operations, inventory, service, and other aspects of your business. Tailor your forecasting configurations to your objectives to generate accurate, relevant forecasts.

- **[IndustriesMfgPartnerVisitMgmt](#industriesmfgpartnervisitmgmt)**


    Enables Partner Visit Management. Partner Visit Management helps sales managers in your company schedule visits to partner and distributor locations. Sales managers can use those visits to monitor performance, arrange for periodic check-ins, conduct trainings, upsell and cross-sell products, and follow up on sales agreement renewals and warranty expiration.

- **[IndustriesMfgProgram](#industriesmfgprogram)**


    Enables Program Based Business. With Program Based Business, program managers can manage the end-to-end lifecycle of a program where they derive forecasts based on their customers’ forecasts, transform these forecasts into business opportunities, and convert those opportunities into run-rate business. Program based business is common across multiple industries such as process, aerospace, defense, automotive, engineer-to-order, and make-to-order environments.

- **[IndustriesMfgRebates](#industriesmfgrebates)**


    Enables Rebate Management. Manage incentive programs, track rebate attainment, automate payouts, and gain insights into sales performance and program effectiveness.

- **[IndustriesMfgTargets](#industriesmfgtargets)**


    Enables Sales Agreements. With Sales Agreements, you can negotiate purchase and sale of products over a continued period. You can also get insights into products, prices, discounts, and quantities. And you can track your planned and actual quantities and revenues with real-time updates from orders and contracts.

- **[IndustriesManufacturingCmty](#industriesmanufacturingcmty)**


    Provides the Manufacturing Sales Agreement for the Community permission set license, which is intended for the usage of partner community users. It also provides access to the Manufacturing community template for admins users to create communities.

- **[IndustriesMfgAccountForecast](#industriesmfgaccountforecast)**


    Enables Account Forecast. With Account Forecast, you can generate forecasts for your accounts based on orders, opportunities, and sales agreements. You can also create formulas to calculate your forecasts per the requirements of your company.

- **[InsightsPlatform](#insightsplatform)**


    Enables the CRM Analytics Plus license for CRM Analytics.

- **[InsuranceCalculationUser](#insurancecalculationuser)**


    Enables the calculation feature of Insurance. Provides 10 seats each of the BRERuntimeAddOn and OmniStudioRuntime licenses. Also, provides one seat each of the OmniStudio and BREPlatformAccess licenses.

- **[InsuranceClaimMgmt](#insuranceclaimmgmt)**


    Enables claim management features. Provides one seat of the InsuranceClaimMgmtAddOn license.

- **[InsurancePolicyAdmin](#insurancepolicyadmin)**


    Enables policy administration features. Provides one seat of the InsurancePolicyAdministrationAddOn license.

- **[IntelligentDocumentReader](#intelligentdocumentreader)**


    Provides the license required to enable and use Intelligent Document Reader in a scratch org. Intelligent Document Reader uses optical character recognition to automatically extract data with Amazon Textract by using your AWS account.

- **[InvestigativeCaseManagement](#investigativecasemanagement)**


    Enables the objects, features, and permissions for managing investigative cases, including evidence management and case proceedings, in Public Sector Solutions.

- **[InvoiceManagement](#invoicemanagement)**


    Enables access to all the Billing features and objects that are available with the Revenue Cloud Advanced license in the scratch org.

- **[Interaction](#interaction)**


    Enables flows. A flow is the part of Salesforce Flow that collects data and performs actions in your Salesforce org or an external system. Salesforce Flow provides two types of flows: screen flows and autolaunched flows.

- **[InvocableActionExt](#invocableactionext)**


    Enables the use of InvocableActionExtension metadata to customize how Apex invocable action inputs appear in Flow Builder.

- **[IoT](#iot)**


    Enables IoT so the scratch org can consume platform events to perform business and service workflows using orchestrations and contexts.

- **[JigsawUser](#jigsawuser)**


    Provides one license to Jigsaw features.

- **[Knowledge](#knowledge)**


    Enables Salesforce Knowledge and gives your website visitors, clients, partners, and service agents the ultimate support tool. Create and manage a knowledge base with your company information, and securely share it when and where it's needed. Build a knowledge base of articles that can include information on process, like how to reset your product to its defaults, or frequently asked questions.

- **[LegacyLiveAgentRouting](#legacyliveagentrouting)**


    Enables legacy Live Agent routing for Chat. Use Live Agent routing to chat in Salesforce Classic. Chats in Lightning Experience must be routed using Omni-Channel.

- **[LifeSciencesCloudForCustomerEngagement](#lifesciencescloudforcustomerengagement)**


    Enables use of Life Sciences Cloud for Customer Engagement.

- **[LightningSalesConsole](#lightningsalesconsole)**


    Adds one Lighting Sales Console user license.

- **[LightningScheduler](#lightningscheduler)**


    Enables Lightning Scheduler. Lightning Scheduler gives you tools to simplify appointment scheduling in Salesforce. Create a personalized experience by scheduling customer appointments—in person, by phone, or by video—with the right person at the right place and time.

- **[LightningServiceConsole](#lightningserviceconsole)**


    Assigns the Lightning Service Console License to your scratch org so you can use the Lightning Service Console and access features that help manage cases faster.

- **[LiveAgent](#liveagent)**


    Enables Chat for Service Cloud. Use web-based chat to quickly connect customers to agents for real-time support.

- **[LiveMessage](#livemessage)**


    Enables Messaging for Service Cloud. Use Messaging to quickly support customers using apps such as SMS text messaging and Facebook Messenger.

- **[LongLayoutSectionTitles](#longlayoutsectiontitles)**


    Allows page layout section titles to be up to 80 characters.

- **[LoyaltyAnalytics](#loyaltyanalytics)**


    Enables Analytics for Loyalty license. The Analytics for Loyalty app gives you actionable insights into your loyalty programs.

- **[LoyaltyEngine](#loyaltyengine)**


    Enables Loyalty Management Promotion Setup license. Promotion setup allows loyalty program managers to create loyalty program processes. Loyalty program processes help you decide how incoming and new Accrual and Redemption-type transactions are processed.

- **[LoyaltyManagementStarter](#loyaltymanagementstarter)**


    Enables the Loyalty Management - Starter license. Create loyalty programs and set up loyalty program-specific processes that allow you to recognize, rewards, and retain customers.

- **[LoyaltyMaximumPartners\:VALUE](#loyaltymaximumpartnersvalue)**


    Increases the number of loyalty program partners that can be associated with a loyalty program in an org where the Loyalty Management - Starter license is enabled. The default and maximum value is 1.

- **[LoyaltyMaximumPrograms\:VALUE](#loyaltymaximumprogramsvalue)**


    Increases the number of loyalty programs that can be created in an org where the Loyalty Management - Starter license is enabled. The default and maximum value is 1.

- **[LoyaltyMaxOrderLinePerHour\:VALUE](#loyaltymaxorderlineperhourvalue)**


    Increases the number of order lines that can be cumulatively processed per hour by loyalty program processes. Indicate a value between 1–3,500,000.

- **[LoyaltyMaxProcExecPerHour\:VALUE](#loyaltymaxprocexecperhourvalue)**


    Increases the number of transaction journals that can be processed by loyalty program processes per hour. Indicate a value between 1–500,000.

- **[LoyaltyMaxTransactions\:VALUE](#loyaltymaxtransactionsvalue)**


    Increases the number of Transaction Journal records that can be processed. Indicate a value between 1–50,000,000.

- **[LoyaltyMaxTrxnJournals\:VALUE](#loyaltymaxtrxnjournalsvalue)**


    Increases the number of Transaction Journal records that can be stored in an org that has the Loyalty Management - Start license enabled.

- **[Macros](#macros)**


    Enables macros in your scratch org. After enabling macros, add the macro browser to the Lightning Console so you can configure predefined instructions for commonly used actions and apply them to multiple posts at the same time.

- **[MarketingCloud](#marketingcloud)**


    Provides licenses for Marketing Cloud Advanced edition. These licenses provide access to campaigns, flows, emails, forms, landing pages, and consent management features. You can send up to 20 emails per day from a scratch org.

- **[MarketingUser](#marketinguser)**


    Provides access to the Campaigns object. Without this setting, Campaigns are read-only.

- **[MaterialityAssessment](#materialityassessment)**


    Provides the permission set licenses and permission sets required to configure materiality assessment in Net Zero Cloud.

- **[MaxActiveDPEDefs\:VALUE](#maxactivedpedefsvalue)**


    Increases the number of Data Processing Engine definitions that can be activated in the org. Indicate a value between 1–50.

- **[MaxApexCodeSize\:VALUE](#maxapexcodesizevalue)**


    Limits the non-test, unmanaged Apex code size (in MB). To use a value greater than the default value of 10, contact Salesforce Customer Support.

- **[MaxAudTypeCriterionPerAud](#maxaudtypecriterionperaud)**


    Limits the number of audience type criteria available per audience. The default value is 10.

- **[MaxCustomLabels\:VALUE](#maxcustomlabelsvalue)**


    Limits the number of custom labels (measured in thousands). Setting the limit to 10 enables the scratch org to have 10,000 custom labels. Indicate a value between 1–15.

- **[MaxDatasetLinksPerDT\:VALUE](#maxdatasetlinksperdtvalue)**


    Increases the number of dataset links that can be associated with a decision table. Indicate a value between 1–3.

- **[MaxDataSourcesPerDPE\:VALUE](#maxdatasourcesperdpevalue)**


    Increases the number of Source Object nodes a Data Processing Engine definition can contain. Indicate a value between 1–50.

- **[MaxDecisionTableAllowed\:VALUE](#maxdecisiontableallowedvalue)**


    Increases the number of decision tables rules that can be created in the org. Indicate a value between 1–30.

- **[MaxFavoritesAllowed\:VALUE](#maxfavoritesallowedvalue)**


    Increases the number of Favorites allowed. Favorites allow users to create a shortcut to a Salesforce Page. Users can view their Favorites by clicking the Favorites list dropdown in the header. Indicate a value between 0–200.

- **[MaxFieldsPerNode\:VALUE](#maxfieldspernodevalue)**


    Increases the number of fields a node in a Data Processing Engine definition can contain. Indicate a value between 1–500.

- **[MaxInputColumnsPerDT\:VALUE](#maxinputcolumnsperdtvalue)**


    Increases the number of input fields a decision table can contain. Indicate a value between 1–10.

- **[MaxLoyaltyProcessRules\:VALUE](#maxloyaltyprocessrulesvalue)**


    Increases the number of loyalty program process rules that can be created in the org. Indicate a value between 1–20.

- **[MaxNodesPerDPE\:VALUE](#maxnodesperdpevalue)**


    Increases the number of nodes that a Data Processing Engine definition can contain. Indicate a value between 1–500.

- **[MaxNoOfLexThemesAllowed\:VALUE](#maxnooflexthemesallowedvalue)**


    Increases the number of Themes allowed. Themes allow users to configure colors, fonts, images, sizes, and more. Access the list of Themes in Setup, under Themes and Branding. Indicate a value between 0–300.

- **[MaxOutputColumnsPerDT\:VALUE](#maxoutputcolumnsperdtvalue)**


    Increases the number of output fields a decision table can contain. Indicate a value between 1–5.

- **[MaxSourceObjectPerDSL\:VALUE](#maxsourceobjectperdslvalue)**


    Increases the number of source objects that can be selected in a dataset link of a decision table. Indicate a value between 1–5.

- **[MaxStreamingTopics\:VALUE](#maxstreamingtopicsvalue)**


    Increases the maximum number of delivered PushTopic event notifications within a 24-hour period, shared by all CometD clients. Indicate a value between 40–100.

- **[MaxUserNavItemsAllowed\:VALUE](#maxusernavitemsallowedvalue)**


    Increases the number of navigation items a user can add to the navigation bar. Indicate a value between 0–500.

- **[MaxUserStreamingChannels\:VALUE](#maxuserstreamingchannelsvalue)**


    Increases the maximum number of user-defined channels for generic streaming. Indicate a value between 20–1,000.

- **[MaxWishlistsItemsPerWishlist](#maxwishlistsitemsperwishlist)**


    Limits the number of wishlist items per wishlist. The default value is 500.

- **[MaxWishlistsPerStoreAccUsr](#maxwishlistsperstoreaccusr)**


    Limits the number of wishlists allowed per store, account, and user. The default value is 100.

- **[MaxWritebacksPerDPE\:VALUE](#maxwritebacksperdpevalue)**


    Increases the number of Writeback Object nodes a Data Processing Engine definition can contain. Indicate a value between 1–50.

- **[MedVisDescriptorLimit\:VALUE](#medvisdescriptorlimitvalue)**


    Increases the number of sharing definitions allowed per record for sharing inheritance to be applied to an object. Indicate a value between 150–1,600.

- **[MinKeyRotationInterval](#minkeyrotationinterval)**


    Sets the encryption key material rotation interval at once per 60 seconds. If this feature isn't specified, the rotation interval defaults to once per 604,800 seconds (7 days) for Search Index key material, and once per 86,400 seconds (24 hours) for all other key material.

- **[MobileExtMaxFileSizeMB\:VALUE](#mobileextmaxfilesizembvalue)**


    Increases the file size (in megabytes) for Field Service Mobile extensions. Indicate a value between 1–2,000.

- **[MobileSecurity](#mobilesecurity)**


    Enables Enhanced Mobile Security. With Enhanced Mobile Security, you can control a range of policies to create a security solution tailored to your org’s needs. You can limit user access based on operating system versions, app versions, and device and network security. You can also specify the severity of a violation.

- **[MobileVoiceAndLLM](#mobilevoiceandllm)**


    Allows mobile apps to download large language models (LLMs) and voice models for offline use from the model store service. Normally, mobile apps have access to the model store service when Einstein is enabled, but the MobileVoiceAndLLM scratch org feature enables offline voice without requiring orgs to fully enable Einstein.

- **[MultiLevelMasterDetail](#multilevelmasterdetail)**


    Allows the creation a special type of parent-child relationship between one object, the child, or detail, and another object, the parent, or master.

- **[MutualAuthentication](#mutualauthentication)**


    Requires client certificates to verify inbound requests for mutual authentication.

- **[MyTrailhead](#mytrailhead)**


    Enables access to a myTrailhead enablement site in a scratch org.

- **[NonprofitCloudCaseManagementUser](#nonprofitcloudcasemanagementuser)**


    Provides the permission set license required to use and configure the Salesforce.org Nonprofit Cloud Case Management managed package. You can then install the package in the scratch org.

- **[NumPlatformEvents\:VALUE](#numplatformeventsvalue)**


    Increases the maximum number of platform event definitions that can be created. Indicate a value between 5–20.

- **[ObjectLinking](#objectlinking)**


    Create rules to quickly link channel interactions to objects such as contacts, leads, or person accounts for customers (Beta).

- **[OmnistudioMetadata](#omnistudiometadata)**


    Enables Omnistudio metadata API. Using this API, customers can deploy and retrieve Omnistudio components programmatically. 

- **[OmnistudioRuntime](#omnistudioruntime)**


    Enables business users to execute OmniScripts, DataMappers, FlexCards, and so on in the employee facing applications.

- **[OmnistudioDesigner](#omnistudiodesigner)**


    Enables administrator or developer to create new OmniScripts/ DataMappers / Integration Procedures instances.

- **[OrderManagement](#ordermanagement)**


    Provides the Salesforce Order Management license. Order Management is your central hub for handling all aspects of the order lifecycle, including order capture, fulfillment, shipping, payment processing, and servicing.

- **[OrderSaveLogicEnabled](#ordersavelogicenabled)**


    Enables scratch org support for New Order Save Behavior. OrderSaveLogicEnabled supports only New Order Save Behavior. If your scratch org needs both Old and New Order Save Behavior, use OrderSaveBehaviorBoth.

- **[OrderSaveBehaviorBoth](#ordersavebehaviorboth)**


    Enables scratch org support for both New Order Save Behavior and Old Order Save Behavior.

- **[OutboundMessageHTTPSession](#outboundmessagehttpsession)**


    Enables using HTTP endpoint URLs in outbound message definitions that have the Send Session ID option selected.

- **[OutcomeManagement](#outcomemanagement)**


    Gives users access to Outcome Management features and objects in Salesforce and Experience Cloud.

- **[PardotScFeaturesCampaignInfluence](#pardotscfeaturescampaigninfluence)**


    Enables additional campaign influence models, first touch, last touch, and even distribution for Pardot users.

- **[PersonAccounts](#personaccounts)**


    Enables person accounts in your scratch org.

- **[PipelineInspection](#forecastenablecustomfield)**


    Enables Pipeline Inspection. Pipeline Inspection is a consolidated pipeline view with metrics, opportunities, and highlights of recent changes.

- **[PlatformCache](#platformcache)**


    Enables Platform Cache and allocates a 3 MB cache. The Lightning Platform Cache layer provides faster performance and better reliability when caching Salesforce session and org data.

- **[PlatformConnect\:VALUE](#platformconnectvalue)**


    Enables Salesforce Connect and allows your users to view, search, and modify data that's stored outside your Salesforce org. Indicate a value from 1–5.

- **[PlatformEncryption](#platformencryption)**


    Shield Platform Encryption encrypts data at rest. You can manage key material and encrypt fields, files, and other data.

- **[PlatformEventsPerDay\:VALUE](#platformeventsperdayvalue)**


    Increases the maximum number of delivered standard-volume platform event notifications within a 24-hour period, shared by all CometD clients. Indicate a value between 10,000–50,000.

- **[ProcessBuilder](#processbuilder)**


    Enables Process Builder, a Salesforce Flow tool that helps you automate your business processes.

- **[ProductsAndSchedules](#productsandschedules)**


    Enables product schedules in your scratch org. Enabling this feature lets you create default product schedules on products. Users can also create schedules for individual products on opportunities.

- **[ProductCatalogManagementAddOn](#productcatalogmanagementaddon)**


    Enables read-write access to Product Catalog Management features and objects.

- **[ProductCatalogManagementViewerAddOn](#productcatalogmanagementvieweraddon)**


    Enables read access to Product Catalog Management features and objects.

- **[ProductCatalogManagementPCAddOn](#productcatalogmanagementpcaddon)**


    Enables read access to Product Catalog Management features and objects for Partner Community Users in scratch orgs.

- **[ProgramManagement](#programmanagement)**


    Enables access to all Program Management and Case Management features and objects.

- **[ProviderFreePlatformCache](#providerfreeplatformcache)**


    Provides 3 MB of free Platform Cache capacity for security-reviewed managed packages. This feature is made available through a capacity type called Provider Free capacity and is automatically enabled in Developer Edition orgs. Allocate the Provider Free capacity to a Platform Cache partition and add it to your managed package.

- **[ProviderManagement](#providermanagement)**


    Enables the objects, features, and permissions for managing provider networks, care plans, and service delivery in Public Sector Solutions.

- **[PSSAssetManagement](#pssassetmanagement)**


    Enables the objects, features, and permissions for managing assets in Public Sector Solutions.

- **[PublicSectorAccess](#publicsectoraccess)**


    Enables access to all Public Sector features and objects.

- **[PublicSectorApplicationUsageCreditsAddOn](#publicsectorapplicationusagecreditsaddon)**


    Enables additional usage of Public Sector applications based on their pricing.

- **[PublicSectorSiteTemplate](#publicsectorsitetemplate)**


    Allows Public Sector users access to build an Experience Cloud site from the templates available.

- **[RateManagement](#ratemanagement)**


    Enables Rate Management that allows you to set, manage, and optimize rates for usage-based products.

- **[RealTimeOfferMgmtForMktUserAddOn](#realtimeoffermgmtformktuseraddon)**


    Enables Real-Time Offer Management licenses so you can create promotions and deliver offers in a scratch org. Real-Time Offer Management includes Global Promotions Management and Offer Management.

- **[RecordTypes](#recordtypes)**


    Enables Record Type functionality. Record Types let you offer different business processes, picklist values, and page layouts to different users.

- **[RefreshOnInvalidSession](#refreshoninvalidsession)**


    Enables automatic refreshes of Lightning pages when the user's session is invalid. If, however, the page detects a new token, it tries to set that token and continue without a refresh.

- **[RevSubscriptionManagement](#revsubscriptionmanagement)**


    Enables Subscription Management. Subscription Management is an API-first, product-to-cash solution for B2B subscriptions and one-time sales.

- **[S1ClientComponentCacheSize](#s1clientcomponentcachesize)**


    Allows the org to have up to 5 pages of caching for Lightning Components.

- **[SalesCloudEinstein](#salescloudeinstein)**


    Enables Sales Cloud Einstein features and Salesforce Inbox. Sales Cloud Einstein brings AI to every step of the sales process.

- **[SalesforceContentUser](#salesforcecontentuser)**


    Enables access to Salesforce content features.

- **[SalesforceFeedbackManagementStarter](#salesforcefeedbackmanagementstarter)**


    Provides a license to use the Salesforce Feedback Management - Starter features.

- **[SalesforceHostedMCP](#salesforcehostedmcp)**


    Enables hosted MCP servers on the scratch org. With this scratch org feature parameter, MCP clients can connect to available hosted MCP servers.

- **[SalesforceIdentityForCommunities](#salesforceidentityforcommunities)**


    Adds Salesforce Identity components, including login and self-registration, to Experience Builder. This feature is required for Aura components.

- **[SalesforcePricing](#salesforcepricing)**


    Enables Salesforce Pricing, which allows you to set, manage, and optimize prices across your entire product portfolio

- **[SalesUser](#salesuser)**


    Provides a license for Sales Cloud features.

- **[SAML20SingleLogout](#saml20singlelogout)**


    Enables usage of SAML 2.0 single logout.

- **[SCIMProtocol](#scimprotocol)**


    Enables access support for the SCIM protocol base API.

- **[ScvMultipartyAndConsult](#scvmultipartyandconsult)**


    Enables you to set up and test multiparty calls and consult calls for Service Cloud Voice with Partner Telephony.

- **[SecurityEventEnabled](#securityeventenabled)**


    Enables access to security events in Event Monitoring.

- **[SentimentInsightsFeature](#sentimentinsightsfeature)**


    Provides the license required to enable and use Sentiment Insights in a scratch org. Use Sentiment Insights to analyze the sentiment of your customers and get actionable insights to improve it.

- **[ServiceCatalog](#servicecatalog)**


    Enables Employee Service Catalog so you can create a catalog of products and services for your employees. It can also turn your employees' requests for these products and services into approved and documented orders.

- **[ServiceCloud](#servicecloud)**


    Assigns the Service Cloud license to your scratch org, so you can choose how your customers can reach you, such as by email, phone, social media, online communities, chat, and text.

- **[ServiceCloudVoicePartnerTelephony\:VALUE](#servicecloudvoicepartnertelephonyvalue)**


    Assigns the Service Cloud Voice with Partner Telephony add-on license to your scratch org, so you can set up a Service Cloud Voice contact center that integrates with supported telephony providers. Indicate a value from 1–50.

- **[ServiceUser](#serviceuser)**


    Adds one Service Cloud User license, and allows access to Service Cloud features.

- **[SessionIdInLogEnabled](#sessionidinlogenabled)**


    Enables Apex debug logs to include session IDs. If disabled, session IDs are replaced with "SESSION_ID_REMOVED" in debug logs.

- **[SFDOInsightsDataIntegrityUser](#sfdoinsightsdataintegrityuser)**


    Provides a license to Salesforce.org Insights Platform Data Integrity managed package. You can then install the package in the scratch org.

- **[SharedActivities](#sharedactivities)**


    Allow users to relate multiple contacts to tasks and events.

- **[Sites](#sites)**


    Enables Salesforce Sites, which allows you to create public websites and applications that are directly integrated with your Salesforce org. Users aren’t required to log in with a username and password.

- **[SocialCustomerService](#socialcustomerservice)**


    Enables Social Customer Service, sets post defaults, and either activates the Starter Pack or signs into your Social Studio account.

- **[StateAndCountryPicklist](#stateandcountrypicklist)**


    Enables state and country/territory picklists. State and country/territory picklists let users select states and countries from predefined, standardized lists, instead of entering state, country, and territory data into text fields.

- **[StreamingAPI](#streamingapi)**


    Enables Streaming API.

- **[StreamingEventsPerDay\:VALUE](#streamingeventsperdayvalue)**


    Increases the maximum number of delivered PushTopic event notifications within a 24-hour period, shared by all CometD clients (API version 36.0 and earlier). Indicate a value between 10,000–50,000.

- **[SubPerStreamingChannel\:VALUE](#subperstreamingchannelvalue)**


    Increases the maximum number of concurrent clients (subscribers) per generic streaming channel (API version 36.0 and earlier). Indicate a value between 20–4,000.

- **[SubPerStreamingTopic\:VALUE](#subperstreamingtopicvalue)**


    Increases the maximum number of concurrent clients (subscribers) per PushTopic streaming channel (API version 36.0 and earlier). Indicate a value between 20–4,000.

- **[SurveyAdvancedFeatures](#surveyadvancedfeatures)**


    Enables a license for the features available with the Salesforce Feedback Management - Growth license.

- **[SustainabilityCloud](#sustainabilitycloud)**


    Provides the permission set licenses and permission sets required to install and configure Sustainability Cloud. To enable or use CRM Analytics and CRM Analytics templates, include the DevelopmentWave scratch org feature.

- **[SustainabilityApp](#sustainabilityapp)**


    Provides the permission set licenses and permission sets required to configure Net Zero Cloud. To enable or use Tableau CRM and Tableau CRM templates, include the DevelopmentWave scratch org feature.

- **[TalentRecruitmentManagement](#talentrecruitmentmanagement)**


    Enables the objects, features, and permissions for managing the talent recruitment and hiring process in Public Sector Solutions.

- **[TCRMforSustainability](#tcrmforsustainability)**


    Enables all permissions required to manage the Net Zero Analytics app by enabling Tableau CRM. You can create and share the analytics app for your users to bring your environmental accounting in line with your financial accounting.

- **[TimelineConditionsLimit](#timelineconditionslimit)**


    Limits the number of timeline record display conditions per event type to 3.

- **[TimelineEventLimit](#timelineeventlimit)**


    Limits the number of event types displayed on a timeline to 5.

- **[TimelineRecordTypeLimit](#timelinerecordtypelimit)**


    Limits the number of related object record types per event type to 3.

- **[TimeSheetTemplateSettings](#timesheettemplatesettings)**


    Time Sheet Templates let you configure settings to create time sheets automatically. For example, you can create a template that sets start and end dates. Assign templates to user profiles so that time sheets are created for the right users.

- **[TransactionFinalizers](#transactionfinalizers)**


    Enables you to implement and attach Apex Finalizers to Queueable Apex jobs.

- **[UsageManagement](#usagemanagement)**


    Enables Usage Management. Using Usage Management, you can setup, track, and manage the consumption of usage-based products.

- **[VolunteerManagement](#volunteermanagement)**


    Gives users access to Volunteer Management features and objects in Salesforce.

- **[WaveMaxCurrency](#wavemaxcurrency)**


    Increases the maximum number of supported currencies for CRM Analytics. Indicate a value between 1–5.

- **[WavePlatform](#waveplatform)**


    Enables the Wave Platform license.

- **[Workflow](#workflow)**


    Enables Workflow so you can automate standard internal procedures and processes.

- **[WorkflowFlowActionFeature](#workflowflowactionfeature)**


    Allows you to launch a flow from a workflow action.

- **[WorkplaceCommandCenterUser](#workplacecommandcenteruser)**


    Enables access to Workplace Command Center features including access to objects such as Employee, Crisis, and EmployeeCrisisAssessment.

- **[WorkThanksPref](#workthankspref)**


    Enables the give thanks feature in Chatter.

## AccountInspection

Enables the Account Intelligence view. The Account Intelligence view is a consolidated dashboard showing account metrics, activities, and related opportunities and cases.

## AccountPlans

Enables access to the Sales Account Plan features and objects, which give your sales teams a dedicated workplace to nurture and grow key accounts.

### More Information

To use Sales Account Plans in scratch orgs, the source org must have Sales Account Plans enabled. The scratch org definition file must not include anything related to Account Plans. See [Set Up Sales Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans_setup.htm&type=5) in Salesforce Help.

## AccountingSubledgerGrowthEdition

Provides three permission sets that enable access to Accounting Subledger Growth features.

### More Information

Requires that you also include the DataProcessingEngine scratch org feature in your scratch org definition file. Requires that you enable Data Pipelines. Requires configuration using the Setup menu in the scratch org. See [Accounting Subledger](https://help.salesforce.com/s/articleView?id=sfdo.Accounting_Subledger.htm) in Salesforce Help.

## AccountingSubledgerStarterEdition

Provides three permission sets that enable access to Accounting Subledger Starter features.

### More Information

Requires that you also include the DataProcessingEngine scratch org feature in your scratch org definition file. Requires that you enable Data Pipelines. Requires configuration using the Setup menu in the scratch org. See [Accounting Subledger](https://help.salesforce.com/s/articleView?id=sfdo.Accounting_Subledger.htm) in Salesforce Help.

## AccountingSubledgerUser

Enables organization-wide access to Accounting Subledger Growth features when the package is installed.

### More Information

Requires that you install the Accounting Subledger or Accounting Subledger for Industries managed package. If you install the Accounting Subledger package, also set up the Opportunity object. See [Accounting Subledger Legacy Documentation](https://sfdo-docs.s3.us-west-2.amazonaws.com/Accounting_Subledger_Legacy_Documentation.pdf) in Salesforce Help.

## AddCustomApps\:VALUE

Increases the maximum number of custom apps allowed in an org. Indicate a value from 1–30.

### Supported Quantities

1–30, Multiplier: 1

## AddCustomObjects\:VALUE

Increases the maximum number of custom objects allowed in the org. Indicate a value from 1–30.

### Supported Quantities

1–30, Multiplier: 1

## AddCustomRelationships\:VALUE

Increases the maximum number of custom relationships allowed on an object. Indicate a value from 1–10.

### Supported Quantities

1–10, Multiplier: 5

## AddCustomTabs\:VALUE

Increases the maximum number of custom tabs allowed in an org. Indicate a value from 1–30.

### Supported Quantities

1–30, Multiplier: 1

## AddDataComCRMRecordCredit\:VALUE

Increases record import credits assigned to a user in your scratch org. Indicate a value from 1–30.

### Supported Quantities

1–30, Multiplier: 1

## AddInsightsQueryLimit\:VALUE

Increases the size of your CRM Analytics query results. Indicate a value from 1–30 (multiplier is 10). Setting the quantity to 6 increases the query results to 60.

### Supported Quantities

1–30, Multiplier: 10

## AdditionalFieldHistory\:VALUE

Increases the number of fields you can track history for beyond the default, which is 20 fields. Indicate a value between 1–40.

### Supported Quantities

1–40, Multiplier: 1

### More Information

Previous name: AddHistoryFieldsPerEntity.

## AdmissionsConnectUser

Enables the Admissions Connect components. Without this scratch org feature parameter, the custom Admissions Connect components render as blank.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
  "orgName": "Omega - Dev Org",
  "edition": "Partner Developer",
  "hasSampleData": "true",
  "features": [
    "DevelopmentWave",
    "AdmissionsConnectUser",
    "Communities",
    "OmniStudioDesigner",
    "OmniStudioRuntime"
  ],
  "settings": {
      "lightningExperienceSettings": {
          "enableS1DesktopEnabled": true
      },
      "chatterSettings": {
          "enableChatter": true
      },
      "languageSettings": {
          "enableTranslationWorkbench": true
      },
      "enhancedNotesSettings": {
          "enableEnhancedNotes": true
      },
      "pathAssistantSettings": {
          "pathAssistantEnabled": true
      },
      "securitySettings": {
          "enableAdminLoginAsAnyUser":true
      },
      "userEngagementSettings": {
          "enableOrchestrationInSandbox": true,
          "enableOrgUserAssistEnabled": true,
          "enableShowSalesforceUserAssist": false
      },
      "experienceBundleSettings": {
          "enableExperienceBundleMetadata": true
      },
      "communitiesSettings": {
          "enableNetworksEnabled": true,
          "enableOotbProfExtUserOpsEnable": true
      },
      "mobileSettings": {
          "enableS1EncryptedStoragePref2": false
      }
  }
}
```

### More Information

Next, install the Admissions Connect package in the scratch org. For installation instructions, see [Install Admissions Connect](https://help.salesforce.com/s/articleView?id=sfdo.AC_Install.htm) in Salesforce Help.

## AdvisorLinkFeature

Enables the Student Success Hub components. Without this scratch org feature parameter, the custom Student Success Hub components render as blank.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
  "edition": "Partner Developer",
  "features": [
    "Communities",
    "FeatureParameterLicensing",
    "AdvisorLinkFeature"
  ],
  "orgName": "SAL - Dev Workspace",
  "hasSampleData": "true",
  "settings": {
    "chatterSettings": {
      "enableChatter": true
    },
    "communitiesSettings": {
      "enableNetworksEnabled": true,
      "enableOotbProfExtUserOpsEnable": true
    },
    "enhancedNotesSettings": {
      "enableEnhancedNotes": true
    },
    "experienceBundleSettings": {
      "enableExperienceBundleMetadata": true
    },
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
    },
    "mobileSettings": {
      "enableS1EncryptedStoragePref2": false
    },
    "languageSettings": {
      "enableTranslationWorkbench": true
    },
    "securitySettings": {
      "enableAdminLoginAsAnyUser": true
    }
  }
}
```

### More Information

Next, install the Student Success Hub package in the scratch org. For setup instructions, see [Install Student Success Hub](https://help.salesforce.com/s/articleView?id=sfdo.SSH_Install.htm) in Salesforce Help.

## AdvisorLinkPathwaysFeature

Enables the Pathways components. Without this scratch org feature parameter, the custom Pathways components render as blank.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
  "orgName": "Pathways - Dev Org",
  "edition": "Partner Developer",
  "features": [
    "Communities",
    "FeatureParameterLicensing",
    "AdvisorLinkFeature",
    "AdvisorLinkPathwaysFeature"
  ],
  "settings": {
    "chatterSettings": {
      "enableChatter": true
    },
    "enhancedNotesSettings": {
      "enableEnhancedNotes": true
    },
    "communitiesSettings": {
      "enableNetworksEnabled": true
    },
    "languageSettings": {
      "enableTranslationWorkbench": true
    },
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
    },
    "mobileSettings": {
      "enableS1EncryptedStoragePref2": false
    }
  }
}
```

### More Information

Next, install the Pathways package in the scratch org. For setup instructions, see [Set Up Pathways](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways.htm) in Salesforce Help.

## AgentforceVibesIDEForDE

Enables Agentforce Vibes access specifically tailored for Developer Edition (DE) environments and IDE-based development workflows. This feature enables developers to build, test, and iterate on Agentforce-driven AI experiences directly within integrated development environment (IDE) tools in a designated scratch org.

### Sample Scratch Org Definition File

```nolang
{
      "orgName": "My Scratch Org",
      "edition": "Developer",
      "features": ["AgentforceVibesIDEForDE"]
      }
      }
```

### More Information

See [Agentforce Vibes IDE](https://developer.salesforce.com/docs/platform/code-builder/overview) in developer documentation for more information.

## AgentforceVibesUnmeteredAccess

Provides unmetered access to Agentforce Vibes with included AI models for standard prompting and development workflows. Enables teams to build, iterate, and experiment with AI-assisted experiences without per-interaction credit consumption.

### Sample Scratch Org Definition File

```nolang
{
            "orgName": "My Scratch Org",
            "edition": "Enterprise",
            "features": ["AgentforceVibesUnmeteredAccess"]
            }
}
```

### More Information

This feature is available from the Summer 26 release. See [Unmetered Platform Developer and Admin AI User Permission Set License](https://help.salesforce.com/platform.users_license_types_psl_unmetered.htm&type=5) in Salesforce Help for more information.

## AIAttribution

Provides access to Einstein Attribution for Marketing Cloud Account Engagement. Einstein Attribution uses AI modeling to dynamically assign attribution percentages to multiple campaign touchpoints.

### Sample Scratch Org Definition File

Before enabling Einstein Attribution, make sure that `enableAIAttribution` and `enableCampaignInfluence2` are set to `true`.

```nolang
{
  "orgName": "NTOutfitters",
  "edition": "Enterprise",
  "features": ["AIAttribution"],
  "settings": {
    "campaignSettings": {
        "enableAIAttribution": true
        "enableCampaignInfluence2": true

    }
}
```

### More Information

This feature is available in Account Engagement Advanced and Premium editions.

Optional configuration steps are accessible in Setup in the scratch org. For more information, see _Salesforce Help_: [Einstein Attribution](https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_attribution_parent.htm&type=5).

## AllUserIdServiceAccess

Enables all users to access all users’ information via the user ID service.

### More Information

The AllUserIdServiceAccess permission is off by default for all new and existing orgs. To turn on this feature, contact Salesforce Customer Support.

## AnalyticsAdminPerms

Enables all permissions required to administer the CRM Analytics platform, including permissions to enable creating CRM Analytics templated apps and CRM Analytics Apps.

### More Information

See [Set Up the CRM Analytics Platform](https://help.salesforce.com/articleView?id=bi_help_setup.htm&type=5) in Salesforce Help for more information.

## AnalyticsAppEmbedded

Provides one CRM Analytics Embedded App license for the CRM Analytics platform.

## ApexGuruCodeAnalyzer

Enables ApexGuru's generative AI-powered runtime insights in Salesforce Code Analyzer, which delivers Apex code quality recommendations directly in developer IDEs.

### More Information

To improve developer accuracy and speed, use ApexGuru in Salesforce Code Analyzer to detect antipatterns using both static analysis and generative AI.

For more information about ApexGuru, see [ApexGuru Insights](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_overview.htm&type=5) in Salesforce Help.

## ApexIntegrationTests (Developer Preview)

Enables you to run end-to-end Apex tests that make callouts to Agentforce and Data 360. Integration tests relax callout restrictions and transaction rollback semantics, so you can validate real service interactions and assert on actual side effects in your scratch org, without mock callouts.

### More Information

**note:** ApexIntegrationTests is available as a developer preview. ApexIntegrationTests isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality in production with these commands or tools.

See [Apex Integration Tests for Agentforce and Data 360 Services (Developer Preview)](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_integration_testing.htm) in the _Apex Developer Guide_.

### Scratch Org Definition File

To enable ApexIntegrationTests, add these settings to your scratch org definition file.

```json
{
  "orgName": "ORG_NAME",
  "edition": "Developer",
  "features": ["ApexIntegrationTests"]
}
```

## API

Even in the editions (Professional, Group) that don’t provide API access, REST API is enabled by default. Use this scratch org feature to access additional APIs (SOAP, Streaming, Bulk, Bulk 2.0).

### More Information

See [Salesforce editions with API access](https://help.salesforce.com/articleView?id=000326486&type=1&mode=1) for more information.

## ArcGraphCommunity

Lets you add Actionable Relationship Center (ARC) components to Experience Cloud pages so your users can view ARC Relationship Graphs.

### More Information

Provides 1 seat of the FinancialServicesEALoginAddon add-on license.

Requires that you install Financial Services Cloud. See [Customize Experience Cloud Templates using ARC Components](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_arc_experience_cloud.htm) in Financial Services Cloud Administrator Guide.

## Assessments

Enables dynamic Assessments features, which enables both Assessment Questions and Assessment Question Sets.

### More Information

Add these options to your scratch org feature definition file. For "edition," you can indicate any of the supported scratch org feature editions.

```nolang
{
  "orgName": "Sample Org",
  "edition": "Developer",
  "features": ["Assessments"],
  "settings": {
    "industriesSettings": {
      "enableIndustriesAssessment": true,
      "enableDiscoveryFrameworkMetadata": true
    }
  }
}
```

Add the Assessment to the page layout. See [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5) in Salesforce Help for more information.

## AssetScheduling\:VALUE

Enables Asset Scheduling license. Asset Scheduling makes it easier to book rooms and equipments. Indicate a value between 1–10.

### Supported Quantities

1–10

### More Information

See [Enable Asset Scheduling in Salesforce Scheduler](https://help.salesforce.com/articleView?id=ls_overview.htm&type=5;) in Salesforce Help for more information.

## AssociationEngine

Enables the Association Engine, which automatically associates new accounts with the user’s current branch by creating branch unit customer records.

### More Information

Provides 11 seats of the FSCComprehensivePsl user license and 11 seats of the FSCComprehensiveAddOn add-on license.

Requires that you install Financial Services Cloud. See [AssociationEngineSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_associationenginesettings.htm) in Metadata API Developer Guide.

## AuthorApex

Enables you to access and modify Apex code in a scratch org. Enabled by default in Enterprise and Developer Editions.

### More Information

For Group and Professional Edition orgs, this feature is disabled by default. Enabling the AuthorApex feature lets you edit and test your Apex classes.

## B2BCommerce

Provides the B2B License. B2BCommerce enables business-to-business (B2B) commerce in your org. Create and update B2B stores. Create and manage buyer accounts. Sell products to other businesses.

### More Information

Requires that you also include the Communities scratch org feature in your scratch org definition file to create a store using B2B Commerce. Not available in Professional, Partner Professional, Group, or Partner Group Edition orgs.

## B2BLoyaltyManagement

Enables the B2B Loyalty Management license. Create loyalty programs and set up loyalty program-specific processes that allow you to recognize, rewards, and retain customers.

### More Information

See [Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyaltyoverview.htm&type=5) in Salesforce Help for more information.

## B2CCommerceGMV

Provides the B2B2C Commerce License. B2B2C Commerce allows you to quickly stand up an ecommerce site to promote brands and sell products into multiple digital channels. You can create and update retail storefronts in your org, and create and manage person accounts.

### More Information

Also requires the Communities feature in your scratch org definition file.

Not available in Professional, Partner Professional, Group, or Partner Group Edition orgs.

For more information, see Salesforce Help at [Salesforce B2B Commerce and B2B2C Commerce.](https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&type=5).

## B2CLoyaltyManagement

Enables the Loyalty Management - Growth license. Create loyalty programs and set up loyalty program-specific processes that allow you to recognize, rewards, and retain customers.

### More Information

See [Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyaltyoverview.htm&type=5) in Salesforce Help for more information.

## B2CLoyaltyManagementPlus

Enables the Loyalty Management - Advanced license. Create loyalty programs and set up loyalty program-specific processes that allow you to recognize, rewards, and retain customers.

### More Information

See [Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyaltyoverview.htm&type=5) in Salesforce Help for more information.

## BatchManagement

Enables the Batch Management license. Batch Management allows you to process a high volume of records in manageable batches.

### More Information

See [Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management.htm&type=5) in Salesforce Help for more information.

## BenefitManagement

Enables the objects, features, and permissions for managing benefits programs, benefit disbursements, and benefit applicant tracking in Public Sector Solutions.

### Sample Scratch Org Definition File

To enable BenefitManagement, add these features and settings to your scratch org definition file.

```nolang
{
    "orgName": "BM Org",
    "edition": "Developer",
    "features": ["BenefitManagement:2"],
    "settings": {
    "lightningExperienceSettings": {
    "enableS1DesktopEnabled": true
    },
    "mobileSettings": {
    "enableS1EncryptedStoragePref2": false
    },
    "IndustriesSettings": {
    "enableIndustriesAssessment": true,
    "enableDiscoveryFrameworkMetadata": true,
    "enableInteractionSummaryPref": true,
    "enableBenefitManagementPreference": true,
    "enableGroupMembershipPref": true,
    "enableCaseReferralPref": true
    },
    "OmniStudioSettings": {
    "enableOmniStudioMetadata": false
    },
    "DocumentChecklistSettings": {
    "deleteDCIWithFiles": true
    }
    }
    }
```

## BigObjectsBulkAPI

Enables the scratch org to use BigObjects in the Bulk API.

### More Information

See [Big Objects Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.bigobjects.meta/bigobjects/big_object.htm) for more information.

## BillingAdvanced

Enables access to all the Billing features and objects that are available with the Revenue Cloud Billing license in the scratch org.

### More Information

- Available in Enterprise, Unlimited, and Developer Edition scratch orgs.
- Provides 10 seats of BillingAdvancedAddOn add-on licenses.
- [Enable Billing in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_setup_enable.htm&type=5) and [turn on Billing settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_billingsettings.htm?q=billing).
- Provides [permission sets](https://help.salesforce.com/s/articleView?id=ind.billing_permission_sets.htm&type=5) to access Billing features.
- See [Manage Billing in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing.htm&type=5) for more information.

### Scratch Org Definition File

To enable BillingAdvanced, add these settings to your scratch org definition file.

```nolang
{
  "orgName": "<Org Name>",
  "adminEmail":"<Admin Email Address>"
  "edition": "<Edition Name>",
  "features": [
    "InvoiceManagement",
    "BillingAdvanced",
    "EnableSetPasswordInApi"
  ],
  "settings": {
    "billingSettings": {
      "enableBillingSetup": true
    },
   "lightningExperienceSettings": {
        "enableS1DesktopEnabled": true
      }
  }
}
```

## Briefcase

Enables the use of Briefcase Builder in a scratch org, which allows you to create offline briefcases that make selected records available for viewing offline.

## BudgetManagement

Gives users access to budget management features and objects. To enable budget management, add this feature to your scratch org definition file.

### More Information

See [Budget Management](https://help.salesforce.com/s/articleView?id=ind.grmk_budget_management_for_grantmaking.htm&type=5) in Salesforce Help for more information.

## BusinessRulesEngine

Enables Business Rules Engine, which enables both expression sets and lookup tables.

### More Information

Provides 10 Business Rules Engine Designer and 10 Business Rules Engine Runtime licenses. For more information, see [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5) in Salesforce Help.

## BYOCCaaS

Enables you to set up and test a partner contact center that integrates with supported Contact Center as a Service (CCaaS) providers in your scratch org.

### More Information

This feature requires that you also include the `ServiceCloud` and `Scrt2Conversation` scratch org features in your scratch org definition file. You must also enable second-generation managed packaging to use this feature in a scratch org. Available in Salesforce Enterprise and Developer Editions.

For setup and configuration steps, see [Bring Your Own Channel for CCaaS](https://help.salesforce.com/articleView?id=service.byoc_ccaas_setup.htm&type=5) in Salesforce Help.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "BYO CCaaS Scratch Org",
  "edition": "Developer",
  "features": ["ServiceCloud", "Scrt2Conversation", "BYOCCaaS"
  "settings": {
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
     },
   "mobileSettings": {
      "enableS1EncryptedStoragePref2": false
    }
  }
}
```

## BYOOTT

Enables you to set up and test a Bring Your Own Channel for Messaging channel that integrates with supported Messaging providers in your scratch org.

### More Information

This feature requires that you also include the `ServiceCloud` and `Scrt2Conversation` scratch org features in your scratch org definition file. You must also enable second-generation managed packaging to use this feature in a scratch org. Available in Salesforce Enterprise and Developer Editions.

For setup and configuration steps, see [Bring Your Own Channel](https://help.salesforce.com/articleView?id=service.partner_messaging_intro.htm&type=5) in Salesforce Help.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "BYOC Scratch Org",
  "edition": "Developer",
  "features": ["ServiceCloud", "Scrt2Conversation", "BYOOTT"
  "settings": {
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
     },
   "mobileSettings": {
      "enableS1EncryptedStoragePref2": false
    }
  }
}
```

## CacheOnlyKeys

Enables the cache-only keys service. This feature allows you to store your key material outside of Salesforce, and have the Cache-Only Key Service fetch your key on demand from a key service that you control.

### More Information

Requires enabling [PlatformEncryption](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#so_platformencryption) and configuration using the Setup menu in the scratch org. See [Which User Permissions Does Shield Platform Encryption Require?](https://help.salesforce.com/articleView?id=security_pe_permissions.htm), [Generate a Tenant Secret with Salesforce](https://help.salesforce.com/articleView?id=security_pe_ui_setup.htm), and [Cache-Only Key Service](https://help.salesforce.com/articleView?id=security_pe_byok_cache.htm&type=5) in Salesforce Help.

## CalloutSizeMB\:VALUE

Increases the maximum size of an Apex callout. Indicate a value between 3–12.

### Supported Quantities

3–12, Multiplier: 1

## CampaignInfluence2

Provides access to Customizable Campaign Influence for Sales Cloud and Marketing Cloud Account Engagement. Customizable Campaign Influence can auto-associate or allow manual creation of relationships among campaigns and opportunities to track attribution.

### Sample Scratch Org Definition File

To enable Customizable Campaign Influence, set `enableCampaignInfluence2` to `true`.

```nolang
{
  "orgName": "NTOutfitters",
  "edition": "Enterprise",
  "features": ["CampaignInfluence2"],
  "settings": {
    "campaignSettings": {
        "enableCampaignInfluence2": true

    }
}
```

### More Information

This feature is available in Salesforce Enterprise, Performance, Unlimited, and Developer Editions.

Optional configuration steps are accessible in Setup in the scratch org. For more information, see _Salesforce Help_: [Customizable Campaign Influence](https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_customizable.htm&type=5).

## CascadeDelete

Provides lookup relationships with the same cascading delete functionality previously only available to master-detail relationships. To prevent records from being accidentally deleted, cascade-delete is disabled by default.

## CaseClassification

Enables Einstein Case Classification. Case Classification offers recommendations to your agents so they can select the best value. You can also automatically save the best recommendation and route the case to the right agent.

## CaseWrapUp

Enables Einstein Case Wrap-Up. To help agents complete cases quickly, Einstein Case Wrap-Up recommends case field values based on past chat transcripts.

### More Information

Available in Enterprise Edition scratch orgs.

Requires configuration using the Setup menu in the scratch org.

See [Set Up Einstein Classification Apps](https://help.salesforce.com/articleView?id=cc_service_what_is.htm) in Salesforce Help for more information.

## CGAnalytics

Enables the Consumer Goods Analytics org perm in scratch orgs.

### More Information

Provides 1 seat of the CGAnalyticsPlus add-on license.

## ChangeDataCapture

Enables Change Data Capture, if the scratch org edition doesn't automatically enable it.

## Chatbot

Enables deployment of Bot metadata into a scratch org, and allows you to create and edit bots.

### More Information

To use this feature, turn on **Enable Einstein Features** in the Dev Hub org to accept the Terms of Service.

See [Einstein Bots](https://help.salesforce.com/articleView?id=bots_service_intro.htm&type=5) in Salesforce Help for more information.

## ChatterEmailFooterLogo

ChatterEmailFooterLogo allows you to use the Document ID of a logo image, which you can use to customize chatter emails.

### More Information

See [Add Your Custom Brand to Email Notifications](https://help.salesforce.com/s/articleView?id=experience.collab_admin_email_customize.htm&type=5) in Salesforce Help for more information.

## ChatterEmailFooterText

ChatterEmailFooterText allows you to use footer text in customized Chatter emails.

### More Information

See [Add Your Custom Brand to Email Notifications](https://help.salesforce.com/s/articleView?id=experience.collab_admin_email_customize.htm&type=5) in Salesforce Help for more information.

## ChatterEmailSenderName

ChatterEmailSenderName allows you to customize the name that appears as the sender’s name in the email notification. For example, your company’s name.

### More Information

See [Chatter Email Settings and Branding](https://help.salesforce.com/s/articleView?id=experience.collab_admin_email_settings.htm&type=5) in Salesforce Help for more information.

## CleanEnergyProgramManagement

Enables Clean Energy Program Management capabilities in your scratch org. This feature provisions the licenses required for setting up, targeting, deploying, and managing clean energy, energy efficiency, and low-income programs. It includes Omnistudio, Business Rules Engine (BRE), Product Catalog Management, Action Plans, Program Management, Outcome Management, and platform access for the Program Management Console and Contractor Portal.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Clean Energy Programs Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "CleanEnergyProgramManagement"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    },
    "omniStudioSettings": {
      "enableOmniStudio": true
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud feature.
- Enables the EAndUCloudPMCPlatformAccess (Program Management Console), ContractorPortalPlatformAccess, and EUProgramsFeaturesPlatformAccess platform licenses.
- See [Clean Energy Program Management](https://help.salesforce.com/s/articleView?id=ind.energy_clean_energy_programs_overview.htm) in Salesforce Help for more information.

## CloneApplication

CloneApplication allows you to clone an existing custom Lightning app and make required customizations to the new app. This way, you don’t have to start from scratch, especially when you want to create apps with simple variations.

### More Information

See [Create Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_create.htm&type=5) in Salesforce Help for more information.

## CMSMaxContType

Limits the number of distinct content types you can create within Salesforce CMS to 21.

## CMSMaxNodesPerContType

Limits the maximum number of child nodes (fields) you can create for a particular content type to 15.

## CMSUnlimitedUse

Enables unlimited content records, content types, and bandwidth usage in Salesforce CMS.

## Communities

Allows the org to create an Experience Cloud site. Experience Cloud uses the term Communities in its configuration. To use Communities, you must also include communitiesSettings > enableNetworksEnabled in the settings section of your scratch org definition file.

### More Information

Available in Enterprise and Developer Edition scratch orgs.

## CompareReportsOrgPerm

Enables the org permission to allow for comparison of Lightning Reports.

## ConAppPluginExecuteAsUser

Enables the pluginExecutionUser field in the ConnectedApp Metadata API object.

## ConcStreamingClients\:VALUE

Increases the maximum number of concurrent clients (subscribers) across all channels and for all event types for API version 36.0 and earlier. Indicate a value between 20–4,000.

### Supported Quantities

20–4,000, Multiplier: 1

## ConnectedAppCustomNotifSubscription

Enables connected apps to subscribe to custom notification types, which are used to send custom desktop and mobile notifications.

### More Information

Sending custom notifications requires both [CustomNotificationType](#customnotificationtype) to create notification types and ConnectedAppCustomNotifSubscription to subscribe to notification types. See [Manage Your Notifications with Notification Builder ](https://help.salesforce.com/s/articleView?id=platform.notif_builder.htm&type=5) in Salesforce Help for more information on custom notifications.

## ConnectedAppToolingAPI

Enables the use of connected apps with the Tooling API.

## ConsentEventStream

Enables the Consent Event Stream permission for the org.

### More Information

See [Use the Consent Event Stream](https://help.salesforce.com/s/articleView?id=xcloud.consent_event_stream.htm&type=5) in Salesforce Help for more information.

## ConsolePersistenceInterval\:VALUE

Increases how often console data is saved, in minutes. Indicate a value between 0–500. To disable auto save, set the value to 0.

### Supported Quantities

0–500, Multiplier: 1

## ContactsToMultipleAccounts

Enables the contacts to multiple accounts feature. This feature lets you relate a contact to two or more accounts.

## ContractApprovals

Enables contract approvals, which allow you to track contracts through an approval process.

## ContractManagement

Enables the Contract Lifecycle (CLM) Management features in the org.

## ContractMgmtInd

Enables the Contract Lifecycle Management (CLM) features for Industries.

## CoreCpq

Enables read-write access to Revenue Cloud features and objects. To use Revenue Cloud, you must also include revenueManagementSettings > enableCoreCPQ in the settings section of your scratch org definition file.

### More Information

- Available in Developer and Enterprise scratch org editions.
- Provides 10 RevenueLifecycleManagementAddOn add-on licenses.
- Provides permission sets for Context Service, Business Rules Engine, Document Generation, Omnistudio, Data Processing Engine, Product Catalog Management, Salesforce Pricing, Product Configurator, Transaction Management, Salesforce Contracts, Rate Management, Dynamic Revenue Orchestrator, and Billing.
- Displays the setup pages for Context Service, Business Rules Engine, Document Generation, Omnistudio, Data Processing Engine, Product Catalog Management, Salesforce Pricing, Revenue Settings (Product Configurator and Transaction Management), Contracts, Rate Management, Dynamic Revenue Orchestrator, and Billing.
- Requires configuration using the Setup menu in the scratch org. See [Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_lifecycle_management.htm&type=5).

### Scratch Org Definition File

Add these options to your scratch org definition file.

```nolang
{
"edition": "Enterprise",
"features": [
"BusinessRulesEngine",
"Communities",
"OrderSaveLogicEnabled",
"OrderManagement",
"OrderSaveBehaviorBoth",
"PartnerCommunity",
“CustomerCommunityPlus",
"ContextService",
"CoreCpq",
"SalesforcePricing",
"SalesforceConfiguratorEngine",
"UsageManagement",
"BillingAdvanced",
"DocGen",
"EnableSetPasswordInApi",
"ProductCatalogManagementPCAddOn"
],
"settings": {
"communitiesSettings": {
"enableNetworksEnabled": true
},
"customAddressFieldSettings": {
"enableCustomAddressField": true
},
"currencySettings": {
"enableMultiCurrency": true
},
"experienceBundleSettings": {
"enableExperienceBundleMetadata": true
},
"lightningExperienceSettings": {
"enableS1DesktopEnabled": true
},
"industriesContextSettings": {
"enableContextDefinitions": true
},
"opportunitySettings": {
"enableOpportunityTeam": true
},
"revenueManagementSettings": {
"enableCoreCPQ": true
},
"orderManagementSettings": {
"enableOrderManagement": true
},
"orderSettings": {
"enableOrders": true,
"enableEnhancedCommerceOrders": true,
"enableOrderEvents": true,
"enableOptionalPricebook": true,
"enableZeroQuantity": true,
"enableNegativeQuantity": true
},
"quoteSettings": {
"enableQuote": true,
"enableQuotesWithoutOppEnabled": true
},
"industriesPricingSettings": {
"enableSalesforcePricing": true
},
"industriesRatingSettings": {
"enableRating": true,
"enableRatingWaterfall": true,
"enableRatingWaterfallPersistence": true
},
"DynamicFulfillmentOrchestratorSettings": {
"enableDFOPref": true
}
},
  "orgName": "<your org name>",
  "adminEmail": "<your admin email>"
}
```

## CPQ

Enables the licensed features required to install the Salesforce CPQ managed package but doesn't install the package automatically.

### More Information

For additional information and configuration steps, see [Manage Your Quotes with CPQ](https://help.salesforce.com/articleView?id=cpq_master.htm&type=5) in Salesforce Help.

## CustomerDataPlatform

Enables the CustomerDataPlatform license in scratch orgs.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "Acme",
  "edition": "Developer",
  "features": ["CustomerDataPlatform", "CustomerDataPlatformLite"],
  "settings": {
    "customerDataPlatformSettings" : {
      "enableCustomerDataPlatform" : true
    }
  }
}

```

### More Information

To create scratch orgs that use Data Cloud, you must first log a case with [Salesforce Partner Support](https://partners.salesforce.com). This feature can be enabled on your Partner Business Org (PBO) only. After it’s enabled, you can create scratch orgs with Data Cloud features. .

See _Salesforce Help_: [Feature Availability in Data Cloud and Customer Data Platform](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_availability.htm&type=5) for a list of functionality available with the CustomerDataPlatform license.

## CustomerDataPlatformLite

Enables the Data Cloud license in scratch orgs. You must also include the CustomerDataPlatform feature and enableCustomerDataPlatform Metadata API setting in your scratch org definition.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "Acme",
  "edition": "Developer",
  "features": ["CustomerDataPlatform", "CustomerDataPlatformLite"],
  "settings": {
    "customerDataPlatformSettings" : {
      "enableCustomerDataPlatform" : true
    }
  }
}

```

### More Information

To create scratch orgs that use Data Cloud, you must first log a case with [Salesforce Partner Support](https://partners.salesforce.com). This feature can be enabled on your Partner Business Org (PBO) only. After it’s enabled, you can create scratch orgs with Data Cloud features.

See _Salesforce Help_: [Feature Availability in Data Cloud and Customer Data Platform](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_availability.htm&type=5) for a list of functionality available with the Data Cloud license.

## CustomerExperienceAnalytics

Enables the Customer Lifecycle Analytics org perm in scratch orgs.

### More Information

Provides 1 seat of the CustomerExperienceAnalyticsPlus add-on license.

## CustomFieldDataTranslation

Enables translation of custom field data for Work Type Group, Service Territory, and Service Resource objects. You can enable data translation for custom fields with Text, Text Area, Text Area (Long), Text Area (Rich), and URL types.

### More Information

Requires that you also include the EntityTranslation scratch org feature in your scratch org definition file. Not available in Professional, Partner Professional, Group, or Partner Group Edition orgs.

## CustomNotificationType

Allows the org to create custom notification types, which are used to send custom desktop and mobile notifications.

### More Information

Sending custom notifications requires both CustomNotificationType to create notification types and [ConnectedAppCustomNotifSubscription](#connectedappcustomnotifsubscription) to subscribe to notification types. See [Manage Your Notifications with Notification Builder ](https://help.salesforce.com/s/articleView?id=platform.notif_builder.htm&type=5) in Salesforce Help for more information on custom notifications.

## DataComDnbAccounts

Provides a license to Data.com account features.

## DataComFullClean

Provides a license to Data.com cleaning features, and allows users to turn on auto fill clean settings for jobs.

## DataMaskUser

Provides 30 Data Mask permission set licenses. This permission set enables access to an installed Salesforce Data Mask package.

### More Information

For additional installation and configuration steps, see [Install the Managed Package](https://help.salesforce.com/articleView?id=data_mask_install.htm&type=5) in Salesforce Help.

## DataProcessingEngine

Enables the Data Processing Engine license. Data Processing Engine helps transform data that's available in your Salesforce org and write back the transformation results as new or updated records.

### More Information

See [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5) in Salesforce Help for more information.

## DebugApex

Enables Apex Interactive Debugger. You can use it to debug Apex code by setting breakpoints and checkpoints, and inspecting your code to find bugs.

## DecisionTable

Enables Decision Table license. Decision tables read business rules and decide the outcome for records in your Salesforce org or for the values that you specify.

### More Information

See [Decision Table](https://help.salesforce.com/s/articleView?id=concept_decision_table.htm) in Salesforce Help for more information.

## DefaultWorkflowUser

Sets the scratch org admin as the default workflow user.

## DeferSharingCalc

Allows admins to suspend group membership and sharing rule calculations and to resume them later.

### More Information

Requires configuration using the Setup menu in the scratch org. See [Defer Sharing Calculations](https://help.salesforce.com/articleView?id=security_sharing_defer_sharing_calculations.htm&type=5) in Salesforce Help.

## DevelopmentWave

Enables CRM Analytics development in a scratch org. It assigns five platform licenses and five CRM Analytics platform licenses to the org, along with assigning the permission set license to the admin user. It also enables the CRM Analytics Templates and Einstein Discovery features.

## DeviceTrackingEnabled

Enables Device Tracking.

## DevOpsCenter

Enables DevOps Center in scratch orgs so that partners can create second-generation managed packages that extend or enhance the functionality in the DevOps Center application (base) package.

### Dev Hub Org

Ask a Salesforce admin to enable DevOps Center in the Dev Hub org. From Setup, enter `DevOps Center` in the Quick Find box, then select **DevOps Center**. You can create scratch orgs after the org preference is enabled.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
    "orgName": "Acme",
    "edition": "Enterprise",
    "features": ["DevOpsCenter"],
    "settings": {
        "devHubSettings": {
            "enableDevOpsCenterGA": true
            }
        }
    }
```

### Scratch Org Definition File For Scratch Orgs Created from an Org Shape

If you create a scratch org based on an org shape with DevOps Center enabled, we still require that you add the DevOps Center feature and setting to the scratch org definition for legal reasons as part of the DevOps Center terms and conditions.

```nolang
{
    "orgName": "Acme",
    "sourceOrg": "00DB1230400Ifx5",
    "features": ["DevOpsCenter"],
    "settings": {
        "devHubSettings": {
            "enableDevOpsCenterGA": true
            }
        }
    }
```

### More Information

Salesforce Help: [Build an Extension Package for DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_partners_extension_packages.htm&type=5)

## DisableManageIdConfAPI

Limits access to the LoginIP and ClientBrowser API objects to allow view or delete only.

## DisclosureFramework

Provides the permission set licenses and permission sets required to configure Disclosure and Compliance Hub.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
  "orgName": "dch org",
  "edition": "Developer",
  "features": ["DisclosureFramework"],
  "settings": {
    "industriesSettings":{
      "enableGnrcDisclsFrmwrk": true,
      "enableIndustriesAssessment" : true
    }
  }
}
```

### More Information

For configuration steps, see [Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_disclosure_and_compliance_hub.htm&type=5) in the Set Up and Maintain Net Zero Cloud guide in Salesforce Help.

## Division

Turns on the Manage Divisions feature under Company Settings. Divisions let you segment your organization's data into logical sections, making searches, reports, and list views more meaningful to users. Divisions are useful for organizations with extremely large amounts of data.

## DocGen

Enables the Document Generation Feature in the Org.

## DocGenDesigner

Enables the designers to create and configure document templates.

## DocGenInd

Enables the Industry Document Generation features in the org.

## DocumentChecklist

Enables Document Tracking and Approval features, and adds the Document Checklist permission set. Document tracking features let you define documents to upload and approve, which supports processes like loan applications or action plans.

### More Information

See [Enable Document Tracking and Approvals](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/admin_enable_doc_mgmt.htm) in the Financial Services Cloud Administrator Guide for more information.

## DocumentReaderPageLimit

Limits the number of pages sent for data extraction to 5.

### More Information

See [Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader.htm&type=5) in Salesforce Help for more information.

## DSARPortability

Enables an org to access the DSARPortability feature in Privacy Center. Also, provides one seat each of the PrivacyCenter and PrivacyCenterAddOn licenses.

### More Information

See [Portability](https://developer.salesforce.com/docs/atlas.en-us.242.0.api_rest.meta/api_rest/resources_portability.htm) in the Salesforce REST API Developer Guide for more information.

## DurableClassicStreamingAPI

Enables Durable PushTopic Streaming API for API version 37.0 and later.

### More Information

Available in Enterprise and Developer Edition scratch orgs.

## DurableGenericStreamingAPI

Enables Durable Generic Streaming API for API version 37.0 and later.

### More Information

Available in Enterprise and Developer Edition scratch orgs.

## DynamicClientCreationLimit

Allows the org to register up to 100 OAuth 2.0 connected apps through the dynamic client registration endpoint.

## EAndUAgentforce

Enables access to Energy & Utilities Agentforce features in your scratch org. This feature provisions the licenses required for AI-powered agent capabilities specific to the energy and utilities industry, including Einstein GPT Platform, Prompt Builder, Copilot, Field Generation, Formulas, Einstein for Service Innovations, Generative Services, Agentforce Service Agent, Agentforce Employee Agent, and Agentforce Field Service Timesheet capabilities.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Agentforce Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUCoreService", "EAndUAgentforce"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    },
    "einsteinSettings": {
      "enableEinstein": true
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud and EAndUCoreService features.
- Must enable Agentforce and Einstein GPT capabilities in your org.
- See [Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_energyutilities_cloud_258980.htm) in Salesforce Help for more information.

## EAndUCoreSales

Enables Energy & Utilities Core Sales features in your scratch org. This feature provisions the licenses required for core sales capabilities, including Revenue Lifecycle Management, CSV import, and Commerce configurations (B2B and B2C). Use this feature to develop and test sales workflows for energy and utilities companies on the Salesforce platform.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Core Sales Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUCoreService", "EAndUCoreSales"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud and EAndUCoreService features.
- See [Energy & Utilities Sales](https://help.salesforce.com/s/articleView?id=ind.energy_energy_and_utilities_sales_features.htm) in Salesforce Help for more information.

## EAndUCoreSelfServicePortal

Enables the Energy & Utilities Core Self Service Portal capabilities in your scratch org. This is a comprehensive feature that provisions licenses required for the Salesforce platform-based self-service portal, including Omnistudio, Business Rules Engine (BRE), Product Catalog Management, Action Plans, Program Management, Service Excellence, Experience Cloud (Customer Community), and platform experience capabilities. It also includes platform licenses for Self Service Portal access, Agent Console access, and Programs features.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Core Self Service Portal Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUCoreService", "EAndUCoreSelfServicePortal"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    },
    "experienceCloudSettings": {
      "enableExperienceCloud": true
    },
    "omniStudioSettings": {
      "enableOmniStudio": true
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud and EAndUCoreService features.
- Enables the EUPlatformSelfServicePortalAccess, EUAgentConsolePlatformAccess, and EUProgramsFeaturesPlatformAccess platform licenses.
- See [Self-Service Portal](https://help.salesforce.com/s/articleView?id=ind.energy_self_service_portal.htm) in Salesforce Help for more information.

## EAndUCoreService

Enables Energy & Utilities Core Service capabilities in your scratch org. This feature provisions the licenses required for the EU Cloud core data model, service excellence, Omnistudio, Product Catalog Management, Knowledge, and the Agent Console platform access. Use this feature when you need the full core Energy & Utilities data model and service reps capabilities.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Core Service Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUCoreService"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    },
    "omniStudioSettings": {
      "enableOmniStudio": true
    },
    "knowledgeSettings": {
      "enableKnowledge": true
    }
  }
}
```

### More Information

- Replaces the deprecated EAndUCoreAgentConsole feature. If you've previously used EAndUCoreAgentConsole, update your scratch org definition to use EAndUCoreService.
- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud and EAndUCoreTimeSheetService features.
- Enables the EUAgentConsolePlatformAccess platform license.
- See [Energy and Utilities Application Suite](https://help.salesforce.com/s/articleView?id=ind.energy_energy_and_utilities_cloud_application_suite.htm) in Salesforce Help for more information.

## EAndUCoreTimeSheetService

Enables Energy & Utilities Core Time Sheet Service capabilities in your scratch org. This feature provisions the licenses required for field service time sheet management, including Business Rules Engine (BRE), Field Service (with mobile, scheduling, and labor cost optimization), and Context Service capabilities. Use this feature to develop and test time sheet workflows for energy and utilities field service reps.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Core TimeSheet Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUCoreService", "EAndUCoreTimeSheetService"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    },
    "fieldServiceSettings": {
      "enableFieldService": true
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Must enable Field Service in your org. Make sure that Field Service settings are configured in your scratch org definition.
- Related to EnergyAndUtilitiesCloud and EAndUCoreService features.
- See [Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheet_automation_and_labor_cost_association.htm) in Salesforce Help for more information.

## EAndUDataKits

Enables Energy & Utilities Data features in your scratch org. This feature provisions the licenses required for using Commodity Data Kits, including Data 360 (CDP) capabilities, Data Spaces, segments and activations, and additional data storage. Use this feature to connect, harmonize, and analyze customer energy use data for sales and service at scale.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Data Kits Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUCoreService", "EAndUDataKits"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud and EAndUCoreService features.
- Enables the CdpDataSpaces platform license.
- Must enable Data Cloud in your org.
- See [Energy and Utilities Data Kit](https://help.salesforce.com/s/articleView?id=ind.energy_datacloud_datakit.htm) in Salesforce Help for more information.

## EAndUDigitalSales

Enables the Energy & Utilities Digital Sales org permission in your scratch org. This feature provisions the sales add-on license required for Energy & Utilities digital sales capabilities, including guided selling flows and sales-specific configurations for energy and utilities companies.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Digital Sales Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUDigitalSales"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud feature.
- See [Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_energyutilities_cloud_258980.htm) in Salesforce Help for more information.

## EAndUSelfServicePortal

Enables the Energy & Utilities Self Service Portal org permission in your scratch org. This feature provisions the licenses required for building customer-facing self-service portals, including Omnistudio, Business Rules Engine (BRE), Product Catalog Management, Action Plans, Program Management, and Experience Cloud (Customer Community) capabilities. Use this feature to develop and test self-service digital experiences for energy and utilities customers.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Self Service Portal Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUSelfServicePortal"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    },
    "experienceCloudSettings": {
      "enableExperienceCloud": true
    },
    "omniStudioSettings": {
      "enableOmniStudio": true
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud feature.
- Enables the EAndUCloudServiceAddOn, EAndUCloudCCAddOn, ActionPlansAddOn, ProgramManagementAddon, ProductCatalogManagementAddOn, ProductCatalogManagementViewerAddOn, ProductCatalogManagementCCAddOn, OmniStudioDesignerAddon, OmniStudioRuntimeAddon, OmniStudioRuntimeCCAddon, BREDesignerAddOn, BRERuntimeAddOn, BRECommunityAddon, and CustomerCommunity add-on licenses.
- See [Utility Self Service Portal](https://help.salesforce.com/s/articleView?id=ind.energy_t_utility_self_serve_portal_overview_298949.htm) in Salesforce Help for more information.

## EAOutputConnectors

Enable CRM Analytics Output Connectors.

### More Information

This scratch org requires the Dev Hub to have the EAOutputConnectors permission. See [Salesforce Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_salesforce.htm&type=5) in Salesforce Help for more details.

## EASyncOut

Enable CRM Analytics SyncOut.

### More Information

This scratch org requires the Dev Hub to have the EASyncOut permission. See [Sync Out for Snowflake](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_sync_out_snowflake.htm&type=5) in Salesforce Help for more details.

## EdPredictionM3Threshold

Sets the number of records in the payload to 10, after which the Einstein Discovery prediction service uses M3.

## EdPredictionTimeout

Sets the maximum duration of a single Einstein Discovery prediction to 100 milliseconds.

## EdPredictionTimeoutBulk

Sets the maximum duration of a single Einstein Discovery prediction when it runs in bulk to 10 milliseconds.

## EdPredictionTimeoutByomBulk

Sets the maximum duration of a single Bring Your Own Model (BYOM) Einstein Discovery prediction to 100 milliseconds.

## EducationCloud: VALUE

Enables use of Education Cloud.

### Supported Quantities

Maximum: 10; Multiplier: 1

### More Information

Standard set up steps are required after enabling this feature. See [Set Up Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_education_cloud_2.htm) in Salesforce Help for more information.

## Einstein1AIPlatform

Provides access to Einstein generative AI features such as Agentforce, Prompt Builder, Model Builder, and the Models API. To use generative AI features, you must also include einsteinGptSettings > enableEinsteinGptPlatform in the settings section of your scratch org definition file.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
  "orgName": "Agentforce scratch org",
  "edition": "Developer",
  "features": ["Einstein1AIPlatform"],
  "settings": {
      "einsteinGptSettings": {
          "enableEinsteinGptPlatform": true
      }
   }
}
```

### Additional Configuration for Prompt Builder

After you generate the scratch org, Prompt Builder isn’t available until you assign yourself the Manage Prompts permission in the scratch org.

When packaging a prompt template in second-generation packages, add the `EinsteinGPTPromptTemplateManager` permission set to the sfdx-project.json file. See [Considerations for Packaging Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_considerations_packaging.htm) in Salesforce Help for details.

### More Information

Available in Developer and Enterprise Edition scratch orgs.

Requires configuration using the Setup menu in the scratch org. Many generative AI features also require a Data Cloud license.

See [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) in Salesforce Help for more information.

## EinsteinAnalyticsPlus

Provides one CRM Analytics Plus license for the CRM Analytics platform.

## EinsteinArticleRecommendations

Provides licenses for Einstein Article Recommendations. Einstein Article Recommendations uses data from past cases to identify Knowledge articles that are most likely to help your customer service agents address customer inquiries.

### More Information

Available in Enterprise Edition scratch orgs.

Requires configuration using the Setup menu in the scratch org.

See [Set Up Einstein Article Recommendations ](https://help.salesforce.com/articleView?id=einstein_article_recommendations_set_up.htm&type=5)in Salesforce Help for more information.

## EinsteinDocReader

Provides the license required to enable and use Intelligent Form Reader in a scratch org. Intelligent Form Reader uses optical character recognition to automatically extract data with Amazon Textract.

### More Information

To use this scratch org feature, the Dev Hub org requires the EinsteinDocReader and SalesforceManagedIFR permissions. For information about Intelligent Form Reader, see [Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader.htm&type=5) in Salesforce Help.

## EinsteinRecommendationBuilder

Provides a license to create recommendations with Einstein Recommendation Builder. Einstein Recommendation Builder lets you build custom AI recommendations.

### More Information

Enabled in Developer and Enterprise Editions.

Requires configuration using the Setup menu in the scratch org. You also need the EinsteinRecommendationBuilderMetadata feature to use Einstein Recommendation Builder in scratch org.

## EinsteinSalesRepFdbk

Enables the Agentforce Sales Coach feature in an org. This scratch org feature also includes a large number of Einstein for Sales Generative AI features.

### More Information

The EinsteinSalesRepFdbk scratch org feature enables Agentforce for Sales standard actions, such as [Create Close Plan](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_close_plan.htm&language=en_US&type=5), [Get Product Pricing](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_product_pricing.htm&language=en_US&type=5), [Meeting Follow-Up Email](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&language=en_US&type=5), [Send Meeting Request](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_send_meeting_request.htm&language=en_US&type=5), [Identify Contact Role](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_contact_role.htm&language=en_US&type=5), [Identify Key Contacts](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_key_contacts.htm&language=en_US&type=5), [Find Similar Opportunities](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_find_similar_opportunities.htm&language=en_US&type=5), [Review My Day](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_review_my_day.htm&language=en_US&type=5), and [Find Contact Interactions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_find_contact_interactions.htm&language=en_US&type=5). It also enables Einstein Generative AI features, such as [Sales Call Summaries](https://help.salesforce.com/s/articleView?id=sales.eci_call_summaries.htm&type=5), [Call Explorer](https://help.salesforce.com/s/articleView?id=sales.eci_call_explorer.htm&type=5), [Generative Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.eci_gen_insights.htm&type=5), and [ Automatic Contact Enhancement](https://help.salesforce.com/s/articleView?id=sales.automatic_contact_enhancements.htm&type=5).

## EinsteinSearch

Provides the license required to use and enable Einstein Search features in a scratch org.

### More Information

Available in Professional and Enterprise Edition scratch orgs.

Requires configuration using the Setup menu in the scratch org.

## EinsteinVisits

Enables Consumer Goods Cloud. With Consumer Goods cloud, transform the way you collaborate with your retail channel partners. Empower your sales managers to plan visits and analyze your business’s health across stores. Also, allow your field reps to track inventory, take orders, and capture visit details using the Retail Execution mobile app.

## EinsteinVisitsED

Enables Einstein Discovery, which can be used to get store visit recommendations. With Einstein Visits ED, you can create a visit frequency strategy that allows Einstein to provide optimal store visit recommendations.

### More Information

See [Create a Visit Frequency Next Best Action Strategy](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_strategy.htm&type=5) in Salesforce Help.

## EmbeddedLoginForIE

Provides JavaScript files that support Embedded Login in IE11.

## EmergencyManagement

Enables Emergency Management objects in your Energy & Utilities scratch org. This feature provisions the licenses required for emergency and incident management capabilities, including Field Service (with scheduling, dispatcher, and mobile), and incident management. Use this feature to develop and test emergency response workflows for energy and utilities companies.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Emergency Management Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud", "EAndUCoreService", "EmergencyManagement"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    },
    "fieldServiceSettings": {
      "enableFieldService": true
    },
    "incidentManagementSettings": {
      "enableIncidentManagement": true
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EnergyAndUtilitiesCloud and EAndUCoreService features.
- Must enable Field Service in your org.
- See [Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_energyutilities_cloud_258980.htm) in Salesforce Help for more information.

## EmpPublishRateLimit\:VALUE

Increases the maximum number of standard-volume platform event notifications published per hour. Indicate a value between 1,000–10,000.

### Supported Quantities

1,000–10,000, Multiplier: 1

## EnablePRM

Enables the partner relationship management permissions for the org.

## EnableManageIdConfUI

Enables access to the LoginIP and ClientBrowser API objects to verify a user's identity in the UI.

## Enablement

Enables features for creating, taking, and tracking sales programs with Enablement. Business operations experts and sales leaders identify the revenue outcomes they want sales reps to achieve, such as increased average deal sizes or shorter ramp times. Then, they create programs that help sales reps work towards those outcomes as part of their daily work.

### More Information

- Provides 5 Enablement add-on licenses, where each license provides 1 seat of the Enablement permission set license and 1 seat of the Enablement Resources permission set license.
- Provides permission set groups, permission sets, and user permissions for managing and accessing sales programs data.
- Provides access to the Enablement Settings page in Setup, which provides guidance for assigning permissions and includes other optional configuration settings.

See [Sales Programs and Partner Tracks with Enablement](https://help.salesforce.com/s/articleView?id=sales.enablement.htm&type=5) in Salesforce Help and see the [Sales Programs and Partner Tracks with Enablement Developer Guide](https://developer.salesforce.com/docs/sales/enablement/overview) for more information.

## EnableSetPasswordInApi

Enables you to use `sf org generate password` to change a password without providing the old password.

## EncryptionStatisticsInterval\:VALUE

Defines the interval (in seconds) between encryption statistics gathering processes. The maximum value is 604,800 seconds (7 days). The default is once per 86,400 seconds (24 hours).

### Supported Quantities

0–60,4800, Multiplier: 1

### More Information

Requires enabling [PlatformEncryption](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#so_platformencryption) and some configuration using the Setup menu in the scratch org. See [Which User Permissions Does Shield Platform Encryption Require?](https://help.salesforce.com/articleView?id=security_pe_permissions.htm), and [Generate a Tenant Secret with Salesforce](https://help.salesforce.com/articleView?id=security_pe_ui_setup.htm) in Salesforce Help.

## EncryptionSyncInterval\:VALUE

Defines how frequently (in seconds) the org can synchronize data with the active key material. The default and maximum value is 604,800 seconds (7 days). To synchronize data more frequently, indicate a value, in seconds, equal to or larger than 0.

### Supported Quantities

0–604,800, Multiplier: 1

### More Information

Requires enabling [PlatformEncryption](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#so_platformencryption) and some configuration using the Setup menu in the scratch org. See [Which User Permissions Does Shield Platform Encryption Require?](https://help.salesforce.com/articleView?id=security_pe_permissions.htm), and [Generate a Tenant Secret with Salesforce](https://help.salesforce.com/articleView?id=security_pe_ui_setup.htm) in Salesforce Help.

## EnergyAndUtilitiesCloud

Enables the Energy & Utilities org permission in your scratch org. This feature provides the base Energy & Utilities capabilities, including the core service add-on license. Use this feature to develop and test Energy & Utilities solutions.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "EU Cloud Dev Org",
  "edition": "Developer",
  "features": ["EnergyAndUtilitiesCloud"],
  "settings": {
    "industriesSettings": {
      "energyAndUtilitiesSettings": {
        "enableEnergyAndUtilities": true
      }
    }
  }
}
```

### More Information

- Available in Developer and Enterprise scratch org editions.
- Related to EAndUDigitalSales, EAndUSelfServicePortal, and EAndUCoreService features.
- See [Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_energyutilities_cloud_258980.htm) in Salesforce Help for more information.

## Entitlements

Enables entitlements. Entitlements are units of customer support in Salesforce, such as phone support or web support that represent terms in service agreements.

## ERMAnalytics

Enables the ERM Analytics org perm in your scratch org.

### More Information

Provides 1 seat of the ERMAnalyticsPlus add-on license.

## EventLogFile

Enables API access to your org's event log files. The event log files contain information about your org’s operational events that you can use to analyze usage trends and user behavior.

## EntityTranslation

Enables translation of field data for Work Type Group, Service Territory, and Service Resource objects.

### More Information

To translate custom field data, also include the CustomFieldDataTranslation scratch org feature in your scratch org definition file. Not available in Professional, Partner Professional, Group, or Partner Group Edition orgs.

## ExcludeSAMLSessionIndex

Excludes Session Index in SAML sign-on (SSO) and single logout (SLO) flows.

### More Information

The ExcludeSAMLSessionIndex permission is off by default for all new and existing orgs. Enable this permission when Salesforce is the identity provider and you don’t want the session index to be sent during SAML SSO. Enable this permission when Salesforce is the service provider and you don’t want the session index to be sent during SLO. To turn on this feature, contact Salesforce Customer Support.

## Explainability

Enables an org to use Decision Explainer features.

For more information, see [Decision Explainer for Expression Set](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/decision_explainer_bre_parent.htm) in Salesforce developer documentation.

## ExpressionSetMaxExecPerHour

Enables an org to run a maximum of 500,000 expression sets per hour by using Connect REST API.

For more information, see [Expression Set](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_bre_expression_set.htm) in Salesforce developer documentation.

## ExternalIdentityLogin

Allows the scratch org to use Salesforce Customer Identity features associated with your External Identity license.

## FieldAuditTrail

Enables Field Audit Trail for the org and allows a total 60 tracked fields. By default, 20 fields are tracked for all orgs, and 40 more are tracked with Field Audit Trail.

### More Information

Previous name: RetainFieldHistory

## FieldService\:VALUE

Provides the Field Service license. Indicate a value between 1–25.

### Supported Quantities

1–25, Multiplier: 1

### More Information

Available in Enterprise Edition. Enabled by default in Developer Edition. See [Enable Field Service](https://help.salesforce.com/articleView?id=fs_enable.htm) in Salesforce Help for more information.

## FieldServiceAppointmentAssistantUser\:VALUE

Adds the Field Service Appointment Assistant permission set license. Indicate a value between 1–25.

### Supported Quantities

1–25, Multiplier: 1

### More Information

See [Setup Field Service Appointment Assistant](https://help.salesforce.com/s/articleView?language=en_US&id=sf.mfs_appointment_assistant_parent.htm) and [Assign Field Service Permissions](https://help.salesforce.com/articleView?id=pfs_set_profiles_perms.htm) in Salesforce Help for more information.

## FieldServiceDispatcherUser\:VALUE

Adds the Field Service Dispatcher permission set license. Indicate a value between 1–25.

### Supported Quantities

1–25, Multiplier: 1

### More Information

See [Assign Field Service Permissions](https://help.salesforce.com/articleView?id=pfs_set_profiles_perms.htm) in Salesforce Help for more information.

## FieldServiceLastMileUser\:VALUE

Adds the Field Service Last Mile permission set license. Indicate a value between 1–25.

### Supported Quantities

1–25, Multiplier: 1

## FieldServiceMobileExtension

Adds the Field Service Mobile Extension permission set license.

## FieldServiceMobileUser\:VALUE

Adds the Field Service Mobile permission set license. Indicate a value between 1–25.

### Supported Quantities

1–25, Multiplier: 1

### More Information

See [Assign Field Service Permissions](https://help.salesforce.com/articleView?id=pfs_set_profiles_perms.htm) in Salesforce Help for more information.

## FieldServiceSchedulingUser\:VALUE

Adds the Field Service Scheduling permission set license. Indicate a value between 1–25.

### Supported Quantities

1–25, Multiplier: 1

### More Information

See [Assign Field Service Permissions](https://help.salesforce.com/articleView?id=pfs_set_profiles_perms.htm) in Salesforce Help for more information.

## FinanceLogging

Adds Finance Logging objects to a scratch org. This feature is required for Finance Logging.

## FinancialServicesCommunityUser\:VALUE

Adds the Financial Services Insurance Community permission set license, and enables access to Financial Services insurance community components and objects. Indicate a value between 1–10.

### Supported Quantities

1–10, Multiplier: 1

## FinancialServicesInsuranceUser

Adds the Financial Services Insurance permission set license, and enables access to Financial Services insurance components and objects.

### More Information

See [Get Started with Financial Services Cloud for Insurance](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_insurance_landing.htm&type=5) in Salesforce Help.

## FinancialServicesUser\:VALUE

Adds the Financial Services Cloud Standard permission set license. This permission set enables access to Lightning components and the standard version of Financial Services Cloud. Also provides access to the standard Salesforce objects and custom Financial Services Cloud objects. Indicate a value between 1–10.

### Supported Quantities

1–10, Multiplier: 1

## FlowSites

Enables the use of flows in Salesforce Sites and customer portals.

## ForceComPlatform

Adds one Salesforce Platform user license.

## ForecastEnableCustomField

Enables custom currency and customer number fields for use as measures in forecasts based on opportunities.

### More Information

Available in Enterprise Edition and Unlimited Edition scratch orgs, and requires enabling Salesforce Forecasting in Setup. See [Salesforce Forecasting](https://help.salesforce.com/s/articleView?id=sales.forecasts3_intro.htm&type=5) in Salesforce Help for more information.

## FSCAlertFramework

Makes Financial Services Cloud Record Alert entities accessible in the scratch org.

### More Information

Provides 11 seats of the FSCComprehensivePsl user license and 11 seats of the FSCComprehensiveAddOn add-on license.

Requires that you install Financial Services Cloud and OmniStudio. See [Record Alerts](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_record_alerts.htm) in Financial Services Cloud Administrator Guide.

## FSCServiceProcess

Enables the Service Process Studio feature of Financial Service Cloud. Provides 10 seats each of the IndustriesServiceExcellenceAddOn and FinancialServicesCloudStardardAddOn licenses. To enable the feature, you must also turn on the StandardServiceProcess setting in Setup and grant users the AccessToServiceProcess permission.

## Fundraising

Gives users access to Nonprofit Cloud for Fundraising features and objects in Salesforce.

### Scratch Org Definition File

See [ Nonprofit Cloud for Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.NPC_FR_Nonprofit_Cloud_Fundraising.htm) in Salesforce Help for more information. To enable Fundraising, add these settings to your scratch org definition file.

**note:** The Fundraising licenses are assigned when the Fundraising feature is enabled in the scratch org.

```nolang
{
  "orgName": "Fundraising Org",
  "edition": "Enterprise",
  "features": [
    "AccountingSubledgerGrowthEdition",
    "IndustriesActionPlan",
    "AnalyticsQueryService",
    "PublicSectorAccess",
    "Fundraising",
    "IndustriesSalesExcellenceAddOn",
    "IndustriesServiceExcellenceAddOn",
    "MarketingUser",
    "ProgramManagement",
    "OmniStudioDesigner",
    "OmniStudioRuntime",
    "EnableSetPasswordInApi",
    "PersonAccounts"
  ],
  "settings": {
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
    },
    "IndustriesSettings": {
      "enableFundraising": true,
      "enableGiftEntryGrid": true,
      "enableGroupMembershipPref": true
    }
  }
}
```

## GenericStreaming

Enables Generic Streaming API for API version 36.0 and earlier.

### More Information

Available in Enterprise and Developer Edition scratch orgs.

## GenStreamingEventsPerDay\:VALUE

Increases the maximum number of delivered event notifications within a 24-hour period, shared by all CometD clients, with generic streaming for API version 36.0 and earlier. Indicate a value between 10,000–50,000.

### Supported Quantities

10,000–50,000, Multiplier: 1

## Grantmaking

Gives users access to Grantmaking features and objects in Salesforce and Experience Cloud.

### More Information

See [ Grantmaking](https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking.htm&type=5) in Salesforce Help for more information. To enable Grantmaking, add these settings to your scratch org definition file.

```nolang
{
  "features": ["Grantmaking"],
  "settings": {
    "IndustriesSettings": {
      "enableGrantmaking": true
    }
  }
}
```

## GuidanceHubAllowed

Enables the Guidance Center panel in Lightning Experience. The Guidance Center shows suggested and assigned content in the user’s flow of work. Suggested content is related to the app or page where the user is working. Assigned content includes guidance sets for Salesforce admins, links or Trailhead modules assigned to users with Learning Paths, and Enablement programs for sales reps.

### More Information

Not available in Group Edition scratch orgs.

To use this scratch org feature, the Dev Hub org requires the GuidanceHubAllowed permission. If this permission isn't enabled in the Dev Hub, contact Salesforce Customer Support.

See [Guidance Center](https://help.salesforce.com/s/articleView?id=platform.admin_guidancecenter_ov.htm&type=5) in Salesforce Help for more information.

## HealthCloudAddOn

Enables use of Health Cloud.

### More Information

See [Administer Health Cloud](https://help.salesforce.com/s/articleView?id=ind.healthcare_admin.htm&type=5) in Salesforce Help for more information.

## HealthCloudEOLOverride

Salesforce retired the Health Cloud CandidatePatient object in Spring ‘22 to focus on the more robust Lead object. This scratch org feature allows you to override that retirement and access the object.

### More Information

To use this scratch org feature, the Dev Hub org requires the HealthCloudEOLOverride permission. See [Candidate Patient Data Entity Retirement](https://help.salesforce.com/s/articleView?id=000391944&type=1) in Salesforce Help for more information.

## HealthCloudForCmty

Enables use of Health Cloud for Experience Cloud Sites.

### More Information

See [Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=ind.admin_communities.htm&type=5) in Salesforce Help for more information.

## HealthCloudMedicationReconciliation

Allows Medication Management to support Medication Reconciliation.

### More Information

See [Enable Medication Management to Perform Medication Reconciliation](https://help.salesforce.com/s/articleView?id=ind.admin_medication_management_enable.htm&type=5) in Salesforce Help for more information.

## HealthCloudPNMAddOn

Enables use of Provider Network Management.

### More Information

See [Provider Network Management](https://help.salesforce.com/s/articleView?id=ind.admin_provider_network_management.htm&type=5) in Salesforce Help for more information.

## HealthCloudUser

This enables the scratch org to use the Health Cloud objects and features equivalent to the Health Cloud permission set license for one user.

### More Information

See [Assign Health Cloud Permission Sets and Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.admin_permissionset_licenses_assign.htm&type=5) in Salesforce Help for more information.

## HighVelocitySales

Provides Sales Engagement licenses and enables Salesforce Inbox. Sales Engagement optimizes the inside sales process with a high-productivity workspace. Sales managers can create custom sales processes that guide reps through handling different types of prospects. And sales reps can rapidly handle prospects with a prioritized list and other productivity-boosting features. The Sales Engagement feature can be deployed in scratch orgs, but the settings for the feature can’t be updated through the scratch org definition file. Instead, configure settings directly in the Sales Engagement app.

## HighVolumePlatformEventAddOn

Increases the daily delivery allocation of high-volume platform events or change data capture events by 100,000 events. This scratch org feature simulates the purchase of an add-on. If the org has the `HighVolumePlatformEventAddOn`, the daily allocation is flexible and isn’t enforced strictly to allow for usage peaks.

### More Information

See [Platform Event Allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm) in the _Platform Events Developer Guide_.

## HLSAnalytics

Enables the HLS Analytics org perm in scratch orgs.

### More Information

Provides 1 seat of the HealthCareAnalyticsPlus add-on license.

## HoursBetweenCoverageJob\:VALUE

The frequency in hours when the sharing inheritance coverage report can be run for an object. Indicate a value between 1–24.

### Supported Quantities

1–24, Multiplier: 1

## IdentityProvisioningFeatures

Enables use of Salesforce Identity User Provisioning.

## IgnoreQueryParamWhitelist

Ignores allowlisting rules for query parameter filter rules. If enabled, you can add any query parameter to the URL.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## IndustriesActionPlan

Provides a license for Action Plans. Action Plans allow you to define the tasks or document checklist items for completing a business process.

### More Information

Previous name: ActionPlan.

For more information and configuration steps, see [Enable Actions Plans](https://help.salesforce.com/articleView?id=fsc_action_plans.htm) in Salesforce Help.

## IndustriesBranchManagement

Branch Management lets branch managers and administrators track the work output of branches, employees, and customer segments in Financial Services Cloud.

### More Information

Provides the Branch Management add-on license and user permissions, plus 11 seats of the FSCComprehensivePsl user license and 11 seats of the FSCComprehensiveAddOn add-on license.

Requires that you install Financial Services Cloud. See [Branch Management](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_branch.htm) in Financial Services Cloud Administrator Guide.

## IndustriesCompliantDataSharing

Grants users access to participant management and advanced configuration for data sharing to improve compliance with regulations and company policies.

### More Information

Provides 1 seat of the FinancialServicesCloudStandardAddOn add-on license.

Requires that you install Financial Services Cloud. See [Compliant Data Sharing](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_cds.htm) in _Financial Services Cloud Administrator Guide_.

## IndustriesMfgAdvncdAccFrcs

Enables Advanced Account Forecasting. With Advanced Account Forecasting, generate comprehensive, multi-horizon forecasts for sales, operations, inventory, service, and other aspects of your business. Tailor your forecasting configurations to your objectives to generate accurate, relevant forecasts.

### More Information

See [Create Holistic, Multi-Enterprise Forecasts with Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_parent_concept.htm&type=5) in Salesforce Help for more information.

## IndustriesMfgPartnerVisitMgmt

Enables Partner Visit Management. Partner Visit Management helps sales managers in your company schedule visits to partner and distributor locations. Sales managers can use those visits to monitor performance, arrange for periodic check-ins, conduct trainings, upsell and cross-sell products, and follow up on sales agreement renewals and warranty expiration.

### More Information

See [Partner Visit Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_container.htm&type=5) in Salesforce Help for more information.

## IndustriesMfgProgram

Enables Program Based Business. With Program Based Business, program managers can manage the end-to-end lifecycle of a program where they derive forecasts based on their customers’ forecasts, transform these forecasts into business opportunities, and convert those opportunities into run-rate business. Program based business is common across multiple industries such as process, aerospace, defense, automotive, engineer-to-order, and make-to-order environments.

### More Information

See [Learn About Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_parent_concept.htm&type=5) in Salesforce Help for more information.

## IndustriesMfgRebates

Enables Rebate Management. Manage incentive programs, track rebate attainment, automate payouts, and gain insights into sales performance and program effectiveness.

### More Information

See [Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.rebates_admin_parent.htm) in Salesforce Help for more information.

## IndustriesMfgTargets

Enables Sales Agreements. With Sales Agreements, you can negotiate purchase and sale of products over a continued period. You can also get insights into products, prices, discounts, and quantities. And you can track your planned and actual quantities and revenues with real-time updates from orders and contracts.

### More Information

See [Track Sales Compliance with Sales Agreements](https://help.salesforce.com/articleView?id=sa_admin_parent_concept.htm&type=5) in Salesforce Help for more information.

## IndustriesManufacturingCmty

Provides the Manufacturing Sales Agreement for the Community permission set license, which is intended for the usage of partner community users. It also provides access to the Manufacturing community template for admins users to create communities.

### More Information

See [Improve Partner Collaboration with Communities](https://help.salesforce.com/articleView?id=sa_admin_communityoverview_concept.htm&type=5) in Salesforce Help for more information.

## IndustriesMfgAccountForecast

Enables Account Forecast. With Account Forecast, you can generate forecasts for your accounts based on orders, opportunities, and sales agreements. You can also create formulas to calculate your forecasts per the requirements of your company.

### More Information

See [Create Account Forecasts to Enhance Your Planning](https://help.salesforce.com/articleView?id=af_admin_parent_concept.htm&type=5) in Salesforce Help for more information.

## InsightsPlatform

Enables the CRM Analytics Plus license for CRM Analytics.

## InsuranceCalculationUser

Enables the calculation feature of Insurance. Provides 10 seats each of the BRERuntimeAddOn and OmniStudioRuntime licenses. Also, provides one seat each of the OmniStudio and BREPlatformAccess licenses.

## InsuranceClaimMgmt

Enables claim management features. Provides one seat of the InsuranceClaimMgmtAddOn license.

### More Information

See [Manage Claims](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_617267.htm&type=5) in Salesforce Help for more information.

## InsurancePolicyAdmin

Enables policy administration features. Provides one seat of the InsurancePolicyAdministrationAddOn license.

### More Information

See [Manage Insurance Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_administration_621128.htm&type=5) in Salesforce Help for more information.

## IntelligentDocumentReader

Provides the license required to enable and use Intelligent Document Reader in a scratch org. Intelligent Document Reader uses optical character recognition to automatically extract data with Amazon Textract by using your AWS account.

### More Information

To use this scratch org feature, the Dev Hub org requires the EinsteinDocReader and BYOAForIFR permissions. For information about Intelligent Document Reader, see [Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader.htm&type=5) in Salesforce Help.

## InvestigativeCaseManagement

Enables the objects, features, and permissions for managing investigative cases, including evidence management and case proceedings, in Public Sector Solutions.

### Sample Scratch Org Definition File

To enable InvestigativeCaseManagement, add these features and settings to your scratch org definition file.

```nolang
{
    "orgName": "ICM Org",
    "edition": "Developer",
    "features": [
    "InvestigativeCaseManagement:2"
    ],
    "settings": {
    "lightningExperienceSettings": {
    "enableS1DesktopEnabled": true
    },
    "mobileSettings": {
    "enableS1EncryptedStoragePref2": false
    },
    "industriesSettings": {
    "enableCarePlansPreference": true,
    "enableBenefitManagementPreference": true,
    "enableTimelinePref": true,
    "enableGroupMembershipPref": true,
    "enableIndustriesAssessment": true,
    "enableDiscoveryFrameworkMetadata": true,
    "enableInteractionSummaryPref": true,
    "enableEnhancedUIForISPref": true,
    "enableInteractionCstmSharingPref": true,
    "enableCaseProceedingsPref": true,
    "enableEvidenceManagementPref": true,
    "enableInvestigativeCaseMgmntPrf": true,
    "enableDisbursementPreference": true,
    "enableCaseReferralPref": true
    }
    }
    }
```

## InvoiceManagement

Enables access to all the Billing features and objects that are available with the Revenue Cloud Advanced license in the scratch org.

### More Information

- Available in Enterprise, Unlimited, and Developer Edition scratch orgs.
- Provides 10 seats of BillingAddOn add-on licenses.
- [Enable Billing in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_setup_enable.htm&type=5) and [turn on the required Billing settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_billingsettings.htm?q=billing).
- Provides [permission sets](https://help.salesforce.com/s/articleView?id=ind.billing_permission_sets.htm&type=5) to access Billing features.
- See [Manage Billing in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing.htm&type=5) for more information.

### Scratch Org Definition File

To enable InvoiceManagement, add these settings to your scratch org definition file.

```nolang
{
  "orgName": "<Org Name>",
  "adminEmail":"<Admin Email Address>"
  "edition": "<Edition Name>",
  "features": [
    "InvoiceManagement"
    "EnableSetPasswordInApi"
  ],
  "settings": {
    "billingSettings": {
      "enableBillingSetup": true
    },
   "lightningExperienceSettings": {
        "enableS1DesktopEnabled": true
      }
  }
}
```

## Interaction

Enables flows. A flow is the part of Salesforce Flow that collects data and performs actions in your Salesforce org or an external system. Salesforce Flow provides two types of flows: screen flows and autolaunched flows.

### More Information

Requires configuration in the Setup menu of the scratch org.

## InvocableActionExt

Enables the use of InvocableActionExtension metadata to customize how Apex invocable action inputs appear in Flow Builder.

### More Information

Use InvocableActionExtension metadata files to add standard additional attributes to your Apex invocable action. These standard additional attributes customize the action configuration experience in Flow Builder by controlling input parameter behavior, appearance, and validation.

InvocableActionExtension metadata components have the suffix `.invocableactionextension`. Store these metadata components in the `invocableactionextensions` folder. This metadata type is available in API version 65.0 and later.

For more information about InvocableActionExtension, see [InvocableActionExtension](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_invocableactionextension.htm) in the Metadata API Developer Guide.

## IoT

Enables IoT so the scratch org can consume platform events to perform business and service workflows using orchestrations and contexts.

### More Information

Also requires Metadata API Settings in the scratch org definition file.

## JigsawUser

Provides one license to Jigsaw features.

## Knowledge

Enables Salesforce Knowledge and gives your website visitors, clients, partners, and service agents the ultimate support tool. Create and manage a knowledge base with your company information, and securely share it when and where it's needed. Build a knowledge base of articles that can include information on process, like how to reset your product to its defaults, or frequently asked questions.

### More Information

See [Salesforce Knowledge](https://help.salesforce.com/articleView?id=knowledge_whatis.htm&type=5) in Salesforce Help for more information.

## LegacyLiveAgentRouting

Enables legacy Live Agent routing for Chat. Use Live Agent routing to chat in Salesforce Classic. Chats in Lightning Experience must be routed using Omni-Channel.

## LifeSciencesCloudForCustomerEngagement

Enables use of Life Sciences Cloud for Customer Engagement.

### More Information

See [Agentforce Life Sciences](https://help.salesforce.com/s/articleView?id=ind.admin_life_sciences.htm&type=5) in Salesforce Help for more information.

## LightningSalesConsole

Adds one Lighting Sales Console user license.

## LightningScheduler

Enables Lightning Scheduler. Lightning Scheduler gives you tools to simplify appointment scheduling in Salesforce. Create a personalized experience by scheduling customer appointments—in person, by phone, or by video—with the right person at the right place and time.

### More Information

See [Manage Appointments with Lightning Scheduler ](https://help.salesforce.com/articleView?id=ls_overview.htm&type=5)in Salesforce Help for more information.

## LightningServiceConsole

Assigns the Lightning Service Console License to your scratch org so you can use the Lightning Service Console and access features that help manage cases faster.

### More Information

See [Lightning Service Console](https://help.salesforce.com/articleView?id=console_lex_service_intro.htm) in Salesforce Help for more information.

## LiveAgent

Enables Chat for Service Cloud. Use web-based chat to quickly connect customers to agents for real-time support.

## LiveMessage

Enables Messaging for Service Cloud. Use Messaging to quickly support customers using apps such as SMS text messaging and Facebook Messenger.

## LongLayoutSectionTitles

Allows page layout section titles to be up to 80 characters.

### More Information

To turn on this feature, contact Salesforce Customer Support.

## LoyaltyAnalytics

Enables Analytics for Loyalty license. The Analytics for Loyalty app gives you actionable insights into your loyalty programs.

### More Information

See [Analytics for Loyalty](https://help.salesforce.com/s/articleView?id=xcloud.analytics_loyalty_deploy_and_use.htm&type=5) in Salesforce Help for more information.

## LoyaltyEngine

Enables Loyalty Management Promotion Setup license. Promotion setup allows loyalty program managers to create loyalty program processes. Loyalty program processes help you decide how incoming and new Accrual and Redemption-type transactions are processed.

### More Information

See [Create Processes with Promotion Setup](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup.htm&type=5) in Salesforce Help for more information.

## LoyaltyManagementStarter

Enables the Loyalty Management - Starter license. Create loyalty programs and set up loyalty program-specific processes that allow you to recognize, rewards, and retain customers.

### More Information

See [Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyaltyoverview.htm&type=5) in Salesforce Help for more information.

## LoyaltyMaximumPartners\:VALUE

Increases the number of loyalty program partners that can be associated with a loyalty program in an org where the Loyalty Management - Starter license is enabled. The default and maximum value is 1.

### Supported Quantities

0–1, Multiplier: 1

## LoyaltyMaximumPrograms\:VALUE

Increases the number of loyalty programs that can be created in an org where the Loyalty Management - Starter license is enabled. The default and maximum value is 1.

### Supported Quantities

0–1, Multiplier: 1

## LoyaltyMaxOrderLinePerHour\:VALUE

Increases the number of order lines that can be cumulatively processed per hour by loyalty program processes. Indicate a value between 1–3,500,000.

### Supported Quantities

1–3,500,000, Multiplier: 1

## LoyaltyMaxProcExecPerHour\:VALUE

Increases the number of transaction journals that can be processed by loyalty program processes per hour. Indicate a value between 1–500,000.

### Supported Quantities

1–500,000, Multiplier: 1

## LoyaltyMaxTransactions\:VALUE

Increases the number of Transaction Journal records that can be processed. Indicate a value between 1–50,000,000.

### Supported Quantities

1–50,000,000, Multiplier: 1

## LoyaltyMaxTrxnJournals\:VALUE

Increases the number of Transaction Journal records that can be stored in an org that has the Loyalty Management - Start license enabled.

### Supported Quantities

1–25,000,000, Multiplier: 1

### More Information

See [Transaction Journal Limits](https://help.salesforce.com/s/articleView?id=sf.transaction_journal_limit_starter.htm) in Salesforce Help for more information.

## Macros

Enables macros in your scratch org. After enabling macros, add the macro browser to the Lightning Console so you can configure predefined instructions for commonly used actions and apply them to multiple posts at the same time.

### More Information

See [Set Up and Use Macros](https://help.salesforce.com/articleView?id=macros_def.htm) in Salesforce Help for more information.

## MarketingCloud

Provides licenses for Marketing Cloud Advanced edition. These licenses provide access to campaigns, flows, emails, forms, landing pages, and consent management features. You can send up to 20 emails per day from a scratch org.

### Scratch Org Definition File

```nolang
{
   "features": [
      "MarketingCloud",
      "CustomerDataPlatform",
      "CustomerDataPlatformLite",
      "EnableSetPasswordInApi",
   ],
   "settings": {
      "customerDataPlatformSettings": {
         "enableCustomerDataPlatform": true
      },
      "lightningExperienceSettings": {
         "enableS1DesktopEnabled": true
      },
      "mobileSettings": {
         "enableS1EncryptedStoragePref2": false
      }
   }
}
```

### More Information

Marketing Cloud Advanced edition uses Data 360 to store engagement events, create segments, personalize messages, process decisions in flows, and generate analytics. Salesforce ISVs that develop apps for Marketing Cloud Advanced edition must have the Data Cloud Scratch Org permission enabled in their Partner Business Orgs.

To turn on Data 360 in your scratch org, create a case with [Salesforce Partner Support](https://partners.salesforce.com/). Use this template as a guide for your request, replacing `{your_org_id_here}` with the ID of your Partner Business Org:

- **Subject**: `Enable Data Cloud for scratch orgs in Dev Hub`
- **Description**: `Please enable Data Cloud scratch org permissions on my Partner Business Org. My org ID is {your_org_id_here}`
- **Product and Topic**: `Partner Programs & Benefits (License Request - Trial/Dev Org)`

After Salesforce Partner Support completes your request, add the `CustomerDataPlatform` and `CustomerDataPlatformLite` features to the definition file for your scratch org.

## MarketingUser

Provides access to the Campaigns object. Without this setting, Campaigns are read-only.

## MaterialityAssessment

Provides the permission set licenses and permission sets required to configure materiality assessment in Net Zero Cloud.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
    "orgName": "NZC Package Dev",
    "edition": "Enterprise",
    "features": [
      "DisclosureFramework",
      "DocGen",
      "DocGenDesigner",
      "DocGenInd",
      "OmnistudioDesigner",
      "OmnistudioRuntime",
      "SurveyAdvancedFeatures",
      "SustainabilityApp",
      "MaterialityAssessment:1"
    ],
    "settings": {
      "industriesSettings": {
        "enableGnrcDisclsFrmwrk": true,
        "enableIndustriesAssessment": true,
        "enableSustainabilityCloud": true,
        "enableSCCarbonAccounting": true,
        "enableSCSNGManagement": true,
        "enableMaterialityAssessment": true,
        "enableInformationLibrary": true
    }
  }
}
```

### More Information

For configuration steps, see [Configure Net Zero Cloud](https://help.salesforce.com/s/articleView?id=netzero_admin.htm) and [Enable the Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm) in the Set Up and Maintain Net Zero Cloud guide in Salesforce Help.

## MaxActiveDPEDefs\:VALUE

Increases the number of Data Processing Engine definitions that can be activated in the org. Indicate a value between 1–50.

### Supported Quantities

1–50, Multiplier: 1

## MaxApexCodeSize\:VALUE

Limits the non-test, unmanaged Apex code size (in MB). To use a value greater than the default value of 10, contact Salesforce Customer Support.

## MaxAudTypeCriterionPerAud

Limits the number of audience type criteria available per audience. The default value is 10.

## MaxCustomLabels\:VALUE

Limits the number of custom labels (measured in thousands). Setting the limit to 10 enables the scratch org to have 10,000 custom labels. Indicate a value between 1–15.

### Supported Quantities

1–15, Multiplier: 1,000

## MaxDatasetLinksPerDT\:VALUE

Increases the number of dataset links that can be associated with a decision table. Indicate a value between 1–3.

### Supported Quantities

1–3, Multiplier: 1

## MaxDataSourcesPerDPE\:VALUE

Increases the number of Source Object nodes a Data Processing Engine definition can contain. Indicate a value between 1–50.

### Supported Quantities

1–50, Multiplier: 1

## MaxDecisionTableAllowed\:VALUE

Increases the number of decision tables rules that can be created in the org. Indicate a value between 1–30.

### Supported Quantities

1–30, Multiplier: 1

## MaxFavoritesAllowed\:VALUE

Increases the number of Favorites allowed. Favorites allow users to create a shortcut to a Salesforce Page. Users can view their Favorites by clicking the Favorites list dropdown in the header. Indicate a value between 0–200.

### Supported Quantities

0–200, Multiplier: 1

## MaxFieldsPerNode\:VALUE

Increases the number of fields a node in a Data Processing Engine definition can contain. Indicate a value between 1–500.

### Supported Quantities

1–500, Multiplier: 1

## MaxInputColumnsPerDT\:VALUE

Increases the number of input fields a decision table can contain. Indicate a value between 1–10.

### Supported Quantities

1–10, Multiplier: 1

## MaxLoyaltyProcessRules\:VALUE

Increases the number of loyalty program process rules that can be created in the org. Indicate a value between 1–20.

### Supported Quantities

1–20, Multiplier: 1

## MaxNodesPerDPE\:VALUE

Increases the number of nodes that a Data Processing Engine definition can contain. Indicate a value between 1–500.

### Supported Quantities

1–500, Multiplier: 1

## MaxNoOfLexThemesAllowed\:VALUE

Increases the number of Themes allowed. Themes allow users to configure colors, fonts, images, sizes, and more. Access the list of Themes in Setup, under Themes and Branding. Indicate a value between 0–300.

### Supported Quantities

0–300, Multiplier: 1

## MaxOutputColumnsPerDT\:VALUE

Increases the number of output fields a decision table can contain. Indicate a value between 1–5.

### Supported Quantities

1–5, Multiplier: 1

## MaxSourceObjectPerDSL\:VALUE

Increases the number of source objects that can be selected in a dataset link of a decision table. Indicate a value between 1–5.

### Supported Quantities

1–5, Multiplier: 1

## MaxStreamingTopics\:VALUE

Increases the maximum number of delivered PushTopic event notifications within a 24-hour period, shared by all CometD clients. Indicate a value between 40–100.

### Supported Quantities

40–100, Multiplier: 1

## MaxUserNavItemsAllowed\:VALUE

Increases the number of navigation items a user can add to the navigation bar. Indicate a value between 0–500.

### Supported Quantities

0–500, Multiplier: 1

## MaxUserStreamingChannels\:VALUE

Increases the maximum number of user-defined channels for generic streaming. Indicate a value between 20–1,000.

### Supported Quantities

20–1,000, Multiplier: 1

## MaxWishlistsItemsPerWishlist

Limits the number of wishlist items per wishlist. The default value is 500.

### More Information

For more information, see Salesforce Help at [Salesforce B2B Commerce and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&type=5)

## MaxWishlistsPerStoreAccUsr

Limits the number of wishlists allowed per store, account, and user. The default value is 100.

For example, if User1 is associated with Store1 and Store2, and has access to Account1 and Account2, then the wishlist limit is the same for the combinations of User1 with Store1 and Account1, User1 with Store2 and Account2, and User1 with Store1 and Account2.

### More Information

For more information, see Salesforce Help at [Salesforce B2B Commerce and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&type=5).

## MaxWritebacksPerDPE\:VALUE

Increases the number of Writeback Object nodes a Data Processing Engine definition can contain. Indicate a value between 1–50.

### Supported Quantities

1–10, Multiplier: 1

## MedVisDescriptorLimit\:VALUE

Increases the number of sharing definitions allowed per record for sharing inheritance to be applied to an object. Indicate a value between 150–1,600.

### Supported Quantities

150–1,600, Multiplier: 1

## MinKeyRotationInterval

Sets the encryption key material rotation interval at once per 60 seconds. If this feature isn't specified, the rotation interval defaults to once per 604,800 seconds (7 days) for Search Index key material, and once per 86,400 seconds (24 hours) for all other key material.

### More Information

Requires enabling [PlatformEncryption](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#so_platformencryption) and some configuration using the Setup menu in the scratch org. See [Which User Permissions Does Shield Platform Encryption Require?](https://help.salesforce.com/articleView?id=security_pe_permissions.htm) and [Generate a Tenant Secret with Salesforce](https://help.salesforce.com/articleView?id=security_pe_ui_setup.htm) in Salesforce Help.

## MobileExtMaxFileSizeMB\:VALUE

Increases the file size (in megabytes) for Field Service Mobile extensions. Indicate a value between 1–2,000.

### Supported Quantities

1–2,000, Multiplier: 1

## MobileSecurity

Enables Enhanced Mobile Security. With Enhanced Mobile Security, you can control a range of policies to create a security solution tailored to your org’s needs. You can limit user access based on operating system versions, app versions, and device and network security. You can also specify the severity of a violation.

## MobileVoiceAndLLM

Allows mobile apps to download large language models (LLMs) and voice models for offline use from the model store service. Normally, mobile apps have access to the model store service when Einstein is enabled, but the MobileVoiceAndLLM scratch org feature enables offline voice without requiring orgs to fully enable Einstein.

### Sample Scratch Org Definition File

This sample scratch org definition file enables MobileVoiceAndLLM. Additionally, the sample scratch org definition configures lightningExperienceSettings and mobileSettings.

```nolang
{
  "orgName": "Acme",
  "edition": "Developer",
  "features": ["MobileVoiceAndLLM"],
  "settings": {
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
    },
    "mobileSettings": {
      "enableS1EncryptedStoragePref2": false
    }
  }
}
```

## MultiLevelMasterDetail

Allows the creation a special type of parent-child relationship between one object, the child, or detail, and another object, the parent, or master.

## MutualAuthentication

Requires client certificates to verify inbound requests for mutual authentication.

## MyTrailhead

Enables access to a myTrailhead enablement site in a scratch org.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
  "orgName": "Acme",
  "edition": "Enterprise",
  "features": ["MyTrailhead"],
  "settings": {
    "trailheadSettings": {
      "enableMyTrailheadPref": true
    }
  }
}

```

### More Information

Salesforce Help: [Enablement Sites (myTrailhead)](https://help.salesforce.com/s/articleView?id=sales.mth_intro.htm&type=5)

## NonprofitCloudCaseManagementUser

Provides the permission set license required to use and configure the Salesforce.org Nonprofit Cloud Case Management managed package. You can then install the package in the scratch org.

### More Information

For installation and configuration steps, see [Salesforce.org Nonprofit Cloud Case Management](https://powerofus.force.com/s/article/CM-Documentation).

## NumPlatformEvents\:VALUE

Increases the maximum number of platform event definitions that can be created. Indicate a value between 5–20.

### Supported Quantities

5–20, Multiplier: 1

## ObjectLinking

Create rules to quickly link channel interactions to objects such as contacts, leads, or person accounts for customers (Beta).

## OmnistudioMetadata

Enables Omnistudio metadata API. Using this API, customers can deploy and retrieve Omnistudio components programmatically.

For more information, see [Enable OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5).

## OmnistudioRuntime

Enables business users to execute OmniScripts, DataMappers, FlexCards, and so on in the employee facing applications.

## OmnistudioDesigner

Enables administrator or developer to create new OmniScripts/ DataMappers / Integration Procedures instances.

## OrderManagement

Provides the Salesforce Order Management license. Order Management is your central hub for handling all aspects of the order lifecycle, including order capture, fulfillment, shipping, payment processing, and servicing.

### More Information

Available in Enterprise and Developer Edition scratch orgs.

If you want to configure Order Management to use any of these features, enable it in your scratch org:

- MultiCurrency
- PersonAccounts
- ProcessBuilder
- StateAndCountryPicklist

Requires configuration using the Setup menu in the scratch org. For installation and configuration steps, see _Salesforce Help_: [Salesforce Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_order_management.htm&type=5).

**note:** The implementation process includes turning on several Order and Order Management feature toggles in Setup. In a scratch org, you can turn them on by including metadata settings in your scratch org definition file. For details about these settings, see [OrderSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_ordersettings.htm) and [OrderManagementSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_ordermanagementsettings.htm) in the _Metadata API Developer Guide_.

## OrderSaveLogicEnabled

Enables scratch org support for New Order Save Behavior. OrderSaveLogicEnabled supports only New Order Save Behavior. If your scratch org needs both Old and New Order Save Behavior, use OrderSaveBehaviorBoth.

### Scratch Org Definition File

To enable OrderSaveLogicEnabled, update your scratch org definitions file.

```nolang
{
  "features": ["OrderSaveLogicEnabled"],
  "settings": {
    "orderSettings": {
      "enableOrders": true
    }
  }
}
```

## OrderSaveBehaviorBoth

Enables scratch org support for both New Order Save Behavior and Old Order Save Behavior.

### Scratch Org Definition File

To enable OrderSaveLogicEnabled, update your scratch org definitions file.

```nolang
{
  "features": ["OrderSaveBehaviorBoth"],
  "settings": {
    "orderSettings": {
      "enableOrders": true
    }
  }
}
```

## OutboundMessageHTTPSession

Enables using HTTP endpoint URLs in outbound message definitions that have the Send Session ID option selected.

## OutcomeManagement

Gives users access to Outcome Management features and objects in Salesforce and Experience Cloud.

### More Information

See [ Outcome Management](https://help.salesforce.com/s/articleView?id=ind.outcome_management.htm&type=5) in Salesforce Help for more information. To enable Outcome Management, add these settings to your scratch org definition file.

```nolang
{
  "features": ["OutcomeManagement"],
  "settings": {
    "IndustriesSettings": {
      "enableOutcomes": true
    }
  }
}
```

## PardotScFeaturesCampaignInfluence

Enables additional campaign influence models, first touch, last touch, and even distribution for Pardot users.

## PersonAccounts

Enables person accounts in your scratch org.

### More Information

Available in Enterprise and Developer Edition scratch orgs.

## PipelineInspection

Enables Pipeline Inspection. Pipeline Inspection is a consolidated pipeline view with metrics, opportunities, and highlights of recent changes.

### More Information

Available in Enterprise Edition scratch orgs. To enable Pipeline Inspection in your scratch org, add this setting in your scratch org definition file.

```nolang
"settings": {
    ...
    "opportunitySettings": {
      "enablePipelineInspectionFlow": true
    },
    ...
  }
```

## PlatformCache

Enables Platform Cache and allocates a 3 MB cache. The Lightning Platform Cache layer provides faster performance and better reliability when caching Salesforce session and org data.

### More Information

See [Platform Cache](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_cache_namespace_overview.htm) in the Apex Developer Guide for more information.

## PlatformConnect\:VALUE

Enables Salesforce Connect and allows your users to view, search, and modify data that's stored outside your Salesforce org. Indicate a value from 1–5.

### Supported Quantities

1–5, Multiplier: 1

## PlatformEncryption

Shield Platform Encryption encrypts data at rest. You can manage key material and encrypt fields, files, and other data.

## PlatformEventsPerDay\:VALUE

Increases the maximum number of delivered standard-volume platform event notifications within a 24-hour period, shared by all CometD clients. Indicate a value between 10,000–50,000.

### Supported Quantities

10,000–50,000, Multiplier: 1

## ProcessBuilder

Enables Process Builder, a Salesforce Flow tool that helps you automate your business processes.

### More Information

Requires configuration in the Setup menu of the scratch org.

See [Process Builder](https://help.salesforce.com/articleView?id=process_overview.htm) in Salesforce Help for more information.

## ProductsAndSchedules

Enables product schedules in your scratch org. Enabling this feature lets you create default product schedules on products. Users can also create schedules for individual products on opportunities.

## ProductCatalogManagementAddOn

Enables read-write access to Product Catalog Management features and objects.

### More Information

Available in Developer and Enterprise scratch org editions. Provides 1 Product Catalog Management add-on license.

## ProductCatalogManagementViewerAddOn

Enables read access to Product Catalog Management features and objects.

### More Information

Available in Developer and Enterprise scratch org editions. Provides 1 Product Catalog Management Viewer add-on license.

## ProductCatalogManagementPCAddOn

Enables read access to Product Catalog Management features and objects for Partner Community Users in scratch orgs.

### More Information

- Available in Developer and Enterprise scratch org editions.
- Provides 1 Product Catalog Management add-on license.
- Requires a partner community user to be set up. The partner community user must be granted the Product Catalog Management Partner Community add-on license.

## ProgramManagement

Enables access to all Program Management and Case Management features and objects.

### More Information

To enable ProgramManagement, add these settings to your scratch org definition file.

```nolang
{
  "orgName": "Sample Org" ,
  "edition": "Enterprise",
  "features": ["ProgramManagement"],
  "settings": {
    "IndustriesSettings": {
      "enableBenefitManagementPreference": true,
      "enableBenefitAndGoalSharingPref": true,
      "enableCarePlansPreference": true
    }
  }
}
```

Alternatively, enable the settings in the org manually. See [Enable Program Management](https://help.salesforce.com/s/articleView?id=sfdo.NPC_PM_Enable_Program_Management.htm) in Salesforce Help.

## ProviderFreePlatformCache

Provides 3 MB of free Platform Cache capacity for security-reviewed managed packages. This feature is made available through a capacity type called Provider Free capacity and is automatically enabled in Developer Edition orgs. Allocate the Provider Free capacity to a Platform Cache partition and add it to your managed package.

### More Information

See [Set Up a Platform Cache Partition with Provider Free Capacity](https://help.salesforce.com/articleView?id=data_platform_cache_setup_provider_capacity.htm&type=5) in Salesforce Help for more information.

## ProviderManagement

Enables the objects, features, and permissions for managing provider networks, care plans, and service delivery in Public Sector Solutions.

### Sample Scratch Org Definition File

To enable ProviderManagement, add these features and settings to your scratch org definition file.

```nolang
{
    "orgName": "Provider Management Org",
    "edition": "Developer",
    "features": ["ProviderManagement:2"],
    "settings": {
    "lightningExperienceSettings": {
    "enableS1DesktopEnabled": true
    },
    "mobileSettings": {
    "enableS1EncryptedStoragePref2": false
    },
    "IndustriesSettings": {
    "enableBenefitAndGoalSharingPref": true,
    "enableBenefitManagementPreference": true,
    "enableCarePlansPreference": true,
    "enableCaseReferralPref": true,
    "enableProviderManagementPref": true,
    "enableProviderMgmtSharingPref": true,
    "enableDisbursementPreference": true
    }
    }
    }
```

## PSSAssetManagement

Enables the objects, features, and permissions for managing assets in Public Sector Solutions.

### Sample Scratch Org Definition File

To enable PSSAssetManagement, add these features and settings to your scratch org definition file.

```nolang
{
    "orgName": "PSS Asset Management Org",
    "edition": "Enterprise",
    "features": [
    "PSSAssetManagement"
    ],
    "settings": {
    "industriesSettings": {
    "enableIndustriesAssessment": true,
    "enableDiscoveryFrameworkMetadata": true
    }
    }
    }
```

## PublicSectorAccess

Enables access to all Public Sector features and objects.

## PublicSectorApplicationUsageCreditsAddOn

Enables additional usage of Public Sector applications based on their pricing.

## PublicSectorSiteTemplate

Allows Public Sector users access to build an Experience Cloud site from the templates available.

## RateManagement

Enables Rate Management that allows you to set, manage, and optimize rates for usage-based products.

### More Information

- Provides these set of licenses:

  - 5 RatingEngineAccess platform licenses
  - 5 RatingRunTimeAddOn add-on licenses
  - 5 RatingDesignTimeAddOn add-on licenses
  - 10 FullCRM licenses

- Requires you to enable [CoreCpq](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#so_corecpq) to access Rate Management.

See [Configure Rate Pricing Calculations in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rm_rate_management.htm&type=5) in Salesforce Help for more information.

## RealTimeOfferMgmtForMktUserAddOn

Enables Real-Time Offer Management licenses so you can create promotions and deliver offers in a scratch org. Real-Time Offer Management includes Global Promotions Management and Offer Management.

Available in Developer and Enterprise Edition scratch orgs.

### Scratch Org Definition File

Add these options to your scratch org definition file.

```nolang
{
  "orgName": "Real-Time Offer Management scratch org",
  "edition": "Developer",
  "features": [
    "RealTimeOfferMgmtForMktUserAddOn",
    "BusinessRulesEngine",
    "CustomerDataPlatform",
    "CustomerDataPlatformLite"
  ],
  "settings": {
    "industriesUnifiedPromotionsSettings": {
      "enableUnifiedPromotions": true,
      "enableGlobalPromotionsEvaluation": true,
      "enableGlobalPromotionsProductCatalogManagement": true
    },
    "customerDataPlatformSettings": {
      "enableCustomerDataPlatform": true
    },
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
    }
  }
}
```

### More Information

When you move promotions from a source org to a target org, deploy them as inactive, then activate them in the target org. Don’t deploy active promotions, and don’t skip the staging step. Environment-specific IDs in promotion configuration can break evaluation if you deploy promotions as active.

See [Learn About Real-Time Offer Management](https://help.salesforce.com/s/articleView?id=mktg.rtom_introduction.htm&type=5), [Turn On Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_enable.htm&type=5), and [Set Up Offer Management](https://help.salesforce.com/s/articleView?id=mktg.offers_setup.htm&type=5) in Salesforce Help.

## RecordTypes

Enables Record Type functionality. Record Types let you offer different business processes, picklist values, and page layouts to different users.

## RefreshOnInvalidSession

Enables automatic refreshes of Lightning pages when the user's session is invalid. If, however, the page detects a new token, it tries to set that token and continue without a refresh.

## RevSubscriptionManagement

Enables Subscription Management. Subscription Management is an API-first, product-to-cash solution for B2B subscriptions and one-time sales.

### More Information

Available in Enterprise and Developer scratch orgs. To enable Subscription Management in your scratch org, add this setting in your scratch org definition file.

```nolang
"settings": {
    ...
    "subscriptionManagementSettings": {
      "enableSubscriptionManagement": true
    },
    ...
  }
```

For more information about Subscription Management, see [https://developer.salesforce.com/docs/revenue/subscription-management/overview](https://developer.salesforce.com/docs/revenue/subscription-management/overview).

## S1ClientComponentCacheSize

Allows the org to have up to 5 pages of caching for Lightning Components.

## SalesCloudEinstein

Enables Sales Cloud Einstein features and Salesforce Inbox. Sales Cloud Einstein brings AI to every step of the sales process.

### More Information

Available in Enterprise Edition scratch orgs.

See [Sales Cloud Einstein](https://help.salesforce.com/articleView?id=einstein_sales.htm&type=5) in Salesforce Help for more information.

## SalesforceContentUser

Enables access to Salesforce content features.

## SalesforceFeedbackManagementStarter

Provides a license to use the Salesforce Feedback Management - Starter features.

### More Information

Available in Enterprise and Developer edition scratch orgs. To use the Salesforce Feedback Management - Starter features, enable Surveys and assign the Salesforce Advanced Features Starter user permission to the scratch org user. For additional information on how to enable Surveys and configuration steps, see [Enable Surveys and Configure Survey Settings](https://help.salesforce.com/s/articleView?id=xcloud.task_enable_surveys.htm&type=5) and [Assign User Permissions](https://help.salesforce.com/s/articleView?id=xcloud.concept_setup_sfm_profiles.htm&type=5) in Salesforce Help.

## SalesforceHostedMCP

Enables hosted MCP servers on the scratch org. With this scratch org feature parameter, MCP clients can connect to available hosted MCP servers.

### More Information

Use of Salesforce hosted MCP servers requires setup of external clients. See [Salesforce Hosted MCP Severs](https://help.salesforce.com/s/articleView?id=platform.hosted_mcp_servers.htm&type=5) in Salesforce Help.

## SalesforceIdentityForCommunities

Adds Salesforce Identity components, including login and self-registration, to Experience Builder. This feature is required for Aura components.

## SalesforcePricing

Enables Salesforce Pricing, which allows you to set, manage, and optimize prices across your entire product portfolio

### More Information

Provides 5 Salesforce Pricing Design Time AddOn, 5 Salesforce Pricing Run Time AddOn licenses. For more information, see [Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&type=5) in Salesforce Help.

## SalesUser

Provides a license for Sales Cloud features.

## SAML20SingleLogout

Enables usage of SAML 2.0 single logout.

## SCIMProtocol

Enables access support for the SCIM protocol base API.

## ScvMultipartyAndConsult

Enables you to set up and test multiparty calls and consult calls for Service Cloud Voice with Partner Telephony.

### More Information

This feature requires that you also include the `ServiceCloudVoicePartnerTelephony` scratch org feature in your scratch org definition file. Available in Salesforce Enterprise, Unlimited, and Developer Editions.

For setup and configuration steps, see [Manage Multiparty Calls and Consult Calls](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_multiparty_consult_calls.htm) in the Service Cloud Voice for Partner Telephony Developer Guide.

### Sample Scratch Org Definition File

```nolang
{
  "orgName": "MultipartyScratchOrg",
  "edition": "Developer",
  "features": ["ScvMultipartyAndConsult", "ServiceCloudVoicePartnerTelephony"]
  "settings": {
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
     },
   "mobileSettings": {
      "enableS1EncryptedStoragePref2": false
    }
  }
}
```

## SecurityEventEnabled

Enables access to security events in Event Monitoring.

## SentimentInsightsFeature

Provides the license required to enable and use Sentiment Insights in a scratch org. Use Sentiment Insights to analyze the sentiment of your customers and get actionable insights to improve it.

### More Information

To use this scratch org feature, the Dev Hub org requires the IESentimentAnalysis, AwsSentimentAnalysis, BYOAForSentiment, and IESentimentAnalysisEnabled permissions. For information about Sentiment Insights, see [Sentiment Insights](https://help.salesforce.com/s/articleView?id=xcloud.sentiment_insights.htm&type=5) in Salesforce Help.

## ServiceCatalog

Enables Employee Service Catalog so you can create a catalog of products and services for your employees. It can also turn your employees' requests for these products and services into approved and documented orders.

### More Information

To use this scratch org feature, the Dev Hub org requires the ServiceCatalog permission. To learn more, see [Employee Service Catalog](https://help.salesforce.com/s/articleView?id=service.esc_get_started_with_employee_service_catalog.htm&type=5).

## ServiceCloud

Assigns the Service Cloud license to your scratch org, so you can choose how your customers can reach you, such as by email, phone, social media, online communities, chat, and text.

## ServiceCloudVoicePartnerTelephony\:VALUE

Assigns the Service Cloud Voice with Partner Telephony add-on license to your scratch org, so you can set up a Service Cloud Voice contact center that integrates with supported telephony providers. Indicate a value from 1–50.

### Supported Quantities

1–50, Multiplier: 1

### More Information

For setup and configuration steps, see [Service Cloud Voice with Partner Telephony](https://help.salesforce.com/articleView?id=service.voice_pt_setup.htm&type=5) in Salesforce Help.

## ServiceUser

Adds one Service Cloud User license, and allows access to Service Cloud features.

## SessionIdInLogEnabled

Enables Apex debug logs to include session IDs. If disabled, session IDs are replaced with "SESSION_ID_REMOVED" in debug logs.

## SFDOInsightsDataIntegrityUser

Provides a license to Salesforce.org Insights Platform Data Integrity managed package. You can then install the package in the scratch org.

### More Information

For installation and configuration steps, see the [Salesforce.org Insights Platform Data Integrity](https://powerofus.force.com/s/article/IP-Documentation) help.

## SharedActivities

Allow users to relate multiple contacts to tasks and events.

### More Information

For additional installation and configuration steps, see [Considerations for Enabling Shared Activities](https://help.salesforce.com/s/articleView?id=sales.activities_shared_considerations.htm&type=5) in Salesforce Help.

## Sites

Enables Salesforce Sites, which allows you to create public websites and applications that are directly integrated with your Salesforce org. Users aren’t required to log in with a username and password.

### More Information

You can create sites and communities in a scratch org, but custom domains, such as www.example.com, aren't supported.

## SocialCustomerService

Enables Social Customer Service, sets post defaults, and either activates the Starter Pack or signs into your Social Studio account.

## StateAndCountryPicklist

Enables state and country/territory picklists. State and country/territory picklists let users select states and countries from predefined, standardized lists, instead of entering state, country, and territory data into text fields.

## StreamingAPI

Enables Streaming API.

### More Information

Available in Enterprise and Developer Edition scratch orgs.

## StreamingEventsPerDay\:VALUE

Increases the maximum number of delivered PushTopic event notifications within a 24-hour period, shared by all CometD clients (API version 36.0 and earlier). Indicate a value between 10,000–50,000.

### Supported Quantities

10,000–50,000, Multiplier: 1

## SubPerStreamingChannel\:VALUE

Increases the maximum number of concurrent clients (subscribers) per generic streaming channel (API version 36.0 and earlier). Indicate a value between 20–4,000.

### Supported Quantities

20–4,000, Multiplier: 1

## SubPerStreamingTopic\:VALUE

Increases the maximum number of concurrent clients (subscribers) per PushTopic streaming channel (API version 36.0 and earlier). Indicate a value between 20–4,000.

### Supported Quantities

20–4,000, Multiplier: 1

## SurveyAdvancedFeatures

Enables a license for the features available with the Salesforce Feedback Management - Growth license.

### More Information

Available in Enterprise and Developer edition scratch orgs. To use the Salesforce Feedback Management - Growth features, enable Surveys and assign the Salesforce Surveys Advanced Features user permission to the scratch org user. For additional information on how to enable Surveys and configuration steps, see [Enable Surveys and Configure Survey Settings](https://help.salesforce.com/s/articleView?id=xcloud.task_enable_surveys.htm&type=5) and [Assign User Permissions](https://help.salesforce.com/s/articleView?id=xcloud.concept_setup_sfm_profiles.htm&type=5) in Salesforce Help.

## SustainabilityCloud

Provides the permission set licenses and permission sets required to install and configure Sustainability Cloud. To enable or use CRM Analytics and CRM Analytics templates, include the DevelopmentWave scratch org feature.

### More Information

For installation and configuration steps, see [Sustainability Cloud Legacy Documentation](https://help.salesforce.com/s/articleView?id=ind.sustainability_cloud_legacy_documentation.htm&type=5) in the Set Up and Maintain Net Zero Cloud guide in Salesforce Help.

## SustainabilityApp

Provides the permission set licenses and permission sets required to configure Net Zero Cloud. To enable or use Tableau CRM and Tableau CRM templates, include the DevelopmentWave scratch org feature.

### Scratch Org Definition File

Add these options to your scratch org definition file:

```nolang
{
  "orgName": "net zero scratch org",
  "edition": "Developer",
  "features": ["SustainabilityApp"],
  "settings": {
    "industriesSettings": {
      "enableSustainabilityCloud": true,
      "enableSCCarbonAccounting": true
    }
  }
}
```

### More Information

For configuration steps, see [Configure Net Zero Cloud](https://help.salesforce.com/s/articleView?id=netzero_admin.htm) in the Set Up and Maintain Net Zero Cloud guide in Salesforce Help.

## TalentRecruitmentManagement

Enables the objects, features, and permissions for managing the talent recruitment and hiring process in Public Sector Solutions.

### Sample Scratch Org Definition File

To enable TalentRecruitmentManagement, add these features and settings to your scratch org definition file.

```nolang
{
    "orgName": "TRM Org",
    "edition": "Developer",
    "features": [
    "TalentRecruitmentManagement:4"
    ],
    "settings": {
    "lightningExperienceSettings": {
    "enableS1DesktopEnabled": true
    },
    "mobileSettings": {
    "enableS1EncryptedStoragePref2": false
    },
    "IndustriesSettings": {
    "enablePositionRecruitmentPref": true,
    "enableIndustriesAssessment": true,
    "enableDiscoveryFrameworkMetadata": true,
    "enableCriteriaBasedSearchAndFilter": true
    },
    "DocumentChecklistSettings": {
    "deleteDCIWithFiles": true
    }
    }
    }
```

## TCRMforSustainability

Enables all permissions required to manage the Net Zero Analytics app by enabling Tableau CRM. You can create and share the analytics app for your users to bring your environmental accounting in line with your financial accounting.

### More Information

For more information, see [Deploy Net Zero Analytics](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_deploy.htm&type=5) in the Set Up and Maintain Net Zero Cloud guide in Salesforce Help.

## TimelineConditionsLimit

Limits the number of timeline record display conditions per event type to 3.

### More Information

See [Provide Holistic Patient Care with Enhanced Timeline](https://help.salesforce.com/s/articleView?id=ind.hc_timeline.htm&type=5) in Salesforce Help for more information.

## TimelineEventLimit

Limits the number of event types displayed on a timeline to 5.

### More Information

See [Provide Holistic Patient Care with Enhanced Timeline](https://help.salesforce.com/s/articleView?id=ind.hc_timeline.htm&type=5) in Salesforce Help for more information.

## TimelineRecordTypeLimit

Limits the number of related object record types per event type to 3.

### More Information

See [Provide Holistic Patient Care with Enhanced Timeline](https://help.salesforce.com/s/articleView?id=ind.hc_timeline.htm&type=5) in Salesforce Help for more information.

## TimeSheetTemplateSettings

Time Sheet Templates let you configure settings to create time sheets automatically. For example, you can create a template that sets start and end dates. Assign templates to user profiles so that time sheets are created for the right users.

### More Information

For configuration steps, see [Create Time Sheet Templates](https://help.salesforce.com/articleView?id=fs_create_timesheets.htm&type=5) in Salesforce Help.

## TransactionFinalizers

Enables you to implement and attach Apex Finalizers to Queueable Apex jobs.

### More Information

**note:** This functionality is currently in open pilot and subject to restrictions.

See the [Transaction Finalizers (Pilot)](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_transaction_finalizers.htm) in Apex Developer Guide for more information.

## UsageManagement

Enables Usage Management. Using Usage Management, you can setup, track, and manage the consumption of usage-based products.

### More Information

- Provides 5 UsageManagementAddOn add-on licenses and 10 FullCRM licenses.

See [Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_usage_management.htm&type=5) in Salesforce Help for more information.

## VolunteerManagement

Gives users access to Volunteer Management features and objects in Salesforce.

### Scratch Org Definition File

See [Nonprofit Cloud for Volunteer Management](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_volunteer_management.htm) in Salesforce Help for more information. To enable Volunteer Management, add these settings to your scratch org definition file.

**note:** Volunteer Management licenses are assigned when the Volunteer Management feature is enabled in the scratch org.

```nolang
{
    "orgName": "Volunteer Management Org",
    "edition": "Enterprise",
    "hasSampleData": "false",
    "features": [
        "PersonAccounts",
        "VolunteerManagement"
    ],
    "settings": {
        "lightningExperienceSettings": {
            "enableS1DesktopEnabled": true
        },
        "IndustriesSettings": {
            "enableVolunteerManagement": true
        }
    }
  }

```

## WaveMaxCurrency

Increases the maximum number of supported currencies for CRM Analytics. Indicate a value between 1–5.

## WavePlatform

Enables the Wave Platform license.

## Workflow

Enables Workflow so you can automate standard internal procedures and processes.

### More Information

Requires configuration in the Setup menu of the scratch org.

## WorkflowFlowActionFeature

Allows you to launch a flow from a workflow action.

### More Information

This setting is supported only if you enabled the pilot program in your org for flow trigger workflow actions. If you enabled the pilot, you can continue to create and edit flow trigger workflow actions.

If you didn't enable the pilot, use the Flows action in the ProcessBuilder scratch org feature instead.

## WorkplaceCommandCenterUser

Enables access to Workplace Command Center features including access to objects such as Employee, Crisis, and EmployeeCrisisAssessment.

### More Information

For additional installation and configuration steps, see [Set Up Your Work.com Development Org](https://developer.salesforce.com/docs/atlas.en-us.workdotcom_dev_guide.meta/workdotcom_dev_guide/wdc_cc_setup_dev_org.htm) in the _Workplace Command Center for Work.com Developer Guide_.

## WorkThanksPref

Enables the give thanks feature in Chatter.
