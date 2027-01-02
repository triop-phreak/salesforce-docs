---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01a2d0eb5c5b3b0d2fd29f4b3759fbf02e61b427a2d73a5d2e00b10f7ea2137c
title: Contact Point Phone DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactpointphonedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e980f367ee93250c9d8d8df100de625ef26f7d7f1402ab019b643f3a93a18ec
products:
  - Data 360
---
# Contact Point Phone DMO

Phone number for a party e.g. phone 123-4567

## Object Properties

**Object API Name:** `ssot__ContactPointPhone__dlm`  
**Category:** Related  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **DeviceId** has a FOREIGNKEY relationship with the [Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-devicedmo-dmo.md) `Id` field.


## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [AreaCode](#areacode)
- [BestTimeToContactEndTime](#besttimetocontactendtime)
- [BestTimeToContactStartTime](#besttimetocontactstarttime)
- [BestTimeToContactTimezoneId](#besttimetocontacttimezoneid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointTypeId](#contactpointtypeid)
- [CountryId](#countryid)
- [CountryName](#countryname)
- [CreatedDate](#createddate)
- [CreationEventId](#creationeventid)
- [CreationEventObject](#creationeventobject)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceId](#deviceid)
- [ExtensionNumber](#extensionnumber)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [ForBusinessUse](#forbusinessuse)
- [FormattedE164PhoneNumber](#formattede164phonenumber)
- [FormattedInternationalPhoneNumber](#formattedinternationalphonenumber)
- [FormattedNationalPhoneNumber](#formattednationalphonenumber)
- [ForPersonalUse](#forpersonaluse)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsFaxCapable](#isfaxcapable)
- [IsSMSCapable](#issmscapable)
- [IsUndeliverable](#isundeliverable)
- [IsVerified](#isverified)
- [IsVoiceCapable](#isvoicecapable)
- [KQ_DeviceId](#kq_deviceid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [LastModifiedDate](#lastmodifieddate)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)
- [PhoneCountryCode](#phonecountrycode)
- [PreferenceRankNumber](#preferenceranknumber)
- [PrimaryFlag](#primaryflag)
- [PrimaryPhoneTypeId](#primaryphonetypeid)
- [ProfileFirstCreatedDate](#profilefirstcreateddate)
- [ProfileLastUpdatedDate](#profilelastupdateddate)
- [ProfileOccurrenceCount](#profileoccurrencecount)
- [ShortCode](#shortcode)
- [TelephoneNumber](#telephonenumber)
- [TimezoneCode](#timezonecode)
- [UsageType](#usagetype)

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active from date.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active to date.

### AreaCode

- **Field API Name:** `ssot__AreaCode__c`
- **Data Type:** TEXT
- **Description:** The area code of the phone number’s location for the contact.

### BestTimeToContactEndTime

- **Field API Name:** `ssot__BestTimeToContactEndTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the best time to contact end time.

### BestTimeToContactStartTime

- **Field API Name:** `ssot__BestTimeToContactStartTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the best time to contact start time.

### BestTimeToContactTimezoneId

- **Field API Name:** `ssot__BestTimeToContactTimezoneId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactPointTypeId

- **Field API Name:** `ssot__ContactPointTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CountryId

- **Field API Name:** `ssot__CountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CountryName

- **Field API Name:** `ssot__CountryName__c`
- **Data Type:** TEXT
- **Description:** Country where phone number logically stated to belong.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CreationEventId

- **Field API Name:** `ssot__CreationEventId__c`
- **Data Type:** TEXT
- **Description:** An engagement or other event where a user chose to add a new address to their profile.

### CreationEventObject

- **Field API Name:** `ssot__CreationEventObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object for which the CreationEventObjectId identifies one instance.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceId

- **Field API Name:** `ssot__DeviceId__c`
- **Data Type:** TEXT
- **Description:** Reference to what device this phone number optionally belongs to.

### ExtensionNumber

- **Field API Name:** `ssot__ExtensionNumber__c`
- **Data Type:** TEXT
- **Description:** The phone number extension for the contact.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForBusinessUse

- **Field API Name:** `ssot__ForBusinessUse__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the for business use.

### FormattedE164PhoneNumber

- **Field API Name:** `ssot__FormattedE164PhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The contact’s home phone number. Label is Home Phone. Maximum size is 255 characters.

### FormattedInternationalPhoneNumber

- **Field API Name:** `ssot__FormattedInternationalPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The internationally recognized format for the contact’s phone number.

### FormattedNationalPhoneNumber

- **Field API Name:** `ssot__FormattedNationalPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The nationally recognized format for the contact’s phone number.

### ForPersonalUse

- **Field API Name:** `ssot__ForPersonalUse__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the for personal use.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactPointPhone record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is active.

### IsFaxCapable

- **Field API Name:** `ssot__IsFaxCapable__c`
- **Data Type:** TEXT
- **Description:** Whether a contact’s phone number is a fax number (true) or not (false).

### IsSMSCapable

- **Field API Name:** `ssot__IsSMSCapable__c`
- **Data Type:** TEXT
- **Description:** Is the phone capable to send and receive SMS.

### IsUndeliverable

- **Field API Name:** `ssot__IsUndeliverable__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is undeliverable.

### IsVerified

- **Field API Name:** `ssot__IsVerified__c`
- **Data Type:** TEXT
- **Description:** Is the phone number verified or not.

### IsVoiceCapable

- **Field API Name:** `ssot__IsVoiceCapable__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is voice capable.

### KQ_DeviceId

- **Field API Name:** `KQ_DeviceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DeviceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactPointPhone record. Maximum size is 36 characters.

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PhoneCountryCode

- **Field API Name:** `ssot__PhoneCountryCode__c`
- **Data Type:** TEXT
- **Description:** Entered Country code for the phone number. For example, +1, +91, +234.

### PreferenceRankNumber

- **Field API Name:** `ssot__PreferenceRankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the preference rank number. Do not include currency symbols or commas.

### PrimaryFlag

- **Field API Name:** `ssot__PrimaryFlag__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the primary flag.

### PrimaryPhoneTypeId

- **Field API Name:** `ssot__PrimaryPhoneTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProfileFirstCreatedDate

- **Field API Name:** `ssot__ProfileFirstCreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### ProfileLastUpdatedDate

- **Field API Name:** `ssot__ProfileLastUpdatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the profile last updated date.

### ProfileOccurrenceCount

- **Field API Name:** `ssot__ProfileOccurrenceCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of profile occurrences for this record.

### ShortCode

- **Field API Name:** `ssot__ShortCode__c`
- **Data Type:** DOUBLE
- **Description:** Short digit sequence used to address messages in the Multimedia Messaging System (MMS) and short message service (SMS) systems of mobile network operators.

### TelephoneNumber

- **Field API Name:** `ssot__TelephoneNumber__c`
- **Data Type:** TEXT
- **Description:** Required. The phone number for the contact.

### TimezoneCode

- **Field API Name:** `ssot__TimezoneCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the timezone code.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the usage type.
