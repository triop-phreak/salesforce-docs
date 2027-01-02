---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceec78a51f164b1dea7c3e0dd4a354c31914f10889c41b6c5e9e8e44d5a74319
title: Location Product Inventory Change DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-locationproductinventorychangedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationproductinventorychangedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 913fb178892d7b4913f9544e858daaac096d1fae4cb13dea9f1dd9058d88c154
products:
  - Data 360
---
# Location Product Inventory Change DMO

## Object Properties

**Object API Name:** `ssot__LocationProductInventoryChange__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [AvailableToFulfillQuantity](#availabletofulfillquantity)
- [AvailableToOrderQuantity](#availabletoorderquantity)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeDateTime](#changedatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDateTime](#effectivedatetime)
- [ExternalLocationIdentifier](#externallocationidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ProductId](#kq_productid)
- [LocationId](#locationid)
- [OnHandQuantity](#onhandquantity)
- [ProductId](#productid)
- [ReservedQuantity](#reservedquantity)
- [SafetyStockQuantity](#safetystockquantity)
- [SKUNumber](#skunumber)

### AvailableToFulfillQuantity

- **Field API Name:** `ssot__AvailableToFulfillQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Available to Fulfill is a computed quantity on the availability to fulfill inventory at a location.

### AvailableToOrderQuantity

- **Field API Name:** `ssot__AvailableToOrderQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Available to Order is a computed quantity on the availability to order the inventory. It takes into account futures as well.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeDateTime

- **Field API Name:** `ssot__ChangeDateTime__c`
- **Data Type:** DATETIME
- **Description:** Last updated date and time of the source record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveDateTime

- **Field API Name:** `ssot__EffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** The primary locale where an Employee assigned to the Job Position works.

### ExternalLocationIdentifier

- **Field API Name:** `ssot__ExternalLocationIdentifier__c`
- **Data Type:** TEXT
- **Description:** Location Identifier in an external system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LocationProductInventoryChange record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** TEXT
- **Description:** Whether the record is deleted.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated location of the inventory.

### OnHandQuantity

- **Field API Name:** `ssot__OnHandQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Inventory on hand at a location.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated product.

### ReservedQuantity

- **Field API Name:** `ssot__ReservedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Reserved inventory at the location for the SKU.

### SafetyStockQuantity

- **Field API Name:** `ssot__SafetyStockQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Inventory quantity that a merchant wants to hold back and not use in ATO/ATF calculations.

### SKUNumber

- **Field API Name:** `ssot__SKUNumber__c`
- **Data Type:** TEXT
- **Description:** Stock Keeping Unit.
