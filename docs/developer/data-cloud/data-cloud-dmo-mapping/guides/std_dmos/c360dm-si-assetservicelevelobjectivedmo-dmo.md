---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c1238ec853c71c10b748fe5afec150288b580adaa5f964fd8ea6c53303facb1
title: Asset Service Level Objective DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetservicelevelobjectivedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetservicelevelobjectivedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4b9e847b04730baf112e3d714ba124b25ba0b6ebb759ea1da64d13eae835178
products:
  - Data 360
---
# Asset Service Level Objective DMO

## Object Properties

**Object API Name:** `ssot__AssetServiceLevelObjective__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConformancePeriodUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **ThresholdTargetUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **GracePeriodUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ConformanceTargetUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [AssetMeasure](#assetmeasure)
- [AssetServiceLevelObjectiveStatus](#assetservicelevelobjectivestatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConformanceComparatorText](#conformancecomparatortext)
- [ConformancePeriodNumber](#conformanceperiodnumber)
- [ConformancePeriodUOMId](#conformanceperioduomid)
- [ConformanceTargetNumber](#conformancetargetnumber)
- [ConformanceTargetUOMId](#conformancetargetuomid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [GracePeriodNumber](#graceperiodnumber)
- [GracePeriodUOMId](#graceperioduomid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_ConformancePeriodUOMId](#kq_conformanceperioduomid)
- [KQ_ConformanceTargetUOMId](#kq_conformancetargetuomid)
- [KQ_GracePeriodUOMId](#kq_graceperioduomid)
- [KQ_Id](#kq_id)
- [KQ_ThresholdTargetUOMId](#kq_thresholdtargetuomid)
- [Name](#name)
- [ThresholdTargetNumber](#thresholdtargetnumber)
- [ThresholdTargetUOMId](#thresholdtargetuomid)
- [ValidityEndDate](#validityenddate)
- [ValidityStartDate](#validitystartdate)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Asset record. Maximum size is 15 characters.

### AssetMeasure

- **Field API Name:** `ssot__AssetMeasure__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the asset measure.

### AssetServiceLevelObjectiveStatus

- **Field API Name:** `ssot__AssetServiceLevelObjectiveStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the asset service level objective. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConformanceComparatorText

- **Field API Name:** `ssot__ConformanceComparatorText__c`
- **Data Type:** TEXT
- **Description:** The text content for the conformance comparator of the asset service level objective. Maximum size is 255 characters.

### ConformancePeriodNumber

- **Field API Name:** `ssot__ConformancePeriodNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the conformance period number. Do not include currency symbols or commas.

### ConformancePeriodUOMId

- **Field API Name:** `ssot__ConformancePeriodUOMId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. AssetServiceLevelObjectives is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.

### ConformanceTargetNumber

- **Field API Name:** `ssot__ConformanceTargetNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the conformance target number. Do not include currency symbols or commas.

### ConformanceTargetUOMId

- **Field API Name:** `ssot__ConformanceTargetUOMId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. AssetServiceLevelObjectives is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the asset service level objective. Maximum size is 255 characters.

### GracePeriodNumber

- **Field API Name:** `ssot__GracePeriodNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the grace period number. Do not include currency symbols or commas.

### GracePeriodUOMId

- **Field API Name:** `ssot__GracePeriodUOMId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. AssetServiceLevelObjectives is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetServiceLevelObjective record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_ConformancePeriodUOMId

- **Field API Name:** `KQ_ConformancePeriodUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConformancePeriodUOMId

### KQ_ConformanceTargetUOMId

- **Field API Name:** `KQ_ConformanceTargetUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConformanceTargetUOMId

### KQ_GracePeriodUOMId

- **Field API Name:** `KQ_GracePeriodUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GracePeriodUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ThresholdTargetUOMId

- **Field API Name:** `KQ_ThresholdTargetUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ThresholdTargetUOMId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this AssetServiceLevelObjective record. Maximum size is 255 characters.

### ThresholdTargetNumber

- **Field API Name:** `ssot__ThresholdTargetNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the threshold target number. Do not include currency symbols or commas.

### ThresholdTargetUOMId

- **Field API Name:** `ssot__ThresholdTargetUOMId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. AssetServiceLevelObjectives is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.

### ValidityEndDate

- **Field API Name:** `ssot__ValidityEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the validity end date.

### ValidityStartDate

- **Field API Name:** `ssot__ValidityStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the validity start date.
