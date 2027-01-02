---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b2f3ae7d025a1ff5ef749f05caec90e50515b5d3023ccc4915e5964e3c86907
title: Custody Chain Entry DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-custodychainentrydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-custodychainentrydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 819bc455c056a04f081ff0e053eb9189833970adc2a8af58345ec7fa19738e6c
products:
  - Data 360
---
# Custody Chain Entry DMO

## Object Properties

**Object API Name:** `ssot__CustodyChainEntry__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.
- **CustodianId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CustodianId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CustodyItemId** has a FOREIGNKEY relationship with the [Custody Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-custodyitemdmo-dmo.md) `Id` field.
- **CustodianId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ItemCustodySiteId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ItemCustodySiteId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CustodianId](#custodianid)
- [CustodianObject](#custodianobject)
- [CustodyChainEntryStatus](#custodychainentrystatus)
- [CustodyChainEntryVerfProcType](#custodychainentryverfproctype)
- [CustodyChainEntryVerfType](#custodychainentryverftype)
- [CustodyItemId](#custodyitemid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [ItemCustodySiteId](#itemcustodysiteid)
- [ItemCustodySiteObject](#itemcustodysiteobject)
- [KQ_CustodianId](#kq_custodianid)
- [KQ_CustodyItemId](#kq_custodyitemid)
- [KQ_Id](#kq_id)
- [KQ_ItemCustodySiteId](#kq_itemcustodysiteid)
- [KQ_ReferenceRecordId](#kq_referencerecordid)
- [Name](#name)
- [RecordUpdateInformation](#recordupdateinformation)
- [ReferenceRecordId](#referencerecordid)
- [ReferenceRecordObject](#referencerecordobject)
- [StartDateTime](#startdatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CustodianId

- **Field API Name:** `ssot__CustodianId__c`
- **Data Type:** TEXT
- **Description:** The user, organization, or location that has custody of the item.

### CustodianObject

- **Field API Name:** `ssot__CustodianObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object which is referred as custodian. For example, User;Account;AccountContact;ServiceTerritory.

### CustodyChainEntryStatus

- **Field API Name:** `ssot__CustodyChainEntryStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the custody entry record. Ex. New, Completed.

### CustodyChainEntryVerfProcType

- **Field API Name:** `ssot__CustodyChainEntryVerfProcType__c`
- **Data Type:** TEXT
- **Description:** The type of process in which a verification is performed.

### CustodyChainEntryVerfType

- **Field API Name:** `ssot__CustodyChainEntryVerfType__c`
- **Data Type:** TEXT
- **Description:** The type of verification for the item. Ex. No Signature,  Single Signature, Dual Signature.

### CustodyItemId

- **Field API Name:** `ssot__CustodyItemId__c`
- **Data Type:** TEXT
- **Description:** The parent custody item that's associated with the custody chain entry record.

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
- **Description:** The description of the custody chain entry record of the item.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of custody chain entry  the item.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CustodyChainEntry record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ItemCustodySiteId

- **Field API Name:** `ssot__ItemCustodySiteId__c`
- **Data Type:** TEXT
- **Description:** The place where the item is held in custody.

### ItemCustodySiteObject

- **Field API Name:** `ssot__ItemCustodySiteObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object which is referred as item custody site. Ex -Location;Address;ServiceTerritory.

### KQ_CustodianId

- **Field API Name:** `KQ_CustodianId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustodianId

### KQ_CustodyItemId

- **Field API Name:** `KQ_CustodyItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustodyItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ItemCustodySiteId

- **Field API Name:** `KQ_ItemCustodySiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ItemCustodySiteId

### KQ_ReferenceRecordId

- **Field API Name:** `KQ_ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the custody chain entry.

### RecordUpdateInformation

- **Field API Name:** `ssot__RecordUpdateInformation__c`
- **Data Type:** TEXT
- **Description:** Stores information about the update in the custody chain entry for which the record was created.

### ReferenceRecordId

- **Field API Name:** `ssot__ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The stage, step, task, or any custom object for which the custody entry is created.

### ReferenceRecordObject

- **Field API Name:** `ssot__ReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The name of the reference object storing the stage, step, or task, or the custom object record for which the custody chain entry is created.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of custody chain entry for the item.
