---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc342f1b7169933df88b48426c2b5e1cff1bfc1cdfcf98716a44b997f4e106fa
title: Presentation Page Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-presentationpageproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationpageproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00c772746e89f1464b9c388f32d8341501096ef3027db7510024605f4fa49002
products:
  - Data 360
---
# Presentation Page Product DMO

## Object Properties

**Object API Name:** `ssot__PresentationPageProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductReferenceRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductReferenceRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ProductGuidanceId** has a FOREIGNKEY relationship with the [Product Guidance DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productguidancedmo-dmo.md) `Id` field.
- **PresentationPageId** has a FOREIGNKEY relationship with the [Presentation Page DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationpagedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayOrderNumber](#displayordernumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PresentationPageId](#kq_presentationpageid)
- [KQ_ProductGuidanceId](#kq_productguidanceid)
- [KQ_ProductReferenceRecordId](#kq_productreferencerecordid)
- [PresentationPageId](#presentationpageid)
- [ProductGuidanceId](#productguidanceid)
- [ProductRecordObject](#productrecordobject)
- [ProductReferenceRecordId](#productreferencerecordid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** Name of the original source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the order of the related product message(product guidance) within the presentation page.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PresentationPageProduct record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PresentationPageId

- **Field API Name:** `KQ_PresentationPageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PresentationPageId

### KQ_ProductGuidanceId

- **Field API Name:** `KQ_ProductGuidanceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductGuidanceId

### KQ_ProductReferenceRecordId

- **Field API Name:** `KQ_ProductReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductReferenceRecordId

### PresentationPageId

- **Field API Name:** `ssot__PresentationPageId__c`
- **Data Type:** TEXT
- **Description:** Indicates the reference to the presentation page.

### ProductGuidanceId

- **Field API Name:** `ssot__ProductGuidanceId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Product Guidance object, linking a specific product message to the presentation page.

### ProductRecordObject

- **Field API Name:** `ssot__ProductRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the product record.

### ProductReferenceRecordId

- **Field API Name:** `ssot__ProductReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** A reference to both the Product2 and LSMarketableProduct objects, associating a product with the presentation page.
