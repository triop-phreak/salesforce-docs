---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f04c20127f9bf9f75ad6c6f1c72f201027d0172a3acf9fa8da027819127aa99f
title: Product Translation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-producttranslationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-producttranslationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b36eef83578165b39dcfa8620184c21aa04c2a02f63489c1fa83691e5ae2a80
products:
  - Data 360
---
# Product Translation DMO

Represents localized product information for different languages and regions. Each record contains the translated product name and description for a specific locale.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProductTranslation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **LocaleId** has a FOREIGNKEY relationship with the [Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-localedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LocaleId](#kq_localeid)
- [KQ_ProductId](#kq_productid)
- [LocaleId](#localeid)
- [ProductDescription](#productdescription)
- [ProductId](#productid)
- [ProductLongDescription](#productlongdescription)
- [ProductName](#productname)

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
- **Description:** The unique identifier for a specific product translation record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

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
- **Description:** The identifier of the locale that defines the language/region for this translation.

### ProductDescription

- **Field API Name:** `ProductDescription__c`
- **Data Type:** TEXT
- **Description:** The localized product description shown to users in the specified locale.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the base product that this translation belongs to.

### ProductLongDescription

- **Field API Name:** `ProductLongDescription__c`
- **Data Type:** TEXT
- **Description:** The localized product long description shown to users in the specified locale.

### ProductName

- **Field API Name:** `ProductName__c`
- **Data Type:** TEXT
- **Description:** The localized product name shown to users in the specified locale.
