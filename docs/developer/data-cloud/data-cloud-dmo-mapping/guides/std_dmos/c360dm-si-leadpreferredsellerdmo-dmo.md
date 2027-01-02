---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 904d1531b97b559d75bdf33f51c0041b65b059139cd18d9bdfc51228a348509d
title: Lead Preferred Seller DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-leadpreferredsellerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leadpreferredsellerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 357ad3ad3f07383de58c249a3a2e1f2e5d7fd34a73d51bd98db3fdf13bf10977
products:
  - Data 360
---
# Lead Preferred Seller DMO

## Object Properties

**Object API Name:** `ssot__LeadPreferredSeller__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LeadId](#leadid)
- [LeadSellerRole](#leadsellerrole)
- [Name](#name)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The associated Account record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The associated Contact record.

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
- **Description:** Required. A unique, system-generated identifier for this LeadPreferredSeller record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LeadId

- **Field API Name:** `ssot__LeadId__c`
- **Data Type:** TEXT
- **Description:** The associated Lead record.

### LeadSellerRole

- **Field API Name:** `ssot__LeadSellerRole__c`
- **Data Type:** TEXT
- **Description:** The role of the Account in relation to the associated Lead, such as the Lead's preferred partner or dealer.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Lead Line Item.
