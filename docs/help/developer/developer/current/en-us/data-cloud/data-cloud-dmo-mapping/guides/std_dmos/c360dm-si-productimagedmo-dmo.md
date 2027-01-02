---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8f55fa2deb3a61be266293b155dd1c9ad088119397c5fd849f1dd5029b825a7
title: Product Image DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productimagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productimagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4980ddf916919bcae085e83e6118e9e002744b0c06a829f88ad1a2a3512692a9
products:
  - Data 360
---
# Product Image DMO

Represents an image associated with a product, including its URL, view type, and localization settings.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProductImage_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **LocaleId** has a FOREIGNKEY relationship with the [Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-localedmo-dmo.md) `Id` field.
- **ImageId** has a FOREIGNKEY relationship with the [Image DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-imagedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [ImageAlternateText](#imagealternatetext)
- [ImageId](#imageid)
- [ImageTitleText](#imagetitletext)
- [ImageUrl](#imageurl)
- [ImageViewType](#imageviewtype)
- [InternalOrganizationId](#internalorganizationid)
- [IsDefault](#isdefault)
- [KQ_Id](#kq_id)
- [KQ_ImageId](#kq_imageid)
- [KQ_LocaleId](#kq_localeid)
- [KQ_ProductId](#kq_productid)
- [LocaleId](#localeid)
- [ProductId](#productid)
- [Version](#version)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ImageAlternateText

- **Field API Name:** `ImageAlternateText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the image alternate text.

### ImageId

- **Field API Name:** `ImageId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ImageTitleText

- **Field API Name:** `ImageTitleText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the image title text.

### ImageUrl

- **Field API Name:** `ImageUrl__c`
- **Data Type:** TEXT
- **Description:** The URL for image url.

### ImageViewType

- **Field API Name:** `ImageViewType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the image view type.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDefault

- **Field API Name:** `IsDefault__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is default (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ImageId

- **Field API Name:** `KQ_ImageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ImageId

### KQ_LocaleId

- **Field API Name:** `KQ_LocaleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocaleId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LocaleId

- **Field API Name:** `LocaleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Version

- **Field API Name:** `Version__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the version.
