---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 264697c5cca1ed45c8013fd133c7a2a2bafc9000119f069e31c14952331a151d
title: Product Packaging Unit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productpackagingunitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productpackagingunitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dd0f342cc65a83f61d87113794e7dc6ec0b9123e626a20235850a076979d669
products:
  - Data 360
---
# Product Packaging Unit DMO

## Object Properties

**Object API Name:** `ssot__ProductPackagingUnit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HasOrderAbility](#hasorderability)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsConsumerPackagingUnit](#isconsumerpackagingunit)
- [IsOrderUnit](#isorderunit)
- [IsPriceUnit](#ispriceunit)
- [KQ_Id](#kq_id)
- [PackagingUnitType](#packagingunittype)
- [PiecesPerParentPackagingUnitCount](#piecesperparentpackagingunitcount)
- [PiecesPerSmallestPackagingUnitCount](#piecespersmallestpackagingunitcount)
- [ProductId](#productid)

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

### HasOrderAbility

- **Field API Name:** `ssot__HasOrderAbility__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the unit of measure can be ordered.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Product Packaging Unit record  and this is a primary key.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsConsumerPackagingUnit

- **Field API Name:** `ssot__IsConsumerPackagingUnit__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the unit represents the samllest unit that's  sole directly to the consumers.

### IsOrderUnit

- **Field API Name:** `ssot__IsOrderUnit__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the item is a default order unit.

### IsPriceUnit

- **Field API Name:** `ssot__IsPriceUnit__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the item is a price unit.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PackagingUnitType

- **Field API Name:** `ssot__PackagingUnitType__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Product Packaging Unit Type record. It classifies the hierarchical level of a product's packaging ranging from the smallest sellable unit to bulk units: like Layer or Pallet.

### PiecesPerParentPackagingUnitCount

- **Field API Name:** `ssot__PiecesPerParentPackagingUnitCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of pieces of this unit of measure that the parent unit of measure contains.

### PiecesPerSmallestPackagingUnitCount

- **Field API Name:** `ssot__PiecesPerSmallestPackagingUnitCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of pieces of the smallest unit that this unit contains.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Identifies what is intended to be sold. For example, goods, services, bundles, made to order products.
