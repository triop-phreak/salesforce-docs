---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f6470aabf1fb97058128cd1ff33639cc162c247d4275c81e9785d8d938dd2d4
title: Party Accreditation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyaccreditationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyaccreditationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d063a450c112d24fb27966c5f20495c102056781adeb78bf0c7fbd34ec0b20b
products:
  - Data 360
---
# Party Accreditation DMO

## Object Properties

**Object API Name:** `ssot__PartyAccreditation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IssuingPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **ReceivingPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [AccreditationIssuerName](#accreditationissuername)
- [AccreditationRating](#accreditationrating)
- [AccreditationStatus](#accreditationstatus)
- [AccreditationSubType](#accreditationsubtype)
- [AccreditationType](#accreditationtype)
- [AccreditingBody](#accreditingbody)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuingPartyId](#issuingpartyid)
- [KQ_Id](#kq_id)
- [KQ_IssuingPartyId](#kq_issuingpartyid)
- [KQ_ReceivingPartyId](#kq_receivingpartyid)
- [LastFullSurveyDate](#lastfullsurveydate)
- [LastOnsiteSurveyDate](#lastonsitesurveydate)
- [ReceivingPartyId](#receivingpartyid)

### AccreditationIssuerName

- **Field API Name:** `ssot__AccreditationIssuerName__c`
- **Data Type:** TEXT
- **Description:** The name of the organization that's sued the accreditation.

### AccreditationRating

- **Field API Name:** `ssot__AccreditationRating__c`
- **Data Type:** TEXT
- **Description:** The accreditation rating.

### AccreditationStatus

- **Field API Name:** `ssot__AccreditationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of accreditation. For example, Accredited.

### AccreditationSubType

- **Field API Name:** `ssot__AccreditationSubType__c`
- **Data Type:** TEXT
- **Description:** The sub-type of accreditation. Examples from healthcare use-case: General, Children's, Long Term Acute Care (LTACH).

### AccreditationType

- **Field API Name:** `ssot__AccreditationType__c`
- **Data Type:** TEXT
- **Description:** The type of accreditation. Examples from healthcare use-case: Ambulatory Health Care, Behavioral Health Care, Critical Access Hospitals.

### AccreditingBody

- **Field API Name:** `ssot__AccreditingBody__c`
- **Data Type:** TEXT
- **Description:** The issuing body of accreditation. Examples from healthcare use-case: Joint Commission.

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

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Date from which the accreditation is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** Date from which the accreditation is no longer valid.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this PartyAccreditation record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuingPartyId

- **Field API Name:** `ssot__IssuingPartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party issuing the accreditation.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssuingPartyId

- **Field API Name:** `KQ_IssuingPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuingPartyId

### KQ_ReceivingPartyId

- **Field API Name:** `KQ_ReceivingPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReceivingPartyId

### LastFullSurveyDate

- **Field API Name:** `ssot__LastFullSurveyDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when last full survey was done.

### LastOnsiteSurveyDate

- **Field API Name:** `ssot__LastOnsiteSurveyDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when last onsite survey was done.

### ReceivingPartyId

- **Field API Name:** `ssot__ReceivingPartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party receiving the accreditation.
