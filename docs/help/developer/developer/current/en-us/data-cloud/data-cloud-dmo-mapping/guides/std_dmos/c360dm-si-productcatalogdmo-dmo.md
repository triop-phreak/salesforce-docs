---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c8b08f2e53006b29063e1243f00387f21265f6ee646beaf298ac28bfe226439
title: Product Catalog DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productcatalogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcatalogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff00aed7aabdbb09033dd71c49808b1187d17b6d5e648f62c55dfc8134eb4e43
products:
  - Data 360
---
# Product Catalog DMO

## Object Properties

**Object API Name:** `ssot__ProductCatalog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [ProductCatalogTranslations](#productcatalogtranslations)

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active from date.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active to date.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProductCatalog record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the ProductCatlog record.

### ProductCatalogTranslations

- **Field API Name:** `ssot__ProductCatalogTranslations__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product catalog translations.
