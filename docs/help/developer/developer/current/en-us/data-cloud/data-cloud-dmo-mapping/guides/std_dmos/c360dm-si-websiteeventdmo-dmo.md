---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8584f0c0803f3644bb540768f1a6f454abe547f537b241aa5811806eccb4fef0
title: Website Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-websiteeventdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websiteeventdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 668e9dee4bacca56ce7a1662c2127b772e846c199346ac34c3801dca87cd3109
products:
  - Data 360
---
# Website Event DMO

## Object Properties

**Object API Name:** `ssot__WebsiteEvent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [WebsiteEventCategory](#websiteeventcategory)
- [WebsiteEventCategoryDescription](#websiteeventcategorydescription)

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
- **Description:** Required. A unique, system-generated identifier for this WebsiteEvent record. Maximum size is 15 characters.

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
- **Description:** The name given to a specific type of event on a website. Example :add_to_cart, view_item, add_payment_info, add_to_wishlist, Scroll, Page_view.

### WebsiteEventCategory

- **Field API Name:** `ssot__WebsiteEventCategory__c`
- **Data Type:** TEXT
- **Description:** The category or classification of an event on a website.

### WebsiteEventCategoryDescription

- **Field API Name:** `ssot__WebsiteEventCategoryDescription__c`
- **Data Type:** TEXT
- **Description:** A label used to further describe or differentiate events within the same category.
