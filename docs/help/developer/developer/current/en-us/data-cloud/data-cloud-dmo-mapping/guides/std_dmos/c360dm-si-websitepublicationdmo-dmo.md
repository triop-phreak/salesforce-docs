---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80fdc485efcbbd911066941f53490bda76a6d50755ea6a21077f83c208335705
title: Website Publication DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-websitepublicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websitepublicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bf21f1234ac9ac468869ea905ba068c9599b3b2be5cf0e0004a4fd30024676f
products:
  - Data 360
---
# Website Publication DMO

## Object Properties

**Object API Name:** `ssot__WebsitePublication__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentId](#digitalcontentid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** Campaign associated with the Website Publication.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ssot__ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** The channel engagement associated with the website Publication.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentId

- **Field API Name:** `ssot__DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Information created in electronic media, that can be shared across multiple channels.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Website Publication Id (Primary Key).

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_DigitalContentId

- **Field API Name:** `KQ_DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** A short description of the Website Publication.
