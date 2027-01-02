---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0e5effce637db88949a0b12d67974e3a2d5d3042ae9ed48fa725d5c10026260
title: Campaign Cohort Attribute DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-campaigncohortattributedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigncohortattributedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7854a9be5f97fa122cbfd3762baf7ea0bc8219b8cb8dbd42c9817f9bae16f1c0
products:
  - Data 360
---
# Campaign Cohort Attribute DMO

The specific behavioral traits (features) for each customer cohort, such as average monetary value or purchase frequency.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CampaignCohortAttribute_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CampaignCohortId** has a FOREIGNKEY relationship with the [Campaign Cohort DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigncohortdmo-dmo.md) `Id` field.


## Fields

- [ArbiterJobRunIdentifier](#arbiterjobrunidentifier)
- [CampaignCohortId](#campaigncohortid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CoveragePercent](#coveragepercent)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FeatureName](#featurename)
- [FeatureValue](#featurevalue)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)

### ArbiterJobRunIdentifier

- **Field API Name:** `ArbiterJobRunIdentifier__c`
- **Data Type:** TEXT
- **Description:** The arbiter run that created this record.

### CampaignCohortId

- **Field API Name:** `CampaignCohortId__c`
- **Data Type:** TEXT
- **Description:** Raw identifier of the cohort this measure describes; resolved to CampaignCohortDmo via the generated foreign key.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CoveragePercent

- **Field API Name:** `CoveragePercent__c`
- **Data Type:** DOUBLE
- **Description:** Share of the cohort (0-1) this measure could be computed for.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FeatureName

- **Field API Name:** `FeatureName__c`
- **Data Type:** TEXT
- **Description:** The behavior measured, e.g. monetary_value. Join key to MktExpertFeatureDefinition (UDD entity, 266).

### FeatureValue

- **Field API Name:** `FeatureValue__c`
- **Data Type:** DOUBLE
- **Description:** Cohort average. 0-1 percentile rank for level features; signed change for trend features.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for this row.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
