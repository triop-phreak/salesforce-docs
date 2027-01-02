---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3d3b15395042906da4f513396b5a2af47deecd8c1ad72224f4a2c9118185e69
title: Engagement Channel Type Consent DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementchanneltypeconsentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypeconsentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d3118c062a1da1ce93710047b4376f09e61e38a1761a7b3c3fb0b1025c9db38
products:
  - Data 360
---
# Engagement Channel Type Consent DMO

Represents consent preferences for an individual, specific to a mode of communication such as SMS Messages or Email.

## Object Properties

**Object API Name:** `ssot__EngagementChannelTypeConsent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ConsentStatusId** has a FOREIGNKEY relationship with the [Consent Status DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-consentstatusdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsentCapturedDateTime](#consentcaptureddatetime)
- [ConsentCapturedSourceName](#consentcapturedsourcename)
- [ConsentStatusId](#consentstatusid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataUsePurposeId](#datausepurposeid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ConsentStatusId](#kq_consentstatusid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [Name](#name)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsentCapturedDateTime

- **Field API Name:** `ssot__ConsentCapturedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the consent captured date time.

### ConsentCapturedSourceName

- **Field API Name:** `ssot__ConsentCapturedSourceName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the consent captured source name.

### ConsentStatusId

- **Field API Name:** `ssot__ConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataUsePurposeId

- **Field API Name:** `ssot__DataUsePurposeId__c`
- **Data Type:** TEXT
- **Description:** The reason for contacting a prospect or customer, such as for billing, marketing, or surveys.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective from date.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective to date.

### EngagementChannelTypeId

- **Field API Name:** `ssot__EngagementChannelTypeId__c`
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
- **Description:** Required. A unique, system-generated identifier for this EngagementChannelTypeConsent record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ConsentStatusId

- **Field API Name:** `KQ_ConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConsentStatusId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
