---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 326036c928312cf2b24785ec783f4149581cd1f15e0d460d06c46f08a4918419
title: Communication Subscription Channel Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-communicationsubscriptionchanneltypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptionchanneltypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e28838a123be7010a8d48ef465968f2e1c55b2e9d8a630468692bbcafe0c996e
products:
  - Data 360
---
# Communication Subscription Channel Type DMO

Represents the engagement channel through which you can reach a customer for a communication subscription.

## Object Properties

**Object API Name:** `ssot__CommunicationSubscriptionChannelType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CommunicationSubscriptionId** has a FOREIGNKEY relationship with the [Communication Subscription DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptiondmo-dmo.md) `Id` field.
- **EngagementChannelUsageId** has a FOREIGNKEY relationship with the [Engagement Channel Usage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchannelusagedmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **EngagementChannelId** has a FOREIGNKEY relationship with the [Engagement Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneldmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommunicationSubscriptionId](#communicationsubscriptionid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementChannelId](#engagementchannelid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [EngagementChannelUsageId](#engagementchannelusageid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CommunicationSubscriptionId](#kq_communicationsubscriptionid)
- [KQ_EngagementChannelId](#kq_engagementchannelid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_EngagementChannelUsageId](#kq_engagementchannelusageid)
- [KQ_Id](#kq_id)
- [SenderCode](#sendercode)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommunicationSubscriptionId

- **Field API Name:** `ssot__CommunicationSubscriptionId__c`
- **Data Type:** TEXT
- **Description:** Represents a customer's subscription preferences for a specific communication.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelId

- **Field API Name:** `ssot__EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** An actor or business that serves as a provider for an Engagement Channel Type. For example AT&T, Telia and T-Mobile are Engagement Channels for the telephone call Engagement Channel Type.

### EngagementChannelTypeId

- **Field API Name:** `ssot__EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelUsageId

- **Field API Name:** `ssot__EngagementChannelUsageId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CommunicationSubscriptionChannelType record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CommunicationSubscriptionId

- **Field API Name:** `KQ_CommunicationSubscriptionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CommunicationSubscriptionId

### KQ_EngagementChannelId

- **Field API Name:** `KQ_EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelId

### KQ_EngagementChannelTypeId

- **Field API Name:** `KQ_EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelTypeId

### KQ_EngagementChannelUsageId

- **Field API Name:** `KQ_EngagementChannelUsageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelUsageId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SenderCode

- **Field API Name:** `ssot__SenderCode__c`
- **Data Type:** TEXT
- **Description:** A network-specific access codes used for sending and receiving messages (both SMS and MMS) between consumers and companies.
