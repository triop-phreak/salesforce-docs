---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca3122811dba8de1797fb4e5a18a9c2f352fd79528984b65ef9e989e4310345a
title: Flow DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-flowdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0f015d91bc9ef8b7a1d3173116e9aeb0baccc07af392ae53d655117d58eedb3
products:
  - Data 360
---
# Flow DMO

## Object Properties

**Object API Name:** `ssot__Flow__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssociatedRecordId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [AssociatedRecordId](#associatedrecordid)
- [AssociatedRecordObject](#associatedrecordobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssociatedRecordId](#kq_associatedrecordid)
- [KQ_Id](#kq_id)
- [Name](#name)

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
- **Description:** Description of the Business Process.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Flow record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssociatedRecordId

- **Field API Name:** `KQ_AssociatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssociatedRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Business Process.
