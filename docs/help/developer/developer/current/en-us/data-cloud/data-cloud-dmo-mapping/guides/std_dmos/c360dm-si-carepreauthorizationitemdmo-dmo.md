---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 201a424d591825451b757889d2803449ac329a64033cf275b94e1f5cae5b70eb
title: Care Preauthorization Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carepreauthorizationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carepreauthorizationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f5d08bc51a8c6ac139ff7a233c7aa397c5c58fbbdfe0118b7906b3171529acf
products:
  - Data 360
---
# Care Preauthorization Item DMO

## Object Properties

**Object API Name:** `ssot__CarePreauthorizationItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CarePreauthorizationId** has a FOREIGNKEY relationship with the [Care Preauthorization DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carepreauthorizationdmo-dmo.md) `Id` field.


## Fields

- [CarePreauthorizationId](#carepreauthorizationid)
- [CarePreauthorizationNoteText](#carepreauthorizationnotetext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndingServiceCode](#endingservicecode)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [ItemQuantity](#itemquantity)
- [KQ_CarePreauthorizationId](#kq_carepreauthorizationid)
- [KQ_Id](#kq_id)
- [Laterality](#laterality)
- [Name](#name)
- [PreauthitemSequenceNumber](#preauthitemsequencenumber)
- [SequenceNumber](#sequencenumber)
- [SourceSystemModifiedDate](#sourcesystemmodifieddate)
- [SourceSystemName](#sourcesystemname)
- [StartingServiceCode](#startingservicecode)
- [UnitValueText](#unitvaluetext)

### CarePreauthorizationId

- **Field API Name:** `ssot__CarePreauthorizationId__c`
- **Data Type:** TEXT
- **Description:** The details of items included in a preauthorization for care under a member's plan.

### CarePreauthorizationNoteText

- **Field API Name:** `ssot__CarePreauthorizationNoteText__c`
- **Data Type:** TEXT
- **Description:** Notes about this preauthorized care item.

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

### EndingServiceCode

- **Field API Name:** `ssot__EndingServiceCode__c`
- **Data Type:** TEXT
- **Description:** The ending service code for the category of care being provided.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CarePreauthorizationItem record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ItemQuantity

- **Field API Name:** `ssot__ItemQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the care preauthorization item quantity.

### KQ_CarePreauthorizationId

- **Field API Name:** `KQ_CarePreauthorizationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePreauthorizationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Laterality

- **Field API Name:** `ssot__Laterality__c`
- **Data Type:** TEXT
- **Description:** The side of the body receiving care.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of this preauthorized care item.

### PreauthitemSequenceNumber

- **Field API Name:** `ssot__PreauthitemSequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Sequence of this item among the preauthorized care items.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Sequence of this item among the preauthorized care items.

### SourceSystemModifiedDate

- **Field API Name:** `ssot__SourceSystemModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which this preauthorization was last changed on its source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the system this preauthorization record was obtained from.

### StartingServiceCode

- **Field API Name:** `ssot__StartingServiceCode__c`
- **Data Type:** TEXT
- **Description:** The starting service code for the category of care being provided.

### UnitValueText

- **Field API Name:** `ssot__UnitValueText__c`
- **Data Type:** TEXT
- **Description:** Units by which the preauthorized quantity is measured.
