---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbfd317fa747ea6b1e82af5cea2809f4a49e29c463ffdfd6d74b268f7fa8c548
title: Mail Letter DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-mailletterdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-mailletterdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74fd9c8eacbeca47e9fd5722d01d5421b7f4a9ffca0fd3e984132bde6e3dffc6
products:
  - Data 360
---
# Mail Letter DMO

## Object Properties

**Object API Name:** `ssot__MailLetter__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ChannelEngagementId** has a FOREIGNKEY relationship with the [Channel Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-channelengagementdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryAddressCityName](#deliveryaddresscityname)
- [DeliveryAddressPostalCode](#deliveryaddresspostalcode)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ChannelEngagementId](#kq_channelengagementid)
- [KQ_Id](#kq_id)
- [MessageText](#messagetext)
- [PostmarkDate](#postmarkdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ssot__ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** The channel engagement associated with the mail letter.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryAddressCityName

- **Field API Name:** `ssot__DeliveryAddressCityName__c`
- **Data Type:** TEXT
- **Description:** The city of the recipient where the item was delivered.

### DeliveryAddressPostalCode

- **Field API Name:** `ssot__DeliveryAddressPostalCode__c`
- **Data Type:** TEXT
- **Description:** The postal code of the recipient where the item was delivered.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MailLetter record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ChannelEngagementId

- **Field API Name:** `KQ_ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChannelEngagementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MessageText

- **Field API Name:** `ssot__MessageText__c`
- **Data Type:** TEXT
- **Description:** Free text field that contains the message in the mail message.

### PostmarkDate

- **Field API Name:** `ssot__PostmarkDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the item was delivered into the care of the postal system.
