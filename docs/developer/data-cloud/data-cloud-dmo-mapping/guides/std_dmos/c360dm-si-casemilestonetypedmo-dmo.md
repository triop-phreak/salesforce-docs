---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fd50a5ac49862f2f98d85cfd066b03f6487514e3efd31a1d12ae93080784df0
title: Case Milestone Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-casemilestonetypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casemilestonetypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1763b87484a8b5253b3615c861af8f31096f18aed6520c03c262f89892b6532d
products:
  - Data 360
---
# Case Milestone Type DMO

## Object Properties

**Object API Name:** `ssot__CaseMilestoneType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MilestoneRecurrenceType](#milestonerecurrencetype)
- [Name](#name)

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
- **Description:** Description of the case milestone type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CaseMilestoneType record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MilestoneRecurrenceType

- **Field API Name:** `ssot__MilestoneRecurrenceType__c`
- **Data Type:** TEXT
- **Description:** The recurrence type for the milestone. For example, No recurrence, Independent, Sequential.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Case Milestone Type. For example, Close Case, Escalate Case.
