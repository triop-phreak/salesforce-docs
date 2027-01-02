---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37c9787032c0d36ed3fb062188b2a3bb59192f4d00d79dcba2c347338747bce7
title: Ad Conversion Tag DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adconversiontagdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adconversiontagdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 299eaa9f194a48cd9981931daa2800f3b7410a55cca8f90f5cb0f67b2971e850
products:
  - Data 360
---
# Ad Conversion Tag DMO

## Object Properties

**Object API Name:** `ssot__AdConversionTag__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdConversionTagGroup](#adconversiontaggroup)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PrimaryAdConversionTagCategoryName](#primaryadconversiontagcategoryname)

### AdConversionTagGroup

- **Field API Name:** `ssot__AdConversionTagGroup__c`
- **Data Type:** TEXT
- **Description:** The group of the Ad Conversion Tag.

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
- **Description:** Required. A unique, system-generated identifier for this AdConversionTag record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name assigned to the conversion tag for identification and reporting purposes.

### PrimaryAdConversionTagCategoryName

- **Field API Name:** `ssot__PrimaryAdConversionTagCategoryName__c`
- **Data Type:** TEXT
- **Description:** A primary classification that categorizes conversion tags based on their function or on the type of conversion they track.
