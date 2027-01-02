---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0ecaf4981c64908e8c5b76f96d0b54b340d0413747a95ce44b742be7fd72647
title: Applicant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfbd09e82a7e9c937e8ac47946e1691bf0d829a0ee4954cc8912162e2e986ac7
products:
  - Data 360
---
# Applicant DMO

## Object Properties

**Object API Name:** `ssot__Applicant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [ApplicantPhoneType](#applicantphonetype)
- [ApplicantRole](#applicantrole)
- [ApplicantStage](#applicantstage)
- [ApplicationId](#applicationid)
- [BirthDate](#birthdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FirstName](#firstname)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsLivingTogether](#islivingtogether)
- [IsPreparingFood](#ispreparingfood)
- [KQ_Id](#kq_id)
- [LastName](#lastname)
- [MiddleName](#middlename)
- [PartyProfileId](#partyprofileid)
- [PhoneNumber](#phonenumber)
- [PrefixText](#prefixtext)
- [SalutationText](#salutationtext)
- [SuffixText](#suffixtext)
- [UniqueReferenceNumber](#uniquereferencenumber)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** The reference ID for the applicant account contact.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Th reference ID for the applicant account.

### ApplicantPhoneType

- **Field API Name:** `ssot__ApplicantPhoneType__c`
- **Data Type:** TEXT
- **Description:** The phone type used by the applicant. Valid values include Mobile, Home, and Office.

### ApplicantRole

- **Field API Name:** `ssot__ApplicantRole__c`
- **Data Type:** TEXT
- **Description:** The role of the applicant. Valid values include Primary, Coborrower, and Cosigner.

### ApplicantStage

- **Field API Name:** `ssot__ApplicantStage__c`
- **Data Type:** TEXT
- **Description:** The stage of the application. Valid values include In Review, On Hold, Rejected, and Approved.

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The reference ID for the application.

### BirthDate

- **Field API Name:** `ssot__BirthDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of birth of the applicant.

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

### FirstName

- **Field API Name:** `ssot__FirstName__c`
- **Data Type:** TEXT
- **Description:** The first name of the applicant.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the Applicant record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The ID of the person who's an Applicant that completed an Application Form.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsLivingTogether

- **Field API Name:** `IsLivingTogether__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the applicant lives in the same house as the other applicants in the group.

### IsPreparingFood

- **Field API Name:** `IsPreparingFood__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the applicant prepares food with the other applicants in the group.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastName

- **Field API Name:** `ssot__LastName__c`
- **Data Type:** TEXT
- **Description:** The last name of the applicant.

### MiddleName

- **Field API Name:** `ssot__MiddleName__c`
- **Data Type:** TEXT
- **Description:** The middle name of the applicant.

### PartyProfileId

- **Field API Name:** `ssot__PartyProfileId__c`
- **Data Type:** TEXT
- **Description:** The reference ID for the applicant party profile.

### PhoneNumber

- **Field API Name:** `ssot__PhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The phone number of the applicant. Maximum size is 255 characters.

### PrefixText

- **Field API Name:** `ssot__PrefixText__c`
- **Data Type:** TEXT
- **Description:** The prefix of the applicant.

### SalutationText

- **Field API Name:** `ssot__SalutationText__c`
- **Data Type:** TEXT
- **Description:** The salutation of the applicant.

### SuffixText

- **Field API Name:** `ssot__SuffixText__c`
- **Data Type:** TEXT
- **Description:** The suffix of the applicant.

### UniqueReferenceNumber

- **Field API Name:** `ssot__UniqueReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** The applicant's unique reference number.
