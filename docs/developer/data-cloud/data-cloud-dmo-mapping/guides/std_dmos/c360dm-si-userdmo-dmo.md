---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 408b0d4b4c3bac0b6d41811dbe18039678203e211fdd5893bdfb040374d100b3
title: User DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-userdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dbb85a478954bb7f9437f5958983d8d09dfd68720c633e2a86a7ebe00f71faa
products:
  - Data 360
---
# User DMO

## Object Properties

**Object API Name:** `ssot__User__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **UserGroupId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **ManagerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **DelegatedApproverId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **RoleId** has a FOREIGNKEY relationship with the [Role DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userroledmo-dmo.md) `Id` field.


## Fields

- [AboutMe](#aboutme)
- [AccountId](#accountid)
- [AddressId](#addressid)
- [Alias](#alias)
- [BadgeText](#badgetext)
- [CallCenterId](#callcenterid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommunityNickname](#communitynickname)
- [CompanyName](#companyname)
- [ContactId](#contactid)
- [CountryCode](#countrycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DelegatedApproverId](#delegatedapproverid)
- [Department](#department)
- [Email](#email)
- [EmailEncodingKey](#emailencodingkey)
- [EmailSignature](#emailsignature)
- [Extension](#extension)
- [FaxPhoneId](#faxphoneid)
- [FirstName](#firstname)
- [ForecastEnabled](#forecastenabled)
- [FullName](#fullname)
- [FullPhotoUrl](#fullphotourl)
- [Id](#id)
- [InternalBusinessUnitId](#internalbusinessunitid)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountId](#kq_accountid)
- [KQ_ContactId](#kq_contactid)
- [KQ_DelegatedApproverId](#kq_delegatedapproverid)
- [KQ_Id](#kq_id)
- [KQ_ManagerId](#kq_managerid)
- [KQ_PhoneId](#kq_phoneid)
- [KQ_RoleId](#kq_roleid)
- [KQ_UserGroupId](#kq_usergroupid)
- [Language](#language)
- [LastLoginDate](#lastlogindate)
- [LastName](#lastname)
- [LastPasswordChangeDate](#lastpasswordchangedate)
- [LocaleId](#localeid)
- [ManagerId](#managerid)
- [MobilePhoneId](#mobilephoneid)
- [OfflinePdaTrialExpirationDate](#offlinepdatrialexpirationdate)
- [OfflineTrialExpirationDate](#offlinetrialexpirationdate)
- [PhoneId](#phoneid)
- [ReceivesAdminInfoEmails](#receivesadmininfoemails)
- [ReceivesInfoEmails](#receivesinfoemails)
- [RoleId](#roleid)
- [SenderEmailId](#senderemailid)
- [SenderName](#sendername)
- [SmallPhotoUrl](#smallphotourl)
- [StayInTouchNote](#stayintouchnote)
- [StayInTouchSignature](#stayintouchsignature)
- [StayInTouchSubject](#stayintouchsubject)
- [TimeZone](#timezone)
- [Title](#title)
- [UserGroupId](#usergroupid)
- [Username](#username)
- [UserType](#usertype)

### AboutMe

- **Field API Name:** `ssot__AboutMe__c`
- **Data Type:** TEXT
- **Description:** Information about the user, such as areas of interest or skills.This field is            available even if Chatter is disabled.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** ID of the Account associated with a Customer Portal user.

### AddressId

- **Field API Name:** `ssot__AddressId__c`
- **Data Type:** TEXT
- **Description:** Reference to the postal address for the user.

### Alias

- **Field API Name:** `ssot__Alias__c`
- **Data Type:** TEXT
- **Description:** Required. The user’s alias. For example, jsmith.

### BadgeText

- **Field API Name:** `ssot__BadgeText__c`
- **Data Type:** TEXT
- **Description:** The Experience Cloud site role, displayed on the user profile page just below the user name.

### CallCenterId

- **Field API Name:** `ssot__CallCenterId__c`
- **Data Type:** TEXT
- **Description:** If Salesforce CRM Call Center is enabled, represents the call center that this user is assigned to.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommunityNickname

- **Field API Name:** `ssot__CommunityNickname__c`
- **Data Type:** TEXT
- **Description:** Unique name used to identify this user in the Experience Cloud site.

### CompanyName

- **Field API Name:** `ssot__CompanyName__c`
- **Data Type:** TEXT
- **Description:** The name of the user’s company.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** ID of the Contact associated with this account. The contact must have a value in the AccountIdfield or an error occurs.

### CountryCode

- **Field API Name:** `ssot__CountryCode__c`
- **Data Type:** TEXT
- **Description:** The ISO country code associated with the user.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DelegatedApproverId

- **Field API Name:** `ssot__DelegatedApproverId__c`
- **Data Type:** TEXT
- **Description:** Id of the user who is a delegated approver for this user.

### Department

- **Field API Name:** `ssot__Department__c`
- **Data Type:** TEXT
- **Description:** The company department associated with the user.

### Email

- **Field API Name:** `ssot__Email__c`
- **Data Type:** TEXT
- **Description:** Required. The user’s email address.

### EmailEncodingKey

- **Field API Name:** `ssot__EmailEncodingKey__c`
- **Data Type:** TEXT
- **Description:** Required. The email encoding for the user, such as ISO-8859-1 or UTF-8.

### EmailSignature

- **Field API Name:** `ssot__EmailSignature__c`
- **Data Type:** TEXT
- **Description:** The signature text added to emails. This is the same value shown in Setup on the My Email Settings page.

### Extension

- **Field API Name:** `ssot__Extension__c`
- **Data Type:** TEXT
- **Description:** The user’s phone extension number.

### FaxPhoneId

- **Field API Name:** `ssot__FaxPhoneId__c`
- **Data Type:** TEXT
- **Description:** The user's fax number.

### FirstName

- **Field API Name:** `ssot__FirstName__c`
- **Data Type:** TEXT
- **Description:** The user’s first name.

### ForecastEnabled

- **Field API Name:** `ssot__ForecastEnabled__c`
- **Data Type:** TEXT
- **Description:** Whether the user is enabled for forecasts (true) or not (false). Forecast user has access to the forecasts page.

### FullName

- **Field API Name:** `ssot__FullName__c`
- **Data Type:** TEXT
- **Description:** Concatenation of FirstName and LastName. Maximum size is 255 characters, including whitespaces.

### FullPhotoUrl

- **Field API Name:** `ssot__FullPhotoUrl__c`
- **Data Type:** TEXT
- **Description:** The URL for the user's profile photo. This field is available even if Chatter is disabled.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary key for the system user.

### InternalBusinessUnitId

- **Field API Name:** `ssot__InternalBusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The division associated with this user, similar to Department and unrelated to DefaultDivision.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the user has access to log in (true) or not (false). You can modify a User's active status from the user interface or via the API.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_DelegatedApproverId

- **Field API Name:** `KQ_DelegatedApproverId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DelegatedApproverId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManagerId

- **Field API Name:** `KQ_ManagerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagerId

### KQ_PhoneId

- **Field API Name:** `KQ_PhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PhoneId

### KQ_RoleId

- **Field API Name:** `KQ_RoleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RoleId

### KQ_UserGroupId

- **Field API Name:** `KQ_UserGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserGroupId

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** Required. The users language, such as French or Chinese (Traditional). Label is Language.

### LastLoginDate

- **Field API Name:** `ssot__LastLoginDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the user last successfully logged in. This value is updated if 60 seconds elapses since the user’s last login.

### LastName

- **Field API Name:** `ssot__LastName__c`
- **Data Type:** TEXT
- **Description:** Required. The user’s last name.

### LastPasswordChangeDate

- **Field API Name:** `ssot__LastPasswordChangeDate__c`
- **Data Type:** DATETIME
- **Description:** Last date password was changed.

### LocaleId

- **Field API Name:** `ssot__LocaleId__c`
- **Data Type:** TEXT
- **Description:** The field values are named according to the language, and country if necessary, using two-letter ISO codes. The set of names is based on the ISO standard.

### ManagerId

- **Field API Name:** `ssot__ManagerId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MobilePhoneId

- **Field API Name:** `ssot__MobilePhoneId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OfflinePdaTrialExpirationDate

- **Field API Name:** `ssot__OfflinePdaTrialExpirationDate__c`
- **Data Type:** DATETIME
- **Description:** When PDA trial expired.

### OfflineTrialExpirationDate

- **Field API Name:** `ssot__OfflineTrialExpirationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the user’s Connect Offline trial expires.

### PhoneId

- **Field API Name:** `ssot__PhoneId__c`
- **Data Type:** TEXT
- **Description:** The user?s phone number.

### ReceivesAdminInfoEmails

- **Field API Name:** `ssot__ReceivesAdminInfoEmails__c`
- **Data Type:** TEXT
- **Description:** Whether the user receives email for administrators from Salesforce (true) or not (false).

### ReceivesInfoEmails

- **Field API Name:** `ssot__ReceivesInfoEmails__c`
- **Data Type:** TEXT
- **Description:** Whether the user receives informational email from Salesforce (true) or not (false).

### RoleId

- **Field API Name:** `ssot__RoleId__c`
- **Data Type:** TEXT
- **Description:** ID of the user’s role. Label is Role ID. This is a One to One (1:1) relationship field. Users is the relationship name and Role is the referenced object. Maximum size is 15 characters.

### SenderEmailId

- **Field API Name:** `ssot__SenderEmailId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SenderName

- **Field API Name:** `ssot__SenderName__c`
- **Data Type:** TEXT
- **Description:** The name used as the email sender when the user sends emails. This name is the same value shown in Setup on the My Email Settings page.

### SmallPhotoUrl

- **Field API Name:** `ssot__SmallPhotoUrl__c`
- **Data Type:** TEXT
- **Description:** The URL for a thumbnail of the user's profile photo. This field is available even if Chatter is disabled.

### StayInTouchNote

- **Field API Name:** `ssot__StayInTouchNote__c`
- **Data Type:** TEXT
- **Description:** The body specified for the Stay-in-Touch email.

### StayInTouchSignature

- **Field API Name:** `ssot__StayInTouchSignature__c`
- **Data Type:** TEXT
- **Description:** The signature specified for the Stay-in-Touch email.

### StayInTouchSubject

- **Field API Name:** `ssot__StayInTouchSubject__c`
- **Data Type:** TEXT
- **Description:** The subject specified for the Stay-in-Touch email.

### TimeZone

- **Field API Name:** `ssot__TimeZone__c`
- **Data Type:** TEXT
- **Description:** Values for this field are named using region and key city, according to ISO standards.

### Title

- **Field API Name:** `ssot__Title__c`
- **Data Type:** TEXT
- **Description:** The user’s business title, such as Vice President.

### UserGroupId

- **Field API Name:** `ssot__UserGroupId__c`
- **Data Type:** TEXT
- **Description:** ID of the user’s user group. This is a One to One (1:1) relationship field. Users is the relationship name and User Group is the referenced object. Maximum size is 15 characters.

### Username

- **Field API Name:** `ssot__Username__c`
- **Data Type:** TEXT
- **Description:** Required. Contains the name that a user enters to log in to the API or the user interface. The value for this field must be in the form of an email address, using all lowercase characters. It must also be unique across all organizations. If you try to create or update a User with a duplicate value for this field, the operation is rejected.

### UserType

- **Field API Name:** `ssot__UserType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the user type.
