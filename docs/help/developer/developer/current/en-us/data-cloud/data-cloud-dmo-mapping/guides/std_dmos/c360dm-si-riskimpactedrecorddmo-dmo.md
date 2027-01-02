---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6268c47cf7bfcae5b1126cb3df1a716918e853c83f9e8b3d341f4fcda3f62950
title: Risk Impacted Record DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-riskimpactedrecorddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskimpactedrecorddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0300e7180d0207e5337039ec7dfe5d0ebbf3c0123d4cf2fa63f3ecb54c9c9206
products:
  - Data 360
---
# Risk Impacted Record DMO

Captures the impact of a Risk on a specific record.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RiskImpactedRecord_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RiskId** has a FOREIGNKEY relationship with the [Risk DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskdmo-dmo.md) `Id` field.
- **ImpactedRecordId** has a FOREIGNKEY relationship with the [Contract Line DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractlinedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [ImpactedRecordId](#impactedrecordid)
- [ImpactedRecordObjectTxt](#impactedrecordobjecttxt)
- [ImpactEndDateTime](#impactenddatetime)
- [ImpactStartDateTime](#impactstartdatetime)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ImpactedRecordId](#kq_impactedrecordid)
- [KQ_RiskId](#kq_riskid)
- [LifecycleStatus](#lifecyclestatus)
- [Name](#name)
- [RiskId](#riskid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the risk impact record.

### ImpactedRecordId

- **Field API Name:** `ImpactedRecordId__c`
- **Data Type:** TEXT
- **Description:** The record that's affected by the risk, such as a contract line item. This is a polymorphic reference.

### ImpactedRecordObjectTxt

- **Field API Name:** `ImpactedRecordObjectTxt__c`
- **Data Type:** TEXT
- **Description:** The record that is impacted by the associated risk. This is a polymorphic reference.

### ImpactEndDateTime

- **Field API Name:** `ImpactEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the impact was no longer applicable.

### ImpactStartDateTime

- **Field API Name:** `ImpactStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the impact became active.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ImpactedRecordId

- **Field API Name:** `KQ_ImpactedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ImpactedRecordId

### KQ_RiskId

- **Field API Name:** `KQ_RiskId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RiskId

### LifecycleStatus

- **Field API Name:** `LifecycleStatus__c`
- **Data Type:** TEXT
- **Description:** The current lifecycle state of the risk impact.

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The auto-generated unique name of the risk impact record.

### RiskId

- **Field API Name:** `RiskId__c`
- **Data Type:** TEXT
- **Description:** The parent risk that this impact relates to.
