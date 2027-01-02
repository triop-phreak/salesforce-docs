---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4efc263e7fc1d59b52d96496fa8885d07b05e2f64c98449c061be111854f969
title: Custody Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-custodyitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-custodyitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28c21a21af74f3f59652d3202b9d1b0b3310e77350c9f77f0273519f3efb961c
products:
  - Data 360
---
# Custody Item DMO

## Object Properties

**Object API Name:** `ssot__CustodyItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubjectId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CollectionDateTime](#collectiondatetime)
- [CustodyItemCategory](#custodyitemcategory)
- [CustodyItemStatus](#custodyitemstatus)
- [CustodyItemUsageType](#custodyitemusagetype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SubjectId](#kq_subjectid)
- [Name](#name)
- [SubjectId](#subjectid)
- [SubjectObject](#subjectobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CollectionDateTime

- **Field API Name:** `ssot__CollectionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the custody item was collected.

### CustodyItemCategory

- **Field API Name:** `ssot__CustodyItemCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the item that's in custody. Ex. Physical, Digital.

### CustodyItemStatus

- **Field API Name:** `ssot__CustodyItemStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the item that's in custody. Ex. New, In Review, Approved, Rejected.

### CustodyItemUsageType

- **Field API Name:** `ssot__CustodyItemUsageType__c`
- **Data Type:** TEXT
- **Description:** Specifies which subject area or industry is using this. For example, Public Sector, Healhcare.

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
- **Description:** The description of the item that's in custody.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the custody item or the custody chain.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CustodyItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the custody item.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** The subject for which a custody item is collected.

### SubjectObject

- **Field API Name:** `ssot__SubjectObject__c`
- **Data Type:** TEXT
- **Description:** The name of subject object.
