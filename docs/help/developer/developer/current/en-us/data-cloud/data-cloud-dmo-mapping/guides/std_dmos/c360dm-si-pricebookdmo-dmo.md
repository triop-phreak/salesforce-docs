---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c6763cb324871639a0508f119b6aec11bd01125598f6233dc50131a4ab5d269
title: Price Book DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-pricebookdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-pricebookdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94de044e4a0730affc1b3f816bb7191b8f4603f573d63bae222c0ae44ae1fe06
products:
  - Data 360
---
# Price Book DMO

## Object Properties

**Object API Name:** `ssot__PriceBook__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CostBookId](#costbookid)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsArchived](#isarchived)
- [IsDeleted](#isdeleted)
- [IsStandardPriceBook](#isstandardpricebook)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OwnerId](#ownerid)
- [ValidFromDateTime](#validfromdatetime)
- [ValidToDateTime](#validtodatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CostBookId

- **Field API Name:** `ssot__CostBookId__c`
- **Data Type:** TEXT
- **Description:** Costbook associated with the Pricebook.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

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
- **Description:** Description of the price book.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PriceBook record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Is the price book active or not.

### IsArchived

- **Field API Name:** `ssot__IsArchived__c`
- **Data Type:** TEXT
- **Description:** Whether the price book is archived.

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** TEXT
- **Description:** Whether the price book is deleted.

### IsStandardPriceBook

- **Field API Name:** `ssot__IsStandardPriceBook__c`
- **Data Type:** TEXT
- **Description:** Whether this price book is the standard one or not.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Name of this object. This field is read-only for the standard price book. Label is Price Book Name. Maximum size is 255 characters.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** Reference to the price book owner. For example, user.

### ValidFromDateTime

- **Field API Name:** `ssot__ValidFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** Validity start date time for the PriceBook.

### ValidToDateTime

- **Field API Name:** `ssot__ValidToDateTime__c`
- **Data Type:** DATETIME
- **Description:** Validity end date time for the PriceBook.
