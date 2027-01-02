---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3b5a1cae562a08c315ca00d2dd2281e3ed2362f3a53c269f6305ee83ccbf63d
title: Location Group Product Exclusion Change DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-locationgroupprodexclchgdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationgroupprodexclchgdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c63aa7e62f18843f65c30c59479a70b2279d707ef1f6b80d38edb6d5a94b4ed
products:
  - Data 360
---
# Location Group Product Exclusion Change DMO

## Object Properties

**Object API Name:** `ssot__LocationGroupProdExclChg__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **LocationGroupId** has a FOREIGNKEY relationship with the [Location Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationgroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeDateTime](#changedatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalLocationGroupIdentifier](#externallocationgroupidentifier)
- [ExternalLocationIdentifier](#externallocationidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_Id](#kq_id)
- [KQ_LocationGroupId](#kq_locationgroupid)
- [KQ_LocationId](#kq_locationid)
- [KQ_ProductId](#kq_productid)
- [LocationGroupId](#locationgroupid)
- [LocationId](#locationid)
- [ProductId](#productid)
- [SKUNumber](#skunumber)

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

### ExternalLocationIdentifier

- **Field API Name:** `ssot__ExternalLocationIdentifier__c`
- **Data Type:** TEXT
- **Description:** Location Identifier in an external system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LocationGroupProdExclChg record. Maximum size is 15 characters.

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

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LocationGroupId

- **Field API Name:** `ssot__LocationGroupId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Location Group.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated location.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated product.

### SKUNumber

- **Field API Name:** `ssot__SKUNumber__c`
- **Data Type:** TEXT
- **Description:** Stock Keeping Unit.
