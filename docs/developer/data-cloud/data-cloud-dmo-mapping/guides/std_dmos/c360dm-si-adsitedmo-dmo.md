---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a047fb5680be4fae9ab6d0f67c0f9d4c10e087fee96b8771679babf37eab3fc4
title: Ad Site DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adsitedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adsitedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6888547c497df76c8fc85e4ca82492f44f8da8e08adc5d4c052335683343f33d
products:
  - Data 360
---
# Ad Site DMO

## Object Properties

**Object API Name:** `ssot__AdSite__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdSiteCategory](#adsitecategory)
- [AdSiteGroup](#adsitegroup)
- [AdSiteNetwork](#adsitenetwork)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AdSiteCategory

- **Field API Name:** `ssot__AdSiteCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the Ad Site.

### AdSiteGroup

- **Field API Name:** `ssot__AdSiteGroup__c`
- **Data Type:** TEXT
- **Description:** The group of the Ad Site.

### AdSiteNetwork

- **Field API Name:** `ssot__AdSiteNetwork__c`
- **Data Type:** TEXT
- **Description:** The network of the Ad Site.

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
- **Description:** Required. A unique, system-generated identifier for this AdSite record. Maximum size is 15 characters.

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
- **Description:** The name of the publisher website or platform engaged in the campaign. Possible values include Bloomberg, NYTimes, and BBC. Values can also include the broker or affiliate engaged for publishing, for example, Taboola.
