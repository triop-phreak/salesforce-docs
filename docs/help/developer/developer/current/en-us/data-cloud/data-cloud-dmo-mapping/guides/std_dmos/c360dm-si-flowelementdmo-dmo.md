---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e0d13c053f96a2e93d66f92b0c47373aa79ad815047e3d0f77198622ba751a9
title: Flow Element DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-flowelementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowelementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9280645eae4d5c0080085135b533fe3de6614c268f4dea7ea316d3ee77547f31
products:
  - Data 360
---
# Flow Element DMO

## Object Properties

**Object API Name:** `ssot__FlowElement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FlowVersionId** has a FOREIGNKEY relationship with the [Flow Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowversiondmo-dmo.md) `Id` field.


## Fields

- [BusinessProcessStepType](#businessprocesssteptype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FlowVersionId](#flowversionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FlowVersionId](#kq_flowversionid)
- [KQ_Id](#kq_id)
- [Name](#name)

### BusinessProcessStepType

- **Field API Name:** `ssot__BusinessProcessStepType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business process step type.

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

### FlowVersionId

- **Field API Name:** `ssot__FlowVersionId__c`
- **Data Type:** TEXT
- **Description:** Metadata for a specific version of a Flow business process.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FlowElement record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FlowVersionId

- **Field API Name:** `KQ_FlowVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowVersionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the business process step.
