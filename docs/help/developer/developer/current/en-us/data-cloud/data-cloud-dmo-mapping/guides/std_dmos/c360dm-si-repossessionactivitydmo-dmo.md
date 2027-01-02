---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17fd00bf78f0dacd1776cfcd03ad93ae7a906037c7c08a6acd567a7430ef6990
title: Repossession Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c05219b81c089b5b7c7faafa4794501f6887a3924305bd7e1b49dd955b66fe2
products:
  - Data 360
---
# Repossession Activity DMO

The activity or event log for a repossession or a specific item, attributed to a user.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionActivity_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RepossessionItemId** has a FOREIGNKEY relationship with the [Repossession Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemdmo-dmo.md) `Id` field.
- **RepossessionId** has a FOREIGNKEY relationship with the [Repossession DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessiondmo-dmo.md) `Id` field.
- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ActivityDateTime](#activitydatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [GeolocationLatitude](#geolocationlatitude)
- [GeolocationLongitude](#geolocationlongitude)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [RepossessionActivityName](#repossessionactivityname)
- [RepossessionId](#repossessionid)
- [RepossessionItemId](#repossessionitemid)
- [Type](#type)
- [UserId](#userid)
- [UserRoleType](#userroletype)

### ActivityDateTime

- **Field API Name:** `ActivityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The precise timestamp when the repossession activity occurred, essential for time-sensitive legal tracking.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `CommentsText__c`
- **Data Type:** TEXT
- **Description:** The additional details regarding the repossession activity.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the repossession activity.

### GeolocationLatitude

- **Field API Name:** `GeolocationLatitude__c`
- **Data Type:** DOUBLE
- **Description:** The latitude coordinate of the location where the repossession activity was logged.

### GeolocationLongitude

- **Field API Name:** `GeolocationLongitude__c`
- **Data Type:** DOUBLE
- **Description:** The longitude coordinate of the location where the repossession activity was logged.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### RepossessionActivityName

- **Field API Name:** `RepossessionActivityName__c`
- **Data Type:** TEXT
- **Description:** The record name for the repossession activity.

### RepossessionId

- **Field API Name:** `RepossessionId__c`
- **Data Type:** TEXT
- **Description:** The repossession record associated with the repossession activity record.

### RepossessionItemId

- **Field API Name:** `RepossessionItemId__c`
- **Data Type:** TEXT
- **Description:** The repossession item record associated with the repossession activity record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The nature of the repossession activity being logged, such as site visit, phone call, or tow initiation.

### UserId

- **Field API Name:** `UserId__c`
- **Data Type:** TEXT
- **Description:** The user record associated with the repossession activity record, who performed or recorded the activity.

### UserRoleType

- **Field API Name:** `UserRoleType__c`
- **Data Type:** TEXT
- **Description:** The functional role of the person performing the repossession activity at the time of entry.
