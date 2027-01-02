---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc2434197ebd7c662f8709ca2675058411123991f4dd813681a5400307083baf
title: Visitor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-visitordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c34afc96b26d87f78b41b0b75fd681ffa2e715e97608a4be319237bcecba584c
products:
  - Data 360
---
# Visitor DMO

## Object Properties

**Object API Name:** `ssot__Visitor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VisitId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **AssigneeId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AssigneeId](#assigneeid)
- [AssigneeObject](#assigneeobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRequired](#isrequired)
- [KQ_AssigneeId](#kq_assigneeid)
- [KQ_Id](#kq_id)
- [KQ_VisitId](#kq_visitid)
- [Name](#name)
- [Type](#type)
- [VisitId](#visitid)

### AssigneeId

- **Field API Name:** `ssot__AssigneeId__c`
- **Data Type:** TEXT
- **Description:** The assigned individual or service resource.

### AssigneeObject

- **Field API Name:** `ssot__AssigneeObject__c`
- **Data Type:** TEXT
- **Description:** The name of the assignee record object.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Visitor record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRequired

- **Field API Name:** `ssot__IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the individual or service resource is mandatory or optional.

### KQ_AssigneeId

- **Field API Name:** `KQ_AssigneeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssigneeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_VisitId

- **Field API Name:** `KQ_VisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VisitId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the visitor record.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** Whether the visitor is Primary, Secondary.

### VisitId

- **Field API Name:** `ssot__VisitId__c`
- **Data Type:** TEXT
- **Description:** The parent visit for which the visitor is responsible for.
