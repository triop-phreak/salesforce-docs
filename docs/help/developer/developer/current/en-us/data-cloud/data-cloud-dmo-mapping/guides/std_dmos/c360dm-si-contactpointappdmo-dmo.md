---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4c4940a57608f3047c353eb68eae8992b6feaec40b7f566eb7d2811e6cf2089
title: Contact Point App DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactpointappdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26ac4ebb28dfe1070ec75e5a025c3d5dc2c5f6981c1e2cce95c72c0b73849c13
products:
  - Data 360
---
# Contact Point App DMO

Software Application for a party and optionally on a specific device e.g. John Doe have Strava App on device iPhone123

## Object Properties

**Object API Name:** `ssot__ContactPointApp__dlm`  
**Category:** Related  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DeviceId** has a FOREIGNKEY relationship with the [Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-devicedmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **SoftwareApplicationId** has a FOREIGNKEY relationship with the [Software Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwareapplicationdmo-dmo.md) `Id` field.


## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [ApplicationLoginId](#applicationloginid)
- [BestTimeToContactEndTime](#besttimetocontactendtime)
- [BestTimeToContactStartTime](#besttimetocontactstarttime)
- [BestTimeToContactTimezoneId](#besttimetocontacttimezoneid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointTypeId](#contactpointtypeid)
- [CookieIdText](#cookieidtext)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceEndPointId](#deviceendpointid)
- [DeviceId](#deviceid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [ForBusinessUse](#forbusinessuse)
- [ForPersonalUse](#forpersonaluse)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsDaylightSavingsTimeEnabled](#isdaylightsavingstimeenabled)
- [IsLocationEnabled](#islocationenabled)
- [IsPushEnabled](#ispushenabled)
- [IsQuietPushEnabled](#isquietpushenabled)
- [IsUndeliverable](#isundeliverable)
- [KQ_DeviceId](#kq_deviceid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [KQ_SoftwareApplicationId](#kq_softwareapplicationid)
- [LastModifiedDate](#lastmodifieddate)
- [OffsetTimezoneHours](#offsettimezonehours)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)
- [PrimaryFlag](#primaryflag)
- [ProfileFirstCreatedDate](#profilefirstcreateddate)
- [ProfileLastUpdatedDate](#profilelastupdateddate)
- [ProfileOccurrenceCount](#profileoccurrencecount)
- [SDKVerName](#sdkvername)
- [SoftwareApplicationId](#softwareapplicationid)
- [TimezoneCode](#timezonecode)

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active from date.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active to date.

### ApplicationLoginId

- **Field API Name:** `ssot__ApplicationLoginId__c`
- **Data Type:** TEXT
- **Description:** The unique id to login to the application.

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

### CookieIdText

- **Field API Name:** `ssot__CookieIdText__c`
- **Data Type:** TEXT
- **Description:** An identifier that's  specific to a cookie generated in a web browser for a particular application, for example the cookie for Facebook on the Chrome browser on one specific computer.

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

### DeviceEndPointId

- **Field API Name:** `ssot__DeviceEndPointId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceId

- **Field API Name:** `ssot__DeviceId__c`
- **Data Type:** TEXT
- **Description:** An electronic unit we want to track signals from For example, fridge, watch, car.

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
- **Description:** Required. A unique, system-generated identifier for this ContactPointApp record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is active.

### IsDaylightSavingsTimeEnabled

- **Field API Name:** `ssot__IsDaylightSavingsTimeEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** True if the device has its setting to allow automatically updating the clock for DST set.

### IsLocationEnabled

- **Field API Name:** `ssot__IsLocationEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** True if the device's setting to enable sharing of its real-time location is set.

### IsPushEnabled

- **Field API Name:** `ssot__IsPushEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** True if the device's setting to allow display of notifications is set.

### IsQuietPushEnabled

- **Field API Name:** `IsQuietPushEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** True if the device's setting to deliver notifications quietly, without sounds or banners, is set.

### IsUndeliverable

- **Field API Name:** `ssot__IsUndeliverable__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is undeliverable.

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

### KQ_SoftwareApplicationId

- **Field API Name:** `KQ_SoftwareApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SoftwareApplicationId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### OffsetTimezoneHours

- **Field API Name:** `ssot__OffsetTimezoneHours__c`
- **Data Type:** DOUBLE
- **Description:** The number of hours the device's timezone is, as an offset from UTC.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### SDKVerName

- **Field API Name:** `ssot__SDKVerName__c`
- **Data Type:** TEXT
- **Description:** The version of the software development kit that's  currently installed on the user's device.

### SoftwareApplicationId

- **Field API Name:** `ssot__SoftwareApplicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TimezoneCode

- **Field API Name:** `ssot__TimezoneCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the timezone code.
