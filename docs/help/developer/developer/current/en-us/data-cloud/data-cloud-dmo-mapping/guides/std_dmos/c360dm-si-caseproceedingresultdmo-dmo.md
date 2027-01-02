---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0239078b50bc40f06f245116f59b320571a97f32e031ff12ad171025567354a5
title: Case Proceeding Result DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseproceedingresultdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingresultdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d95c033383485aabc25c63f50a940b977323c142ac86ca35bf808fe9353e577
products:
  - Data 360
---
# Case Proceeding Result DMO

## Object Properties

**Object API Name:** `ssot__CaseProceedingResult__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseProceedingId** has a FOREIGNKEY relationship with the [Case Proceeding DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingdmo-dmo.md) `Id` field.


## Fields

- [CaseProceedingId](#caseproceedingid)
- [CaseProceedingResultStatus](#caseproceedingresultstatus)
- [CaseProceedingResultType](#caseproceedingresulttype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseProceedingId](#kq_caseproceedingid)
- [KQ_Id](#kq_id)

### CaseProceedingId

- **Field API Name:** `ssot__CaseProceedingId__c`
- **Data Type:** TEXT
- **Description:** The case proceeding associated with the case proceeding result.

### CaseProceedingResultStatus

- **Field API Name:** `ssot__CaseProceedingResultStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the case proceeding result. For example, Confirmed, Temporary.

### CaseProceedingResultType

- **Field API Name:** `ssot__CaseProceedingResultType__c`
- **Data Type:** TEXT
- **Description:** The type of case proceeding result. For example, Enforcement Action, Episode, Care Plan.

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
- **Description:** The description of the case proceeding result.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CaseProceedingResult record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseProceedingId

- **Field API Name:** `KQ_CaseProceedingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseProceedingId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
