---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae1a932e64af9e12f79ad8d9546b67f1e35fb511242966d1a1c911fe8b85da5c
title: Assessment Action Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentactionitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentactionitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88552a232e9b69ce31fdcc3e5b96aafb118332449decd2552bce96221fc63768
products:
  - Data 360
---
# Assessment Action Item DMO

## Object Properties

**Object API Name:** `ssot__AssessmentActionItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.
- **AssessmentDefinitionId** has a FOREIGNKEY relationship with the [Assessment Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdefinitiondmo-dmo.md) `Id` field.


## Fields

- [AssessmentActionItemCategory](#assessmentactionitemcategory)
- [AssessmentActionItemStatus](#assessmentactionitemstatus)
- [AssessmentDefinitionId](#assessmentdefinitionid)
- [AssessmentId](#assessmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsMandatory](#ismandatory)
- [KQ_AssessmentDefinitionId](#kq_assessmentdefinitionid)
- [KQ_AssessmentId](#kq_assessmentid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDateTime](#startdatetime)

### AssessmentActionItemCategory

- **Field API Name:** `ssot__AssessmentActionItemCategory__c`
- **Data Type:** TEXT
- **Description:** The status category of the action item. For example, Is Defined, Not Started, In Progress, Completed.

### AssessmentActionItemStatus

- **Field API Name:** `ssot__AssessmentActionItemStatus__c`
- **Data Type:** TEXT
- **Description:** The customer defined status of the action item. For example, TBD.

### AssessmentDefinitionId

- **Field API Name:** `ssot__AssessmentDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the assessment definition record.

### AssessmentId

- **Field API Name:** `ssot__AssessmentId__c`
- **Data Type:** TEXT
- **Description:** Reference to the assessment the task is related to.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** Description of the assessment action item.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and Time when the action item ends.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentActionItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsMandatory

- **Field API Name:** `ssot__IsMandatory__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the action item is mandatory.

### KQ_AssessmentDefinitionId

- **Field API Name:** `KQ_AssessmentDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentDefinitionId

### KQ_AssessmentId

- **Field API Name:** `KQ_AssessmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the assessment action item.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and Time when the action item starts.
