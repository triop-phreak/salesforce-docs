---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04e2e6be4fe60ea742b43c28780b5a18aba15dd8d27052a25fd09b3babb85adf
title: Location Group Product Inventory Change DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-locationgroupprodinvchgdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationgroupprodinvchgdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2e9a5871739d741425807557e3d568737c73e41d412d328b63ad1c2571a46a7
products:
  - Data 360
---
# Location Group Product Inventory Change DMO

## Object Properties

**Object API Name:** `ssot__LocationGroupProdInvChg__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **LocationGroupId** has a FOREIGNKEY relationship with the [Location Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationgroupdmo-dmo.md) `Id` field.


## Fields

- [AvailableToFulfillQuantity](#availabletofulfillquantity)
- [AvailableToOrderQuantity](#availabletoorderquantity)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeDateTime](#changedatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalLocationGroupIdentifier](#externallocationgroupidentifier)
- [GroupReservedQuantity](#groupreservedquantity)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_Id](#kq_id)
- [KQ_LocationGroupId](#kq_locationgroupid)
- [KQ_ProductId](#kq_productid)
- [LocationGroupId](#locationgroupid)
- [OnHandQuantity](#onhandquantity)
- [ProductId](#productid)
- [ReservedQuantity](#reservedquantity)
- [SafetyStockQuantity](#safetystockquantity)
- [SharedGroupReservedQuantity](#sharedgroupreservedquantity)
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

### ExternalLocationGroupIdentifier

- **Field API Name:** `ssot__ExternalLocationGroupIdentifier__c`
- **Data Type:** TEXT
- **Description:** Location Group Identifier in an external system.

### GroupReservedQuantity

- **Field API Name:** `ssot__GroupReservedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total count of reservations at a group that are only at the group level (not allocated), and that were made at this group specifically.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LocationGroupProdInvChg record. Maximum size is 15 characters.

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

### KQ_LocationGroupId

- **Field API Name:** `KQ_LocationGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationGroupId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LocationGroupId

- **Field API Name:** `ssot__LocationGroupId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Location Group.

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
- **Description:** The total count of reservations at a group. It includes all group level reservations, all reservations that have been transferred to that group's locations (allocated), and shared reservations from another group.

### SafetyStockQuantity

- **Field API Name:** `ssot__SafetyStockQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Inventory quantity that a merchant wants to hold back and not use in ATO/ATF calculations.

### SharedGroupReservedQuantity

- **Field API Name:** `ssot__SharedGroupReservedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total count of reservations that were made at ANOTHER group, but whose inventory is held at, and can only be allocated/fulfilled by, a location that's  ALSO shared with this group.

### SKUNumber

- **Field API Name:** `ssot__SKUNumber__c`
- **Data Type:** TEXT
- **Description:** Stock Keeping Unit.
