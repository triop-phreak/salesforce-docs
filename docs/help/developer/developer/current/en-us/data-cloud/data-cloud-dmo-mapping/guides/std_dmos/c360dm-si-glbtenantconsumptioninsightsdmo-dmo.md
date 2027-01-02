---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b4c019c1fe4fcb174412119f633374e79a46e32215c87016e7bd07b6d56e8a5
title: Glb Tenant Consumption Insights DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-glbtenantconsumptioninsightsdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-glbtenantconsumptioninsightsdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f7166e3b51c893703a2cf6d5c9fd9901b9b67dd64222827d72a0e48934eddac
products:
  - Data 360
---
# Glb Tenant Consumption Insights DMO

Global representation of tenant consumption insight (aka tenant enriched usage events) records across many tenants.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GlbTenantConsumptionInsights_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdditionalInfo](#additionalinfo)
- [AdditionalInfoSchema](#additionalinfoschema)
- [CardDefinitionDeveloperName](#carddefinitiondevelopername)
- [CardName](#cardname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CorrelationIdentifier](#correlationidentifier)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EntitlementOrgIdentifier](#entitlementorgidentifier)
- [EventTime](#eventtime)
- [FeatureDeveloperName](#featuredevelopername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Multiplier](#multiplier)
- [MultiplierTier](#multipliertier)
- [ProcessedTime](#processedtime)
- [ReplayId](#replayid)
- [ResourceIdOrApiName](#resourceidorapiname)
- [ResourceTags](#resourcetags)
- [ResourceType](#resourcetype)
- [RootResourceIdOrApiName](#rootresourceidorapiname)
- [RootResourceTags](#rootresourcetags)
- [RootResourceType](#rootresourcetype)
- [TenantBillingUsageEventIdentifier](#tenantbillingusageeventidentifier)
- [TenantUsageTypeMultiplierIdentifier](#tenantusagetypemultiplieridentifier)
- [Unit](#unit)
- [UnitsConsumed](#unitsconsumed)
- [UsageBusinessEnvType](#usagebusinessenvtype)
- [UsageReportingOrgIdentifier](#usagereportingorgidentifier)
- [UsageSubType0](#usagesubtype0)
- [UsageSubType1](#usagesubtype1)
- [UsageSubType2](#usagesubtype2)
- [UsageTypeDeveloperName](#usagetypedevelopername)
- [UsageValue](#usagevalue)
- [UserIdentifier](#useridentifier)

### AdditionalInfo

- **Field API Name:** `AdditionalInfo__c`
- **Data Type:** TEXT
- **Description:** A JSON field with key-value pairs that enable you to track and attribute consumption based on product-specific attributes for usage events.

### AdditionalInfoSchema

- **Field API Name:** `AdditionalInfoSchema__c`
- **Data Type:** TEXT
- **Description:** Additional Info Schema field is where feature teams can pass run time attributes related to the billing event. Primary use case for now is from DC for dataspace and customer span id.

### CardDefinitionDeveloperName

- **Field API Name:** `CardDefinitionDeveloperName__c`
- **Data Type:** TEXT
- **Description:** The developer (API) name for the consumption card that tracks the usage type. This name can be different from the display name. For example, PlatformServicesCard is the developer name for the consumption card titled Data Service Credits.

### CardName

- **Field API Name:** `CardName__c`
- **Data Type:** TEXT
- **Description:** The display name for the consumption card in the Digital Wallet Consumption Cards tab. The display name can be different from the developer (API) name of the consumption card.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud system-assigned record currency code.

### CorrelationIdentifier

- **Field API Name:** `CorrelationIdentifier__c`
- **Data Type:** TEXT
- **Description:** For internal reporting purposes.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud data source that produced this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud data source object that produced this record.

### EntitlementOrgIdentifier

- **Field API Name:** `EntitlementOrgIdentifier__c`
- **Data Type:** TEXT
- **Description:** The 18-digit ID of the org that holds the entitlements from which the reported usage is drawn.

### EventTime

- **Field API Name:** `EventTime__c`
- **Data Type:** DATETIME
- **Description:** Time when the event occurred.

### FeatureDeveloperName

- **Field API Name:** `FeatureDeveloperName__c`
- **Data Type:** TEXT
- **Description:** The developer name (API) for the feature associated with this usage.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for a record (primary key).

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud internal organization identifier this record belongs to.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Multiplier

- **Field API Name:** `Multiplier__c`
- **Data Type:** DOUBLE
- **Description:** The multiplier used for the combination of usage types and subtypes. See the rate card for details.

### MultiplierTier

- **Field API Name:** `MultiplierTier__c`
- **Data Type:** TEXT
- **Description:** Multiplier Tier in case of tiered multipliers. Null for non-tiered.

### ProcessedTime

- **Field API Name:** `ProcessedTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the usage event was enriched and added to the DLO.

### ReplayId

- **Field API Name:** `ReplayId__c`
- **Data Type:** TEXT
- **Description:** For internal reporting purposes.

### ResourceIdOrApiName

- **Field API Name:** `ResourceIdOrApiName__c`
- **Data Type:** TEXT
- **Description:** Unique ID or API name used to identify the resource related to the usage event.

### ResourceTags

- **Field API Name:** `ResourceTags__c`
- **Data Type:** TEXT
- **Description:** Custom Consumption Tags (created by customers) currently assigned to resource related to usage event.

### ResourceType

- **Field API Name:** `ResourceType__c`
- **Data Type:** TEXT
- **Description:** The object associated with the resource.

### RootResourceIdOrApiName

- **Field API Name:** `RootResourceIdOrApiName__c`
- **Data Type:** TEXT
- **Description:** The ID or API name for the resource that generated the usage.

### RootResourceTags

- **Field API Name:** `RootResourceTags__c`
- **Data Type:** TEXT
- **Description:** Custom Consumption Tags (created by customers) currently assigned to root resource related to usage event.

### RootResourceType

- **Field API Name:** `RootResourceType__c`
- **Data Type:** TEXT
- **Description:** The object type for the root resource.

### TenantBillingUsageEventIdentifier

- **Field API Name:** `TenantBillingUsageEventIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID for the original usage event. Also found in the TenantBillingUsageEvent DLO.

### TenantUsageTypeMultiplierIdentifier

- **Field API Name:** `TenantUsageTypeMultiplierIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the multiplier that was used to calculate the units consumed for the original usage event.

### Unit

- **Field API Name:** `Unit__c`
- **Data Type:** DOUBLE
- **Description:** The unit used for the consumption calculation, for example, per 1 million rows processed. See the rate card for details.

### UnitsConsumed

- **Field API Name:** `UnitsConsumed__c`
- **Data Type:** DOUBLE
- **Description:** Amount of entitlement consumed, for example, credits or storage (GB).

### UsageBusinessEnvType

- **Field API Name:** `UsageBusinessEnvType__c`
- **Data Type:** TEXT
- **Description:** The environment type of customer org that triggered the usage, for example, sandbox or production.

### UsageReportingOrgIdentifier

- **Field API Name:** `UsageReportingOrgIdentifier__c`
- **Data Type:** TEXT
- **Description:** The 18-digit org ID (sandbox or production) that triggered the usage that's being billed.

### UsageSubType0

- **Field API Name:** `UsageSubType0__c`
- **Data Type:** TEXT
- **Description:** Usage Subtype 0 further classifies the usage type.

### UsageSubType1

- **Field API Name:** `UsageSubType1__c`
- **Data Type:** TEXT
- **Description:** Usage Subtype 1 further classifies Usage Subtype 0.

### UsageSubType2

- **Field API Name:** `UsageSubType2__c`
- **Data Type:** TEXT
- **Description:** Usage Subtype 2 further classifies Usage Subtype 1.

### UsageTypeDeveloperName

- **Field API Name:** `UsageTypeDeveloperName__c`
- **Data Type:** TEXT
- **Description:** A globally unique developer name identifying a usage type, which can have subtypes for further classification purposes.

### UsageValue

- **Field API Name:** `UsageValue__c`
- **Data Type:** DOUBLE
- **Description:** The amount of raw usage for a usage event before multipliers are applied.

### UserIdentifier

- **Field API Name:** `UserIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifier to track consumption per CRM user.
