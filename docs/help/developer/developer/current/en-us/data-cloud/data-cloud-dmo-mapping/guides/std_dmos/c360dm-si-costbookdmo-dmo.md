---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39009edebbee1a7b80c83c1bcf65862d2d3c6bf16839e323cb63329ec2e6f165
title: Cost Book DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-costbookdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-costbookdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95f219426c93e8d1e1fe3dab8fda32412adbab5d97ea2ebf54e3ee139ea0167b
products:
  - Data 360
---
# Cost Book DMO

## Object Properties

**Object API Name:** `ssot__CostBook__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDateTime](#effectivefromdatetime)
- [EffectiveToDateTime](#effectivetodatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDefault](#isdefault)
- [KQ_Id](#kq_id)
- [Name](#name)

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

### EffectiveFromDateTime

- **Field API Name:** `ssot__EffectiveFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Cost model comes into effect.

### EffectiveToDateTime

- **Field API Name:** `ssot__EffectiveToDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time till when the Cost model remains effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CostBook record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDefault

- **Field API Name:** `ssot__IsDefault__c`
- **Data Type:** TEXT
- **Description:** Whether this costbook is a default costbook.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the cost book.
