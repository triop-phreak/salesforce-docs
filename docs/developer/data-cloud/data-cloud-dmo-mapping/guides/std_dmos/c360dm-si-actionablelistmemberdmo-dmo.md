---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7717e31e6c546a7cc571c74cd30ade0b64255f917c0b45546582bcb6ec36bfa1
title: Actionable List Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actionablelistmemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionablelistmemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e37050e48caa33ca37dcb178d6ce5232540aa6b29db103f27985ea130379194a
products:
  - Data 360
---
# Actionable List Member DMO

## Object Properties

**Object API Name:** `ssot__ActionableListMember__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ActionableListId** has a FOREIGNKEY relationship with the [Actionable List DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionablelistdmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.


## Fields

- [ActionableListId](#actionablelistid)
- [AssignmentStatus](#assignmentstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActionableListId](#kq_actionablelistid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceRecordId](#kq_referencerecordid)
- [Name](#name)
- [ReferenceRecordId](#referencerecordid)
- [ReferenceRecordObject](#referencerecordobject)

### ActionableListId

- **Field API Name:** `ssot__ActionableListId__c`
- **Data Type:** TEXT
- **Description:** The Actionable List that's associated with the Actionable List Member.

### AssignmentStatus

- **Field API Name:** `ssot__AssignmentStatus__c`
- **Data Type:** TEXT
- **Description:** The Assignment Status of the Actionable List Member.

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
- **Description:** Required. A unique, system-generated identifier for the ActionableListMember record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActionableListId

- **Field API Name:** `KQ_ActionableListId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionableListId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceRecordId

- **Field API Name:** `KQ_ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Actionable List Member.

### ReferenceRecordId

- **Field API Name:** `ssot__ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The record of the reference object that's associated with the Actional List Member.

### ReferenceRecordObject

- **Field API Name:** `ssot__ReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Reference Record field record for the Actionable List Member.
