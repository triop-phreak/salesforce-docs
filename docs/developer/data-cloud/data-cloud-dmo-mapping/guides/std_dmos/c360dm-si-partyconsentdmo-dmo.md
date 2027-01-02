---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e699a5def49e133a7ae7436aa711ae8c181e07672771cf6aef449066c678b723
title: Party Consent DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyconsentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyconsentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cde4bebf68019410e6b3b7c091a21779dd3620025e2e905845ed92fef91886f4
products:
  - Data 360
---
# Party Consent DMO

Represents consent preferences for an individual

## Object Properties

**Object API Name:** `ssot__PartyConsent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsentCapturedContactPointType](#consentcapturedcontactpointtype)
- [ConsentCapturedDateTime](#consentcaptureddatetime)
- [ConsentCapturedSource](#consentcapturedsource)
- [ConsentCapturedSourceName](#consentcapturedsourcename)
- [ConsentGrantors](#consentgrantors)
- [ConsentStatusId](#consentstatusid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)
- [PrivacyConsentStatusId](#privacyconsentstatusid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsentCapturedContactPointType

- **Field API Name:** `ssot__ConsentCapturedContactPointType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the consent captured contact point type.

### ConsentCapturedDateTime

- **Field API Name:** `ssot__ConsentCapturedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the consent captured date time.

### ConsentCapturedSource

- **Field API Name:** `ssot__ConsentCapturedSource__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the consent captured source.

### ConsentCapturedSourceName

- **Field API Name:** `ssot__ConsentCapturedSourceName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the consent captured source name.

### ConsentGrantors

- **Field API Name:** `ssot__ConsentGrantors__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the consent grantors.

### ConsentStatusId

- **Field API Name:** `ssot__ConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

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
- **Description:** Required. A unique, system-generated identifier for this PartyConsent record. Maximum size is 36 characters.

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
- **Description:** The date and time of the last modification to this record.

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

### PrivacyConsentStatusId

- **Field API Name:** `ssot__PrivacyConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
