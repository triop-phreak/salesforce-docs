---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa688d49e95feda8f424d7b72b911df4f4a5fe7fdac7fc91960aaebc0b4579b7
title: Account Contact DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountcontactdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 167d33d10c83466bb982a9eb1cbe2614898cb9618231d179dca611def849de75
products:
  - Data 360
---
# Account Contact DMO

An individual who has a role specific to an Account.

## Object Properties

**Object API Name:** `ssot__AccountContact__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **BusinessPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **FaxPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactEmailId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **HomePhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **OtherContactAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **MobilePhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **MailingAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ReportsToAccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **IndirectRelationAccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AccountContactRoles](#accountcontactroles)
- [AccountId](#accountid)
- [AssistantName](#assistantname)
- [AssistantPhone](#assistantphone)
- [BusinessPhoneId](#businessphoneid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactEmailId](#contactemailid)
- [ContactNote](#contactnote)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeceasedDateTime](#deceaseddatetime)
- [DepartmentName](#departmentname)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FaxPhoneId](#faxphoneid)
- [FirstName](#firstname)
- [Gender](#gender)
- [HomePhoneId](#homephoneid)
- [Id](#id)
- [IndirectRelationAccountContactId](#indirectrelationaccountcontactid)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsDirect](#isdirect)
- [IsIncludedInGroup](#isincludedingroup)
- [IsPrimaryGroup](#isprimarygroup)
- [IsPrimaryMember](#isprimarymember)
- [KQ_AccountId](#kq_accountid)
- [KQ_BusinessPhoneId](#kq_businessphoneid)
- [KQ_ContactEmailId](#kq_contactemailid)
- [KQ_FaxPhoneId](#kq_faxphoneid)
- [KQ_HomePhoneId](#kq_homephoneid)
- [KQ_Id](#kq_id)
- [KQ_IndirectRelationAccountContactId](#kq_indirectrelationaccountcontactid)
- [KQ_IndividualId](#kq_individualid)
- [KQ_MailingAddressId](#kq_mailingaddressid)
- [KQ_MobilePhoneId](#kq_mobilephoneid)
- [KQ_OtherContactAddressId](#kq_othercontactaddressid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ReportsToAccountContactId](#kq_reportstoaccountcontactid)
- [LastActivityDate](#lastactivitydate)
- [LastModifiedDate](#lastmodifieddate)
- [LastName](#lastname)
- [MailingAddressId](#mailingaddressid)
- [MaritalStatus](#maritalstatus)
- [MiddleName](#middlename)
- [MobilePhoneId](#mobilephoneid)
- [OtherContactAddressId](#othercontactaddressid)
- [OwnerId](#ownerid)
- [PersonName](#personname)
- [ReportsToAccountContactId](#reportstoaccountcontactid)
- [SequenceInMultipleBirthNumber](#sequenceinmultiplebirthnumber)
- [Title](#title)

### AccountContactRoles

- **Field API Name:** `ssot__AccountContactRoles__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the account contact roles.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the account that’s the parent of this contact. We recommend that you update up to 50 contacts simultaneously when changing the accounts on contacts enabled for a Customer Portal or partner portal. We also recommend that you make this update after business hours. This is a relationship field. Maximum size is 36 characters.

### AssistantName

- **Field API Name:** `ssot__AssistantName__c`
- **Data Type:** TEXT
- **Description:** The name of the assistant for the account contact. Maximum size is 255 characters.

### AssistantPhone

- **Field API Name:** `ssot__AssistantPhone__c`
- **Data Type:** TEXT
- **Description:** The assistant’s phone number. Label is Asst. Phone. Maximum size is 255 characters.

### BusinessPhoneId

- **Field API Name:** `ssot__BusinessPhoneId__c`
- **Data Type:** TEXT
- **Description:** The telephone number for the contact.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactEmailId

- **Field API Name:** `ssot__ContactEmailId__c`
- **Data Type:** TEXT
- **Description:** The email address for the contact.

### ContactNote

- **Field API Name:** `ssot__ContactNote__c`
- **Data Type:** TEXT
- **Description:** A description of the contact.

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

### DeceasedDateTime

- **Field API Name:** `ssot__DeceasedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the deceased date time.

### DepartmentName

- **Field API Name:** `ssot__DepartmentName__c`
- **Data Type:** TEXT
- **Description:** The name of the department for the account contact. Maximum size is 255 characters.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the Account Contact relation.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the Account Contact relation.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FaxPhoneId

- **Field API Name:** `ssot__FaxPhoneId__c`
- **Data Type:** TEXT
- **Description:** The fax number for the contact.

### FirstName

- **Field API Name:** `ssot__FirstName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the first name.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the gender.

### HomePhoneId

- **Field API Name:** `ssot__HomePhoneId__c`
- **Data Type:** TEXT
- **Description:** The contact’s home phone number. Label is Home Phone. This is a One to One (1:1) relationship field. AccountContacts is the relationship name and Contact Point Phone is the referenced object. Maximum size is 36 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AccountContact record. Maximum size is 36 characters.

### IndirectRelationAccountContactId

- **Field API Name:** `ssot__IndirectRelationAccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person that's the contact for the account.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the relation is active.

### IsDirect

- **Field API Name:** `ssot__IsDirect__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the individual is directly related to the account.

### IsIncludedInGroup

- **Field API Name:** `ssot__IsIncludedInGroup__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the member is included in the group (true) or not (false).

### IsPrimaryGroup

- **Field API Name:** `ssot__IsPrimaryGroup__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the group is a primary group for the member (yes) or not (no).

### IsPrimaryMember

- **Field API Name:** `ssot__IsPrimaryMember__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the member is a primary contact of a group (true) or not (false).

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_BusinessPhoneId

- **Field API Name:** `KQ_BusinessPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessPhoneId

### KQ_ContactEmailId

- **Field API Name:** `KQ_ContactEmailId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactEmailId

### KQ_FaxPhoneId

- **Field API Name:** `KQ_FaxPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FaxPhoneId

### KQ_HomePhoneId

- **Field API Name:** `KQ_HomePhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HomePhoneId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndirectRelationAccountContactId

- **Field API Name:** `KQ_IndirectRelationAccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndirectRelationAccountContactId

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_MailingAddressId

- **Field API Name:** `KQ_MailingAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MailingAddressId

### KQ_MobilePhoneId

- **Field API Name:** `KQ_MobilePhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MobilePhoneId

### KQ_OtherContactAddressId

- **Field API Name:** `KQ_OtherContactAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OtherContactAddressId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ReportsToAccountContactId

- **Field API Name:** `KQ_ReportsToAccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReportsToAccountContactId

### LastActivityDate

- **Field API Name:** `ssot__LastActivityDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last activity date.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LastName

- **Field API Name:** `ssot__LastName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the last name.

### MailingAddressId

- **Field API Name:** `ssot__MailingAddressId__c`
- **Data Type:** TEXT
- **Description:** The mailing address for the member.

### MaritalStatus

- **Field API Name:** `ssot__MaritalStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the marital status.

### MiddleName

- **Field API Name:** `ssot__MiddleName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the middle name.

### MobilePhoneId

- **Field API Name:** `ssot__MobilePhoneId__c`
- **Data Type:** TEXT
- **Description:** Contact’s mobile phone number. Label is Mobile Phone. This is a One to One (1:1) relationship field. AccountContacts is the relationship name and Contact Point Phone is the referenced object. Maximum size is 36 characters.

### OtherContactAddressId

- **Field API Name:** `ssot__OtherContactAddressId__c`
- **Data Type:** TEXT
- **Description:** Reference to Other address.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the owner of the account associated with this contact. This is a person internal to the company who has an interest in or responsibility for the AccountContact; usually the person who created it. This is a relationship field. Maximum size is 15 characters.

### PersonName

- **Field API Name:** `ssot__PersonName__c`
- **Data Type:** TEXT
- **Description:** Full name of the person associated with the lead.

### ReportsToAccountContactId

- **Field API Name:** `ssot__ReportsToAccountContactId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the contact that this contact reports to. This is a One to One (1:1) relationship field. AccountContacts is the relationship name and Account Contact is the referenced object. Maximum size is 36 characters.

### SequenceInMultipleBirthNumber

- **Field API Name:** `ssot__SequenceInMultipleBirthNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the sequence in multiple birth number. Do not include currency symbols or commas.

### Title

- **Field API Name:** `ssot__Title__c`
- **Data Type:** TEXT
- **Description:** Title of the account contact, such as CEO or Vice President. Maximum size is 255 characters.
