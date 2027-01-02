---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6037fb9654cc3efd0d1212796f5de62465a8e519e4f0e7779ee9796c25db3ec6
title: Party Business License DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partybusinesslicensedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partybusinesslicensedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe4118c729a8e78cb73dad8900fa4f5c6b57a1069980eedb0dbe535059c3b233
products:
  - Data 360
---
# Party Business License DMO

## Object Properties

**Object API Name:** `ssot__PartyBusinessLicense__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactPointAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **BusinessTypeId** has a FOREIGNKEY relationship with the [Business Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businesstypedmo-dmo.md) `Id` field.
- **IssuingPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **ReceivingPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **RegulatoryAuthTypeId** has a FOREIGNKEY relationship with the [Regulatory Authorization Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthorizationtypedmo-dmo.md) `Id` field.
- **ApplicationFormId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ParentPartyBusinessLicenseId** has a FOREIGNKEY relationship with the [Party Business License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partybusinesslicensedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [ApplicationFormId](#applicationformid)
- [BusinessTypeId](#businesstypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceScopeType](#compliancescopetype)
- [ContactId](#contactid)
- [ContactPointAddressId](#contactpointaddressid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsLicenseExempted](#islicenseexempted)
- [IssuingPartyId](#issuingpartyid)
- [KQ_BusinessTypeId](#kq_businesstypeid)
- [KQ_ContactPointAddressId](#kq_contactpointaddressid)
- [KQ_Id](#kq_id)
- [KQ_IssuingPartyId](#kq_issuingpartyid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ReceivingPartyId](#kq_receivingpartyid)
- [KQ_RegulatoryAuthTypeId](#kq_regulatoryauthtypeid)
- [LicenseCategory](#licensecategory)
- [LicenseExpirationDate](#licenseexpirationdate)
- [LicenseIdentifier](#licenseidentifier)
- [LicenseIssuedDate](#licenseissueddate)
- [LicenseNumber](#licensenumber)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ParentPartyBusinessLicenseId](#parentpartybusinesslicenseid)
- [ReceivingPartyId](#receivingpartyid)
- [RegulatoryAuthTypeId](#regulatoryauthtypeid)
- [Status](#status)
- [VerificationStatus](#verificationstatus)
- [VerifiedOnDate](#verifiedondate)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the authorized organization.

### ApplicationFormId

- **Field API Name:** `ApplicationFormId__c`
- **Data Type:** TEXT
- **Description:** The application against which this license is granted.

### BusinessTypeId

- **Field API Name:** `ssot__BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** The reference to the business type associated with the license.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceScopeType

- **Field API Name:** `ssot__ComplianceScopeType__c`
- **Data Type:** TEXT
- **Description:** The compliance scope of the business license.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the business license.

### ContactPointAddressId

- **Field API Name:** `ssot__ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** The address for which the business license is associated.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** A unique, system-generated identifier for this PartyBusinessLicense record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is active.

### IsLicenseExempted

- **Field API Name:** `ssot__IsLicenseExempted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the license is exempted or not.

### IssuingPartyId

- **Field API Name:** `ssot__IssuingPartyId__c`
- **Data Type:** TEXT
- **Description:** The party who issues the license.

### KQ_BusinessTypeId

- **Field API Name:** `KQ_BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessTypeId

### KQ_ContactPointAddressId

- **Field API Name:** `KQ_ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointAddressId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssuingPartyId

- **Field API Name:** `KQ_IssuingPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuingPartyId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ReceivingPartyId

- **Field API Name:** `KQ_ReceivingPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReceivingPartyId

### KQ_RegulatoryAuthTypeId

- **Field API Name:** `KQ_RegulatoryAuthTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryAuthTypeId

### LicenseCategory

- **Field API Name:** `ssot__LicenseCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the license.

### LicenseExpirationDate

- **Field API Name:** `ssot__LicenseExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the license expired.

### LicenseIdentifier

- **Field API Name:** `LicenseIdentifier__c`
- **Data Type:** TEXT
- **Description:** An additional identifier or number associated with the license. Ex. State license number, permit number, registration number, certificate number.

### LicenseIssuedDate

- **Field API Name:** `ssot__LicenseIssuedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the license was issued.

### LicenseNumber

- **Field API Name:** `ssot__LicenseNumber__c`
- **Data Type:** TEXT
- **Description:** An ID or number associated with the license.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Party Business License.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The PartyBusinessLicense's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### ParentPartyBusinessLicenseId

- **Field API Name:** `ParentPartyBusinessLicenseId__c`
- **Data Type:** TEXT
- **Description:** The parent party business license associated with this license.

### ReceivingPartyId

- **Field API Name:** `ssot__ReceivingPartyId__c`
- **Data Type:** TEXT
- **Description:** The party( person or organization etc) who receives the license.

### RegulatoryAuthTypeId

- **Field API Name:** `RegulatoryAuthTypeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the regulatory authorization type.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The current status of the license. Ex. Inactive, Revoked, Draft, Verified.

### VerificationStatus

- **Field API Name:** `VerificationStatus__c`
- **Data Type:** TEXT
- **Description:** The verification status of the business license.

### VerifiedOnDate

- **Field API Name:** `ssot__VerifiedOnDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when the license was verified.
