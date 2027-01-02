---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2c79955bff0c867c90250bca7adba95e96c78686e654bc66562b148c9e35692
title: Quote Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-quoteproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-quoteproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee79a21792dc1d3bdcdfcd10119530036d321e76180a86ec7d2d1c3a46c6cac7
products:
  - Data 360
---
# Quote Product DMO

## Object Properties

**Object API Name:** `ssot__QuoteProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PriceBookEntryId** has a FOREIGNKEY relationship with the [Price Book Entry DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-pricebookentrydmo-dmo.md) `Id` field.
- **QuoteId** has a FOREIGNKEY relationship with the [Quote DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-quotedmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PriceBookEntryId](#kq_pricebookentryid)
- [KQ_ProductId](#kq_productid)
- [KQ_QuoteId](#kq_quoteid)
- [ListPriceAmount](#listpriceamount)
- [Name](#name)
- [PriceBookEntryId](#pricebookentryid)
- [ProductId](#productid)
- [QuotedQuantity](#quotedquantity)
- [QuoteId](#quoteid)
- [UnitPriceAmount](#unitpriceamount)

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
- **Description:** Required. A unique, system-generated identifier for this QuoteProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PriceBookEntryId

- **Field API Name:** `KQ_PriceBookEntryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PriceBookEntryId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_QuoteId

- **Field API Name:** `KQ_QuoteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QuoteId

### ListPriceAmount

- **Field API Name:** `ssot__ListPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** List price for one unit of the quote product. Value is inherited from the associated PriceBookEntry upon quote product creation.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The primary name or label for this QuoteProduct record. Maximum size is 255 characters.

### PriceBookEntryId

- **Field API Name:** `ssot__PriceBookEntryId__c`
- **Data Type:** TEXT
- **Description:** A list of products and their prices.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** What is intended to be sold. For example, goods, services, bundles, made to order products.

### QuotedQuantity

- **Field API Name:** `ssot__QuotedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity of product associated with the quote.

### QuoteId

- **Field API Name:** `ssot__QuoteId__c`
- **Data Type:** TEXT
- **Description:** Reference to the quote header.

### UnitPriceAmount

- **Field API Name:** `ssot__UnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** What the customer is paying for one unit of the product. This provides a way to override the standard List price.
