---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 588ad0681b9c1fb669e5b223038190143f5d1e2e3a692a1526d9434558ad2edd
title: Communication Subscription Consent DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-communicationsubscriptionconsentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptionconsentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20f878c999c218013cedf45d564852a39ab67606bf77d1c305a3386ad9f7b4ef
products:
  - Data 360
---
# Communication Subscription Consent DMO

Is used to store the preferences for one engagement channel on one communication subscription (channel). Created by care coordinator/patient.

## Object Properties

**Object API Name:** `ssot__CommunicationSubscriptionConsent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConsentStatusId** has a FOREIGNKEY relationship with the [Consent Status DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-consentstatusdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **CommunicationSubscriptionChannelTypeId** has a FOREIGNKEY relationship with the [Communication Subscription Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptionchanneltypedmo-dmo.md) `Id` field.


## Fields

- [BrandId](#brandid)
- [BusinessBrandId](#businessbrandid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommunicationSubscriptionChannelType](#communicationsubscriptionchanneltype)
- [CommunicationSubscriptionChannelTypeId](#communicationsubscriptionchanneltypeid)
- [CommunicationSubscriptionId](#communicationsubscriptionid)
- [ConsentCapturedDateTime](#consentcaptureddatetime)
- [ConsentCapturedSourceName](#consentcapturedsourcename)
- [ConsentCapturedSourceType](#consentcapturedsourcetype)
- [ConsentStatus](#consentstatus)
- [ConsentStatusId](#consentstatusid)
- [ContactPointConsentId](#contactpointconsentid)
- [ContactPointId](#contactpointid)
- [ContactPointValueText](#contactpointvaluetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataUsePurposeId](#datausepurposeid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [EnagementChannelType](#enagementchanneltype)
- [EngagementChannelTypeConsentId](#engagementchanneltypeconsentid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CommunicationSubscriptionChannelTypeI](#kq_communicationsubscriptionchanneltypei)
- [KQ_ConsentStatusId](#kq_consentstatusid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)
- [PersonalAccountId](#personalaccountid)

### BrandId

- **Field API Name:** `ssot__BrandId__c`
- **Data Type:** TEXT
- **Description:** The sum of name, term, design, symbol, and other feature that identifies one good or service as distinct from those of other sellers or other Internal Organizations within the same organization.

### BusinessBrandId

- **Field API Name:** `ssot__BusinessBrandId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommunicationSubscriptionChannelType

- **Field API Name:** `ssot__CommunicationSubscriptionChannelType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the communication subscription channel type.

### CommunicationSubscriptionChannelTypeId

- **Field API Name:** `ssot__CommunicationSubscriptionChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** The engagement channel through which you can reach a customer for a communication subscription.

### CommunicationSubscriptionId

- **Field API Name:** `ssot__CommunicationSubscriptionId__c`
- **Data Type:** TEXT
- **Description:** Represents a customer's subscription preferences for a specific communication.

### ConsentCapturedDateTime

- **Field API Name:** `ssot__ConsentCapturedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When consent for Marketing or other Data Use Purpose was obtained from an end user. Valid values include: Web Form, API, and Import.

### ConsentCapturedSourceName

- **Field API Name:** `ssot__ConsentCapturedSourceName__c`
- **Data Type:** TEXT
- **Description:** A denormalized field that describes the Consent Captured Source Type field, which defines the Type of consent source.

### ConsentCapturedSourceType

- **Field API Name:** `ssot__ConsentCapturedSourceType__c`
- **Data Type:** TEXT
- **Description:** How consent for Marketing or other Data Use Purpose was obtained from an end user. Valid values include: Web Form, API, and Import.

### ConsentStatus

- **Field API Name:** `ssot__ConsentStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the consent status.

### ConsentStatusId

- **Field API Name:** `ssot__ConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContactPointConsentId

- **Field API Name:** `ssot__ContactPointConsentId__c`
- **Data Type:** TEXT
- **Description:** Consent to a subscription on a specific contact point implies ContactPointConsent.

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** All contact points for a party. For example, phone 123-4567, email info@northerntrailoutfitters.com.

### ContactPointValueText

- **Field API Name:** `ssot__ContactPointValueText__c`
- **Data Type:** TEXT
- **Description:** An email address, phone number, social handle or other user name that's  used to communicate with an individual.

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

### EnagementChannelType

- **Field API Name:** `ssot__EnagementChannelType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the enagement channel type.

### EngagementChannelTypeConsentId

- **Field API Name:** `ssot__EngagementChannelTypeConsentId__c`
- **Data Type:** TEXT
- **Description:** The engagement channel through which you can reach a customer for a communication subscription.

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
- **Description:** Required. A unique, system-generated identifier for this CommunicationSubscriptionConsent record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CommunicationSubscriptionChannelTypeI

- **Field API Name:** `KQ_CommunicationSubscriptionChannelTypeI__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CommunicationSubscriptionChannelTypeI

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

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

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

### PersonalAccountId

- **Field API Name:** `ssot__PersonalAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
