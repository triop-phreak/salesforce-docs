---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64f6b01fb33bc20ed766310a4f3c6c59d7859862db4a01ab2e5432e290ae3581
title: Voice Call Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-voicecallengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voicecallengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e2398828e4585e51218437e26097e258dfc1f51403c925c09635fc0ec660802
products:
  - Data 360
---
# Voice Call Engagement DMO

## Object Properties

**Object API Name:** `ssot__VoiceCallEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VoiceCallId** has a FOREIGNKEY relationship with the [Voice Call DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voicecalldmo-dmo.md) `Id` field.
- **EngagementActionId** has a FOREIGNKEY relationship with the [Engagement Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementactiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementActionId](#engagementactionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementActionId](#kq_engagementactionid)
- [KQ_Id](#kq_id)
- [KQ_VoiceCallId](#kq_voicecallid)
- [VoiceCallFromName](#voicecallfromname)
- [VoiceCallFromPhoneNumber](#voicecallfromphonenumber)
- [VoiceCallId](#voicecallid)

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

### EngagementActionId

- **Field API Name:** `ssot__EngagementActionId__c`
- **Data Type:** TEXT
- **Description:** The engagement action associated with the voice call engagement.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VoiceCallEngagement record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementActionId

- **Field API Name:** `KQ_EngagementActionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementActionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_VoiceCallId

- **Field API Name:** `KQ_VoiceCallId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VoiceCallId

### VoiceCallFromName

- **Field API Name:** `ssot__VoiceCallFromName__c`
- **Data Type:** TEXT
- **Description:** The Name of the caller profile associated with a phone call or voice message.

### VoiceCallFromPhoneNumber

- **Field API Name:** `ssot__VoiceCallFromPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The phone number of the sender profile associated with a phone call or voice mail at the time of send.

### VoiceCallId

- **Field API Name:** `ssot__VoiceCallId__c`
- **Data Type:** TEXT
- **Description:** The voice call associated with the voice call engagement.
