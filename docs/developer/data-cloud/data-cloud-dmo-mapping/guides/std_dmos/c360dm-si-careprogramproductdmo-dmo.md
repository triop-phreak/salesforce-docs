---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07f7615e05843d227d653c5b2aa0a57b3515e3ace4492ea751d511333c88da73
title: Care Program Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3058d2a1e83fe2401c3b7a16d9fae6e081175837e46ab724754bfd1d7a09f00
products:
  - Data 360
---
# Care Program Product DMO

## Object Properties

**Object API Name:** `ssot__CareProgramProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.


## Fields

- [CareProgramId](#careprogramid)
- [CareProgramPriceAmount](#careprogrampriceamount)
- [CareProgramProductAvailabilityStatus](#careprogramproductavailabilitystatus)
- [CareProgramProductStatus](#careprogramproductstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [Name](#name)
- [ProductId](#productid)

### CareProgramId

- **Field API Name:** `ssot__CareProgramId__c`
- **Data Type:** TEXT
- **Description:** The care program associated with a corresponding product.

### CareProgramPriceAmount

- **Field API Name:** `ssot__CareProgramPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** A standard list price for a given product in the context of a corresponding care program.

### CareProgramProductAvailabilityStatus

- **Field API Name:** `ssot__CareProgramProductAvailabilityStatus__c`
- **Data Type:** TEXT
- **Description:** The default availability of the product to an enrollee in the context of a care program, where some products or services are available to all enrollees, and others are limited to special circumstances, or are no longer available.

### CareProgramProductStatus

- **Field API Name:** `ssot__CareProgramProductStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the product in the context of a corresponding care program.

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
- **Description:** Required. A unique, system-generated identifier for this CareProgramProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The product associated with a corresponding care program.
