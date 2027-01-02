---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76be249fb71ff4b59f5b313638424b37b8af26b1e4cc2ada0dab6aaadd1496c2
title: Message Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-messagetemplatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-messagetemplatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e6054ce5204a9d73334e380b8ebd687bec793bd1fc67f2a97b86e56bee169ee
products:
  - Data 360
---
# Message Template DMO

## Object Properties

**Object API Name:** `ssot__MessageTemplate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementAssetNumber](#engagementassetnumber)
- [EngagementAssetType](#engagementassettype)
- [EngagementAssetTypeId](#engagementassettypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementAssetNumber

- **Field API Name:** `ssot__EngagementAssetNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement asset number.

### EngagementAssetType

- **Field API Name:** `ssot__EngagementAssetType__c`
- **Data Type:** TEXT
- **Description:** Associated Engagement Asset Type.

### EngagementAssetTypeId

- **Field API Name:** `ssot__EngagementAssetTypeId__c`
- **Data Type:** TEXT
- **Description:** Associated Engagement Asset Type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MessageTemplate record. Maximum size is 15 characters.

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
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Description of an Engagement Asset.
