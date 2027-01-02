---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e08bcac42dde85488eda058c77439122a6bba5ec846ed8ee053f27c36c5807c8
title: Service Process Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-serviceprocessdefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceprocessdefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c9561e2178be807fbe4ed567e05cf0a9be25252b89160135299612073334314
products:
  - Data 360
---
# Service Process Definition DMO

## Object Properties

**Object API Name:** `ssot__ServiceProcessDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssociatedRecordId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **FlowId** has a FOREIGNKEY relationship with the [Flow DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowdmo-dmo.md) `Id` field.


## Fields

- [AssociatedRecordId](#associatedrecordid)
- [AssociatedRecordObject](#associatedrecordobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FlowId](#flowid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsFeatured](#isfeatured)
- [KQ_AssociatedRecordId](#kq_associatedrecordid)
- [KQ_FlowId](#kq_flowid)
- [KQ_Id](#kq_id)
- [LabelName](#labelname)
- [Name](#name)
- [ServiceProcessStatus](#serviceprocessstatus)

### AssociatedRecordId

- **Field API Name:** `ssot__AssociatedRecordId__c`
- **Data Type:** TEXT
- **Description:** The record that the business process/flow is running against. This is a polymorphic field and the domain includes Individual, Contact, Case and many others.

### AssociatedRecordObject

- **Field API Name:** `ssot__AssociatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** Stores the type of entity referenced by Associated Record Id, for example, 'Account', or 'Case.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Explanation of the service process.

### FlowId

- **Field API Name:** `ssot__FlowId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated flow.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ServiceProcessDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether a service process is available for use.

### IsFeatured

- **Field API Name:** `ssot__IsFeatured__c`
- **Data Type:** TEXT
- **Description:** Whether this service process was marked as a favorite for the org.

### KQ_AssociatedRecordId

- **Field API Name:** `KQ_AssociatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssociatedRecordId

### KQ_FlowId

- **Field API Name:** `KQ_FlowId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FlowId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LabelName

- **Field API Name:** `ssot__LabelName__c`
- **Data Type:** TEXT
- **Description:** End-user-facing name. These names support translation so that end users can see localized values.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Unique developer name for the service process.

### ServiceProcessStatus

- **Field API Name:** `ssot__ServiceProcessStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the Service Process. For example, Draft, Published, Pending_Change, Deprecated.
