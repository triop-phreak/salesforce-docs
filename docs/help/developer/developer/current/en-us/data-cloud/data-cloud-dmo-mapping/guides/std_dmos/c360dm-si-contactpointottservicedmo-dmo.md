---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a519ec3327af18c9622f39986013a7499938d706137552193094cc9d2f72a02a
title: Contact Point OTT Service DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactpointottservicedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointottservicedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3d2dc6b8988d4c8057074b5fa62d9325ea9d0bf3cab129fdcf05c7482d74960
products:
  - Data 360
---
# Contact Point OTT Service DMO

## Object Properties

**Object API Name:** `ssot__ContactPointOTTService__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [BestTimeToContactEndTime](#besttimetocontactendtime)
- [BestTimeToContactStartTime](#besttimetocontactstarttime)
- [BestTimeToContactTimezone](#besttimetocontacttimezone)
- [BusinessPortfolioIdentifier](#businessportfolioidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityName](#cityname)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementChannelType](#engagementchanneltype)
- [ForBusinessUse](#forbusinessuse)
- [ForPersonalUse](#forpersonaluse)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [isPrimary](#isprimary)
- [IsUndeliverable](#isundeliverable)
- [IsVerified](#isverified)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [PartyId](#partyid)
- [PhoneNumber](#phonenumber)
- [PostalCode](#postalcode)
- [PostalCodeId](#postalcodeid)
- [PreferredRankNumber](#preferredranknumber)
- [PrimaryFlag](#primaryflag)
- [ProfileFirstCreatedDate](#profilefirstcreateddate)
- [ProfileLastUpdatedDate](#profilelastupdateddate)
- [ProfileOccurrenceCount](#profileoccurrencecount)
- [StateProvinceId](#stateprovinceid)
- [TimezoneCode](#timezonecode)
- [UserIdentifier](#useridentifier)
- [Username](#username)

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the active from date in the YYYY-MM-DD format.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the active to date in the YYYY-MM-DD format.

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

### BusinessPortfolioIdentifier

- **Field API Name:** `BusinessPortfolioIdentifier__c`
- **Data Type:** TEXT
- **Description:** Meta's BMID (Business Manager ID) for WhatsApp. This is also referred to as Meta Business Portfolio.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** City where merchant is located.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** Country where merchant is located.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelType

- **Field API Name:** `ssot__EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** A means by which a message can be delivered, for example an email, telephone call, SMS message or TV advertisement.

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
- **Description:** Required. A unique, system-generated identifier for this ContactPointOTTService record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### isPrimary

- **Field API Name:** `ssot__isPrimary__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is primary.

### IsUndeliverable

- **Field API Name:** `ssot__IsUndeliverable__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is undeliverable.

### IsVerified

- **Field API Name:** `ssot__IsVerified__c`
- **Data Type:** TEXT
- **Description:** Whether the account is verified by service provider, which adds authenticity and trustworthiness.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** The organization or individual to which the contact point belongs.

### PhoneNumber

- **Field API Name:** `PhoneNumber__c`
- **Data Type:** TEXT
- **Description:** User phone number used for OTT messaging service such as WhatsApp.

### PostalCode

- **Field API Name:** `ssot__PostalCode__c`
- **Data Type:** TEXT
- **Description:** The postal code where the merchant is located.

### PostalCodeId

- **Field API Name:** `ssot__PostalCodeId__c`
- **Data Type:** TEXT
- **Description:** The postal code where the merchant is located.

### PreferredRankNumber

- **Field API Name:** `ssot__PreferredRankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the preferred rank number. Do not include currency symbols or commas.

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

### StateProvinceId

- **Field API Name:** `ssot__StateProvinceId__c`
- **Data Type:** TEXT
- **Description:** The state/province code of an address used for tax assessment.

### TimezoneCode

- **Field API Name:** `ssot__TimezoneCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the timezone code.

### UserIdentifier

- **Field API Name:** `UserIdentifier__c`
- **Data Type:** TEXT
- **Description:** Platform-provided identifier for this account, such as Meta's BSUID value.

### Username

- **Field API Name:** `ssot__Username__c`
- **Data Type:** TEXT
- **Description:** Unique idenfitier for the user's account. This may be in the format of a phone number, email address or other alphanumeric string.
