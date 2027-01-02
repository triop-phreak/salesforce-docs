---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4757af4b7c6937c60bdda61c2a92ce35808f73a1abd22b90d167eb5b2905ebf2
title: Party Profile Address DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyprofileaddressdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyprofileaddressdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d16c61171eeeb198228e31c37e3e696ec5455264fc011185c03aeec6460f62d1
products:
  - Data 360
---
# Party Profile Address DMO

## Object Properties

**Object API Name:** `ssot__PartyProfileAddress__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyProfileId** has a FOREIGNKEY relationship with the [Party Profile DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyprofiledmo-dmo.md) `Id` field.
- **AddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **ApprovedRecordId** has a FOREIGNKEY relationship with the [Party Profile Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyprofileaddressdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Applicant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicantdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **VerifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AddressId](#addressid)
- [AddressVerificationStatus](#addressverificationstatus)
- [ApprovedRecordId](#approvedrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCurrentAddress](#iscurrentaddress)
- [IsNegativeAddress](#isnegativeaddress)
- [IsPermanentAddress](#ispermanentaddress)
- [IsPrimaryAddress](#isprimaryaddress)
- [KQ_AddressId](#kq_addressid)
- [KQ_ApprovedRecordId](#kq_approvedrecordid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [KQ_PartyProfileId](#kq_partyprofileid)
- [KQ_VerifiedById](#kq_verifiedbyid)
- [Name](#name)
- [PartyId](#partyid)
- [PartyObject](#partyobject)
- [PartyProfileAddressType](#partyprofileaddresstype)
- [PartyProfileId](#partyprofileid)
- [ValidityEndDate](#validityenddate)
- [ValidityStartDate](#validitystartdate)
- [VerificationDate](#verificationdate)
- [VerifiedById](#verifiedbyid)

### AddressId

- **Field API Name:** `ssot__AddressId__c`
- **Data Type:** TEXT
- **Description:** Address of the party.

### AddressVerificationStatus

- **Field API Name:** `ssot__AddressVerificationStatus__c`
- **Data Type:** TEXT
- **Description:** Whether the party profile address is verified. For example, Verified, Not Verified.

### ApprovedRecordId

- **Field API Name:** `ApprovedRecordId__c`
- **Data Type:** TEXT
- **Description:** The approved address record that this record proposes a change to. The system populates this field when an applicant submits a change to an existing approved address.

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
- **Description:** Required. A unique, system-generated identifier for this PartyProfileAddress record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCurrentAddress

- **Field API Name:** `ssot__IsCurrentAddress__c`
- **Data Type:** BOOLEAN
- **Description:** Denoting whether the entered address is the current address of the applicant/customer. Applicable for lending.

### IsNegativeAddress

- **Field API Name:** `ssot__IsNegativeAddress__c`
- **Data Type:** BOOLEAN
- **Description:** Denoting whether the address is in a risky area or an area where there are more defaults. The application is then likely to be rejected. Applicable for lending.

### IsPermanentAddress

- **Field API Name:** `ssot__IsPermanentAddress__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the address of the party profile is a permanent address (true) or not (false).

### IsPrimaryAddress

- **Field API Name:** `ssot__IsPrimaryAddress__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the party's address is the primary address.

### KQ_AddressId

- **Field API Name:** `KQ_AddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AddressId

### KQ_ApprovedRecordId

- **Field API Name:** `KQ_ApprovedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApprovedRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_PartyProfileId

- **Field API Name:** `KQ_PartyProfileId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyProfileId

### KQ_VerifiedById

- **Field API Name:** `KQ_VerifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VerifiedById

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the party profile address.

### PartyId

- **Field API Name:** `PartyId__c`
- **Data Type:** TEXT
- **Description:** The party associated with this address record.

### PartyObject

- **Field API Name:** `PartyObject__c`
- **Data Type:** TEXT
- **Description:** Name of the object referenced by the party. For example, Applicant, Account.

### PartyProfileAddressType

- **Field API Name:** `ssot__PartyProfileAddressType__c`
- **Data Type:** TEXT
- **Description:** Type of address in the AddressText associated with the party profile. For example, Shipping, Billing, Temporary.

### PartyProfileId

- **Field API Name:** `ssot__PartyProfileId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier of the party profile.

### ValidityEndDate

- **Field API Name:** `ssot__ValidityEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until when the party profile address is valid.

### ValidityStartDate

- **Field API Name:** `ssot__ValidityStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the party profile address becomes valid.

### VerificationDate

- **Field API Name:** `ssot__VerificationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the party profile address was verified.

### VerifiedById

- **Field API Name:** `VerifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who reviewed and approved this address record during the verification process.
