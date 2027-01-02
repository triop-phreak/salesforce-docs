---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79242f60f5d544279bc1ee4c0da59c43d55b93daef1c4d8f7e3306a746629ab9
title: Contact Point Email DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactpointemaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9b11397a2dbefb63929386916dfdf470fc906839e844ca9fd6fa9b98ec92df0
products:
  - Data 360
---
# Contact Point Email DMO

Email address for a party e.g. email info@northerntrailoutfitters.com

## Object Properties

**Object API Name:** `ssot__ContactPointEmail__dlm`  
**Category:** Related  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [BestTimeToContactEndTime](#besttimetocontactendtime)
- [BestTimeToContactStartTime](#besttimetocontactstarttime)
- [BestTimeToContactTimezone](#besttimetocontacttimezone)
- [BestTimeToContactTimezoneId](#besttimetocontacttimezoneid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointTypeId](#contactpointtypeid)
- [CreatedDate](#createddate)
- [CreationEventId](#creationeventid)
- [CreationEventObject](#creationeventobject)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmailAddress](#emailaddress)
- [EmailDomain](#emaildomain)
- [EmailLatestBounceDateTime](#emaillatestbouncedatetime)
- [EmailLatestBounceReasonText](#emaillatestbouncereasontext)
- [EmailMailBox](#emailmailbox)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [ForBusinessUse](#forbusinessuse)
- [ForPersonalUse](#forpersonaluse)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsUndeliverable](#isundeliverable)
- [IsVerified](#isverified)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [LastModifiedDate](#lastmodifieddate)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)
- [PreferenceRankNumber](#preferenceranknumber)
- [PrimaryFlag](#primaryflag)
- [ProfileFirstCreatedDate](#profilefirstcreateddate)
- [ProfileLastUpdatedDate](#profilelastupdateddate)
- [ProfileOccurrenceCount](#profileoccurrencecount)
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

### BestTimeToContactEndTime

- **Field API Name:** `ssot__BestTimeToContactEndTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the best time to contact end time.

### BestTimeToContactStartTime

- **Field API Name:** `ssot__BestTimeToContactStartTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the best time to contact start time.

### BestTimeToContactTimezone

- **Field API Name:** `ssot__BestTimeToContactTimezone__c`
- **Data Type:** TEXT
- **Description:** Timezone used to determine the best time to contact the individual associated with the contact point.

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

### EmailAddress

- **Field API Name:** `ssot__EmailAddress__c`
- **Data Type:** TEXT
- **Description:** Required. The email address of the contact.

### EmailDomain

- **Field API Name:** `ssot__EmailDomain__c`
- **Data Type:** TEXT
- **Description:** The domain of the contact’s email, which is everything after the @ sign.

### EmailLatestBounceDateTime

- **Field API Name:** `ssot__EmailLatestBounceDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when an email failed to reach its recipient.

### EmailLatestBounceReasonText

- **Field API Name:** `ssot__EmailLatestBounceReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason why the email didn’t reach its recipient.

### EmailMailBox

- **Field API Name:** `ssot__EmailMailBox__c`
- **Data Type:** TEXT
- **Description:** A subset of the contact’s email, which is everything before the @ sign.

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

### ForPersonalUse

- **Field API Name:** `ssot__ForPersonalUse__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the for personal use.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactPointEmail record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is active.

### IsUndeliverable

- **Field API Name:** `ssot__IsUndeliverable__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is undeliverable.

### IsVerified

- **Field API Name:** `ssot__IsVerified__c`
- **Data Type:** TEXT
- **Description:** Is the email address verified or not.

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
- **Description:** Required. A unique, system-generated identifier for this ContactPointEmail record. Maximum size is 36 characters.

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PreferenceRankNumber

- **Field API Name:** `ssot__PreferenceRankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Specify preferred order of use (1 = highest).

### PrimaryFlag

- **Field API Name:** `ssot__PrimaryFlag__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the primary flag.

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

### TimezoneCode

- **Field API Name:** `ssot__TimezoneCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the timezone code.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The usage type of this email. For instance, whether it’s a work email or a temporary email.
