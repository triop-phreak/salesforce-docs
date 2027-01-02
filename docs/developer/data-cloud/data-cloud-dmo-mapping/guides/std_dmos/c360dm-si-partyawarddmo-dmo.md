---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 936afa6bb3782982ee00344d6b9c721a68d8232bc300ce6a5962f5ee9d805e7e
title: Party Award DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyawarddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyawarddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b48050faaf542457a3d408815d582f9291b51c91aa4447400329fd8c1705b9ff
products:
  - Data 360
---
# Party Award DMO

## Object Properties

**Object API Name:** `ssot__PartyAward__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReceivingPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **IssuingPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [AwardDate](#awarddate)
- [AwardIdentifier](#awardidentifier)
- [AwardIssuerName](#awardissuername)
- [AwardStatus](#awardstatus)
- [AwardVerificationStatus](#awardverificationstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IssuingPartyId](#issuingpartyid)
- [KQ_Id](#kq_id)
- [KQ_IssuingPartyId](#kq_issuingpartyid)
- [KQ_ReceivingPartyId](#kq_receivingpartyid)
- [ReceivingPartyId](#receivingpartyid)
- [VerifiedDate](#verifieddate)

### AwardDate

- **Field API Name:** `ssot__AwardDate__c`
- **Data Type:** DATETIME
- **Description:** Date the award was given.

### AwardIdentifier

- **Field API Name:** `ssot__AwardIdentifier__c`
- **Data Type:** TEXT
- **Description:** Text Identifier of the award.

### AwardIssuerName

- **Field API Name:** `ssot__AwardIssuerName__c`
- **Data Type:** TEXT
- **Description:** The name of the  the organization that's sued the award.

### AwardStatus

- **Field API Name:** `ssot__AwardStatus__c`
- **Data Type:** TEXT
- **Description:** The status of award. For example, Awarded.

### AwardVerificationStatus

- **Field API Name:** `ssot__AwardVerificationStatus__c`
- **Data Type:** TEXT
- **Description:** The verification status of award. For example, Verified.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this PartyAward record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the award is active.

### IssuingPartyId

- **Field API Name:** `ssot__IssuingPartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party issuing the award.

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

### ReceivingPartyId

- **Field API Name:** `ssot__ReceivingPartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party receiving the award.

### VerifiedDate

- **Field API Name:** `ssot__VerifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the award was verified.
