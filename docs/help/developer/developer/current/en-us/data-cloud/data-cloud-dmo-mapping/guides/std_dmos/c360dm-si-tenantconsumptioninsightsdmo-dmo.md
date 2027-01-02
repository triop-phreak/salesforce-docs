---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d05772fef2d3f161d1cebc0c6d6a29ae8cc0f03b91d4b9273f4b01be2023a80
title: Tenant Consumption Insights DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-tenantconsumptioninsightsdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-tenantconsumptioninsightsdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5235ae91a280c1609b79e6110af66420a7916e4697072cd3d9b0a918e842c30d
products:
  - Data 360
---
# Tenant Consumption Insights DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TenantConsumptionInsights_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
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
- [UsageSubtype0](#usagesubtype0)
- [UsageSubtype1](#usagesubtype1)
- [UsageSubtype2](#usagesubtype2)
- [UsageTypeDeveloperName](#usagetypedevelopername)
- [UsageValue](#usagevalue)
- [UserIdentifier](#useridentifier)

### AdditionalInfo

- **Field API Name:** `AdditionalInfo__c`
- **Data Type:** TEXT
- **Description:** Free-form additional information attached to the usage event, conforming to AdditionalInfoSchema.

### AdditionalInfoSchema

- **Field API Name:** `AdditionalInfoSchema__c`
- **Data Type:** TEXT
- **Description:** Identifier of the schema describing the structure of AdditionalInfo.

### CardDefinitionDeveloperName

- **Field API Name:** `CardDefinitionDeveloperName__c`
- **Data Type:** TEXT
- **Description:** Developer name of the consumption card definition the usage is associated with.

### CardName

- **Field API Name:** `CardName__c`
- **Data Type:** TEXT
- **Description:** Name of the consumption card the usage is being tracked against.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud system-assigned record currency code.

### CorrelationIdentifier

- **Field API Name:** `CorrelationIdentifier__c`
- **Data Type:** TEXT
- **Description:** Correlation identifier propagated from the source usage event for tracing related events end-to-end.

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
- **Description:** The identifier of the organization that holds the entitlement.

### EventTime

- **Field API Name:** `EventTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp on the source usage event indicating when the usage actually occurred.

### FeatureDeveloperName

- **Field API Name:** `FeatureDeveloperName__c`
- **Data Type:** TEXT
- **Description:** Developer name of the feature associated with the usage event.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key. Unique identifier for the consumption insight record.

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
- **Description:** Multiplier value applied to UsageValue to compute UnitsConsumed, sourced from the matching TenantUsageTypeMultiplier.

### MultiplierTier

- **Field API Name:** `MultiplierTier__c`
- **Data Type:** TEXT
- **Description:** Tier of the matching TenantUsageTypeMultiplier that was applied to compute units consumed.

### ProcessedTime

- **Field API Name:** `ProcessedTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp at which the usage event was processed into this insight record.

### ReplayId

- **Field API Name:** `ReplayId__c`
- **Data Type:** TEXT
- **Description:** Replay identifier used by Data Cloud to support event replay and ordering.

### ResourceIdOrApiName

- **Field API Name:** `ResourceIdOrApiName__c`
- **Data Type:** TEXT
- **Description:** Identifier or API name of the resource that produced the usage.

### ResourceTags

- **Field API Name:** `ResourceTags__c`
- **Data Type:** TEXT
- **Description:** Tags applied to the resource, used for downstream slicing and reporting of usage.

### ResourceType

- **Field API Name:** `ResourceType__c`
- **Data Type:** TEXT
- **Description:** Type of the resource that produced the usage.

### RootResourceIdOrApiName

- **Field API Name:** `RootResourceIdOrApiName__c`
- **Data Type:** TEXT
- **Description:** Identifier or API name of the top-level (root) resource in the resource hierarchy associated with the usage.

### RootResourceTags

- **Field API Name:** `RootResourceTags__c`
- **Data Type:** TEXT
- **Description:** Tags applied to the root resource, used for downstream slicing and reporting of usage.

### RootResourceType

- **Field API Name:** `RootResourceType__c`
- **Data Type:** TEXT
- **Description:** Type of the top-level (root) resource in the resource hierarchy associated with the usage.

### TenantBillingUsageEventIdentifier

- **Field API Name:** `TenantBillingUsageEventIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the usage event.

### TenantUsageTypeMultiplierIdentifier

- **Field API Name:** `TenantUsageTypeMultiplierIdentifier__c`
- **Data Type:** TEXT
- **Description:** Usage type multiplier identifier.

### Unit

- **Field API Name:** `Unit__c`
- **Data Type:** DOUBLE
- **Description:** Unit denominator from the matching TenantUsageTypeMultiplier used in the units-consumed calculation.

### UnitsConsumed

- **Field API Name:** `UnitsConsumed__c`
- **Data Type:** DOUBLE
- **Description:** Number of entitlement units consumed by this event after applying the usage type multiplier.

### UsageBusinessEnvType

- **Field API Name:** `UsageBusinessEnvType__c`
- **Data Type:** TEXT
- **Description:** Business environment type of the usage event (for example, Production or Sandbox).

### UsageReportingOrgIdentifier

- **Field API Name:** `UsageReportingOrgIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the org reporting the usage for the entitlement. May match EntitlementOrgIdentifier, but is not required to.

### UsageSubtype0

- **Field API Name:** `UsageSubtype0__c`
- **Data Type:** TEXT
- **Description:** First-level subtype dimension for grouping usage within a usage type.

### UsageSubtype1

- **Field API Name:** `UsageSubtype1__c`
- **Data Type:** TEXT
- **Description:** Second-level subtype dimension for grouping usage within a usage type.

### UsageSubtype2

- **Field API Name:** `UsageSubtype2__c`
- **Data Type:** TEXT
- **Description:** Third-level subtype dimension for grouping usage within a usage type.

### UsageTypeDeveloperName

- **Field API Name:** `UsageTypeDeveloperName__c`
- **Data Type:** TEXT
- **Description:** Fully qualified developer name of the usage type associated with this event.

### UsageValue

- **Field API Name:** `UsageValue__c`
- **Data Type:** DOUBLE
- **Description:** Raw usage value reported on the source TenantBillingUsageEvent before any multiplier is applied.

### UserIdentifier

- **Field API Name:** `UserIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the user who triggered the usage.
