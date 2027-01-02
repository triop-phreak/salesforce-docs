---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78b82c7db8027a06cc9b772c0a58c3544d19b4eaa9235832fb046d36c459b325
title: Personalization Schema DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personalizationschemadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationschemadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9f4a809cf7d52ace0261c9e157843ed55076ec26911dbcf5be38c4298987ca8
products:
  - Data 360
---
# Personalization Schema DMO

## Object Properties

**Object API Name:** `ssot__PersonalizationSchema__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataModelObjectId](#datamodelobjectid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PersonalizationType](#personalizationtype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataModelObjectId

- **Field API Name:** `ssot__DataModelObjectId__c`
- **Data Type:** TEXT
- **Description:** The base structure of a personalization is defined using a Data Model Object. This stores the unique ID of a DMO.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The output format for a given personalization point. Customers is able to add descriptions, for example Personalization schema that uses the Recommendation Introduction Text attribute and presents Goods Product data model object content to visitors.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonalizationSchema record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** True if the personalization schema is active, false if it is not.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The output format for a given personalization point. Customers is able to name their own schemas for example Recommendations: Goods Product.

### PersonalizationType

- **Field API Name:** `ssot__PersonalizationType__c`
- **Data Type:** TEXT
- **Description:** How the personalized information must be interpreted. The Type is usually be 'Recommendation'.
