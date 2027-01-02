---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11dd97583fd03e374519806de67f44b8be2e6bb465c8a07d27f8b5eef385dccf
title: Engagement Channel DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementchanneldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46698e00a6ad8fe52b41f3b723281d63cc7de65ad8260a088db999a6cc2b89d8
products:
  - Data 360
---
# Engagement Channel DMO

## Object Properties

**Object API Name:** `ssot__EngagementChannel__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsentType](#consenttype)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementChannelNumber](#engagementchannelnumber)
- [EngagementChannelType](#engagementchanneltype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [SenderCode](#sendercode)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsentType

- **Field API Name:** `ssot__ConsentType__c`
- **Data Type:** TEXT
- **Description:** Ways of requesting consent from a user. Possibel values are:  - Implicit - Explicit - Double Opt-In.  Certain countries require explicit or double opt-in consent for certain types of communication.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** A nation with its own government, occupying a particular territory. For SMS Engagement Channels, Sender Code is specific to a Country, which may mandate a Consent Type for SMS messaging.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelNumber

- **Field API Name:** `ssot__EngagementChannelNumber__c`
- **Data Type:** TEXT
- **Description:** A user-facing ID that's not automatically set using auto-number.

### EngagementChannelType

- **Field API Name:** `ssot__EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** Type of channel through which the engagement occurred, such as email, SMS, or push notification.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementChannel record. Maximum size is 36 characters.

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
- **Description:** Description for an Engagement Channel. Examples: Twitter, Facebook (for Engagement Channel Type = Social.

### SenderCode

- **Field API Name:** `ssot__SenderCode__c`
- **Data Type:** TEXT
- **Description:** A network-specific access codes used for sending and receiving messages (both SMS and MMS) between consumers and companies.
