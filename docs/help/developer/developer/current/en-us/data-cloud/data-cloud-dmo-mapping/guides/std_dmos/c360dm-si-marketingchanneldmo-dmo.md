---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ab566eaa018193350025b0bc55589c87de8b08eff8eeb747f1b074e17956aff
title: Marketing Channel DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketingchanneldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingchanneldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20c20cd91355eb213411a2a97fd282e31b0454584d77542453b095096f215696
products:
  - Data 360
---
# Marketing Channel DMO

## Object Properties

**Object API Name:** `ssot__MarketingChannel__dlm`  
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
- [MarketingChannelType](#marketingchanneltype)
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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MarketingChannel record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MarketingChannelType

- **Field API Name:** `ssot__MarketingChannelType__c`
- **Data Type:** TEXT
- **Description:** The type of marketing channel. Maximum size is 15 characters.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** A buyer side medium or channel Advertiser went onto for Advertising. For example, : Google Ads, Snapchat_v2, Facebook Earned, Youtube Ads, Google Ads Manager, DV 360, NYT Ad Platform, Xandr (Buyer side service) <Previously AppNexus>, sometimes affiliates: Taboola.
