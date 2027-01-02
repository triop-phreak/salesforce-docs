---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 088af679094289a7921ce12d616262190a8cc5839cd88f35d0487d551e07cb55
title: Market Audience DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketaudiencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketaudiencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e37da58a622da848893fb868fc0fff920b1858b294ce4df2c8d424d0d3bbd9f
products:
  - Data 360
---
# Market Audience DMO

## Object Properties

**Object API Name:** `ssot__MarketAudience__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BatchCount](#batchcount)
- [BatchSizeQuantity](#batchsizequantity)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MarketAudienceStatus](#marketaudiencestatus)
- [MarketingAudienceNumber](#marketingaudiencenumber)
- [MemberCount](#membercount)
- [Name](#name)
- [Version](#version)

### BatchCount

- **Field API Name:** `ssot__BatchCount__c`
- **Data Type:** DOUBLE
- **Description:** # of batches in this Audience.

### BatchSizeQuantity

- **Field API Name:** `ssot__BatchSizeQuantity__c`
- **Data Type:** DOUBLE
- **Description:** # Audience Members in each batch.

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
- **Description:** Required. A unique, system-generated identifier for this MarketAudience record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MarketAudienceStatus

- **Field API Name:** `ssot__MarketAudienceStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the latest Audience in terms of activating the members.

### MarketingAudienceNumber

- **Field API Name:** `ssot__MarketingAudienceNumber__c`
- **Data Type:** TEXT
- **Description:** A user-facing ID that's  not automatically set using auto-number.

### MemberCount

- **Field API Name:** `ssot__MemberCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of members for the market audience.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Description of a Market Audience.

### Version

- **Field API Name:** `ssot__Version__c`
- **Data Type:** TEXT
- **Description:** The Market Audience Definition version number from which the Audience was materialized.
