---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b68c8dcfe624427814a958aabc04cb0509875cbace6826acf31bbbe7bb98053
title: Promotion Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotiontemplatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiontemplatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b0ccc598058b96c16a6c61e5d005cd168f63c0b358cb3964b6dbfb1cf1e2b2
products:
  - Data 360
---
# Promotion Template DMO

## Object Properties

**Object API Name:** `ssot__PromotionTemplate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Descrpition](#descrpition)
- [DeveloperName](#developername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Status](#status)
- [TemplateCategory](#templatecategory)
- [TemplateVersionNumber](#templateversionnumber)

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

### Descrpition

- **Field API Name:** `ssot__Descrpition__c`
- **Data Type:** TEXT
- **Description:** The description of the template.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** The developer name of the promotion template.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PromotionTemplate record. Maximum size is 15 characters.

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
- **Description:** The name of the template.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the promotion template.

### TemplateCategory

- **Field API Name:** `ssot__TemplateCategory__c`
- **Data Type:** TEXT
- **Description:** The type of promotion template.

### TemplateVersionNumber

- **Field API Name:** `ssot__TemplateVersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The version number of the promotion template.
