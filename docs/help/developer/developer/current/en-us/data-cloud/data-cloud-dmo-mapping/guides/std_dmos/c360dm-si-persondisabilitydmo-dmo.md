---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76be7002ece858faf3ebeb1bf4192919e44c042d99b9fa0e500aa037c837e199
title: Person Disability DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-persondisabilitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-persondisabilitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75d70f5682f07dcd4508b74c6c5a142afe0f91c0a6b19503704de935de78c45a
products:
  - Data 360
---
# Person Disability DMO

## Object Properties

**Object API Name:** `ssot__PersonDisability__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ApprovedRecordId** has a FOREIGNKEY relationship with the [Person Disability DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-persondisabilitydmo-dmo.md) `Id` field.
- **VerifyingUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ApprovedRecordId](#approvedrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsAccommodationRequired](#isaccommodationrequired)
- [KQ_ApprovedRecordId](#kq_approvedrecordid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_VerifyingUserId](#kq_verifyinguserid)
- [Name](#name)
- [RankQuantity](#rankquantity)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [Type](#type)
- [VerificationDate](#verificationdate)
- [VerificationStatus](#verificationstatus)
- [VerifiedBy](#verifiedby)
- [VerifiedByOtherText](#verifiedbyothertext)
- [VerifyingUserId](#verifyinguserid)

### ApprovedRecordId

- **Field API Name:** `ApprovedRecordId__c`
- **Data Type:** TEXT
- **Description:** The approved disability record that this record proposes a change to. The system populates this field when an applicant submits a change to an existing approved disability record.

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

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Effective Date on which disability ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonDisability record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The individual with whom this disability is associated.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAccommodationRequired

- **Field API Name:** `ssot__IsAccommodationRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the individual requires accommodation.

### KQ_ApprovedRecordId

- **Field API Name:** `KQ_ApprovedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApprovedRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_VerifyingUserId

- **Field API Name:** `KQ_VerifyingUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VerifyingUserId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Person Disability.

### RankQuantity

- **Field API Name:** `ssot__RankQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The level of disability.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Effective Date on which disability started.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the disability.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of disability.

### VerificationDate

- **Field API Name:** `ssot__VerificationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the disability was verified.

### VerificationStatus

- **Field API Name:** `VerificationStatus__c`
- **Data Type:** TEXT
- **Description:** The current verification state of the record. For example, Draft, Verified, Pending Review, Rejected.

### VerifiedBy

- **Field API Name:** `ssot__VerifiedBy__c`
- **Data Type:** TEXT
- **Description:** The verifier of the disability in the individual.

### VerifiedByOtherText

- **Field API Name:** `ssot__VerifiedByOtherText__c`
- **Data Type:** TEXT
- **Description:** Specifies details of the verifier of the disability, such as title, name and position.

### VerifyingUserId

- **Field API Name:** `VerifyingUserId__c`
- **Data Type:** TEXT
- **Description:** The internal user who reviewed and approved the disability record during the verification process.
