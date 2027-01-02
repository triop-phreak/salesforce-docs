---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b44d7ef7e8a761a0b65738677d8d8cf3cfad783b2873c48da3e59a00c2833a5
title: Price Book Entry DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-pricebookentrydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-pricebookentrydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 653e10218f729fc70acfacdb42795cc784aedb9fec5a4c876519cde5e733cf2f
products:
  - Data 360
---
# Price Book Entry DMO

## Object Properties

**Object API Name:** `ssot__PriceBookEntry__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **PricebookId** has a FOREIGNKEY relationship with the [Price Book DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-pricebookdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsArchived](#isarchived)
- [IsDeleted](#isdeleted)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_PricebookId](#kq_pricebookid)
- [KQ_ProductId](#kq_productid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LowestUnitPriceAmount](#lowestunitpriceamount)
- [Name](#name)
- [PricebookId](#pricebookid)
- [ProductId](#productid)
- [StandardPriceAmount](#standardpriceamount)
- [SystemModstamp](#systemmodstamp)
- [UnitListPriceAmount](#unitlistpriceamount)
- [UseStandardPrice](#usestandardprice)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PriceBookEntry record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Is the price book entry active or not.

### IsArchived

- **Field API Name:** `ssot__IsArchived__c`
- **Data Type:** TEXT
- **Description:** Whether the price book entry is archived.

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** TEXT
- **Description:** Whether the price book entry is deleted.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_PricebookId

- **Field API Name:** `KQ_PricebookId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PricebookId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### LowestUnitPriceAmount

- **Field API Name:** `ssot__LowestUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Lowest Unit Price Amount.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this PriceBookEntry record. Maximum size is 255 characters.

### PricebookId

- **Field API Name:** `ssot__PricebookId__c`
- **Data Type:** TEXT
- **Description:** Reference to price book.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier for the related Product record. Maximum size is 36 characters.

### StandardPriceAmount

- **Field API Name:** `ssot__StandardPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The standard price amount for the price book entry.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### UnitListPriceAmount

- **Field API Name:** `ssot__UnitListPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** What is the list price for the product in this price book.

### UseStandardPrice

- **Field API Name:** `ssot__UseStandardPrice__c`
- **Data Type:** TEXT
- **Description:** Use the products price as defined in the standard price book.
