---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 154ec54e5f5ca11620f66711cabe943ccb384c07f3ec6eff9371aec7285c1daa
title: Authorization Form Consent DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authorizationformconsentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformconsentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a6c52994bfae873a1ccea770cc19b6dfb93b5ebbe205c4b2849a39da9a3162e
products:
  - Data 360
---
# Authorization Form Consent DMO

Where, when, and how consent has been granted by a party for a specific form, set of terms and conditions, or privacy policy

## Object Properties

**Object API Name:** `ssot__AuthorizationFormConsent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **ConsentStatusId** has a FOREIGNKEY relationship with the [Consent Status DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-consentstatusdmo-dmo.md) `Id` field.
- **AuthorizationFormTextId** has a FOREIGNKEY relationship with the [Authorization Form Text DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformtextdmo-dmo.md) `Id` field.


## Fields

- [AuthorizationFormTextId](#authorizationformtextid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsentCapturedDateTime](#consentcaptureddatetime)
- [ConsentCapturedSourceName](#consentcapturedsourcename)
- [ConsentStatusId](#consentstatusid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [EntityId](#entityid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AuthorizationFormTextId](#kq_authorizationformtextid)
- [KQ_ConsentStatusId](#kq_consentstatusid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [Name](#name)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)

### AuthorizationFormTextId

- **Field API Name:** `ssot__AuthorizationFormTextId__c`
- **Data Type:** TEXT
- **Description:** Required. The authorization form text that the Individual consented to.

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

### EntityId

- **Field API Name:** `ssot__EntityId__c`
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
- **Description:** Required. A unique, system-generated identifier for this AuthorizationFormConsent record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AuthorizationFormTextId

- **Field API Name:** `KQ_AuthorizationFormTextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthorizationFormTextId

### KQ_ConsentStatusId

- **Field API Name:** `KQ_ConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConsentStatusId

### KQ_EngagementChannelTypeId

- **Field API Name:** `KQ_EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelTypeId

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
