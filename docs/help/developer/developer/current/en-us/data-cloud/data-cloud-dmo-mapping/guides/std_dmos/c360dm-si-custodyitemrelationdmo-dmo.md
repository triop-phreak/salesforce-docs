---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d5d0559aeda1cc9da4c6117144d16e469417c6c7fe1269e22f5276e9e6c40f
title: Custody Item Relation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-custodyitemrelationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-custodyitemrelationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 873d6eac236a1b476411f6c303f527d4f013098c0d6afd7c261b71852ddada3e
products:
  - Data 360
---
# Custody Item Relation DMO

## Object Properties

**Object API Name:** `ssot__CustodyItemRelation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContextId** has a FOREIGNKEY relationship with the [Case Proceeding DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingdmo-dmo.md) `Id` field.
- **ContextId** has a FOREIGNKEY relationship with the [Complaint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complaintdmo-dmo.md) `Id` field.
- **ContextId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **CustodyItemId** has a FOREIGNKEY relationship with the [Custody Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-custodyitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContextId](#contextid)
- [ContextObject](#contextobject)
- [CustodyItemId](#custodyitemid)
- [CustodyItemRelationStatus](#custodyitemrelationstatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContextId](#kq_contextid)
- [KQ_CustodyItemId](#kq_custodyitemid)
- [KQ_Id](#kq_id)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContextId

- **Field API Name:** `ssot__ContextId__c`
- **Data Type:** TEXT
- **Description:** The context of the custody item record.

### ContextObject

- **Field API Name:** `ssot__ContextObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object which is referred as context. For example, Case;CaseProceeding;Complaint.

### CustodyItemId

- **Field API Name:** `ssot__CustodyItemId__c`
- **Data Type:** TEXT
- **Description:** The custody item that's related to a context.

### CustodyItemRelationStatus

- **Field API Name:** `ssot__CustodyItemRelationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of custody item with reference to the context. For example, Qualified, Disqualified.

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
- **Description:** The description of the custody item relation record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CustodyItemRelation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContextId

- **Field API Name:** `KQ_ContextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContextId

### KQ_CustodyItemId

- **Field API Name:** `KQ_CustodyItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustodyItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the custody item relation record.
