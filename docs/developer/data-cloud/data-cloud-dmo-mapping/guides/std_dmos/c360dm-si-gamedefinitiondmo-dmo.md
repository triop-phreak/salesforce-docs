---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b90781b2de29a03b1adfbd917116f58adbed883d634d8d3afcdcefb80fa10350
title: Game Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-gamedefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gamedefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15fc18608808c265fd82f0e249e9deaf471a448990ac03393b142cfdefa0fe6f
products:
  - Data 360
---
# Game Definition DMO

## Object Properties

**Object API Name:** `ssot__GameDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ExpirationPeriodUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [ExpirationPeriod](#expirationperiod)
- [ExpirationPeriodUOMId](#expirationperioduomid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsGameAssignmentRequired](#isgameassignmentrequired)
- [KQ_ExpirationPeriodUOMId](#kq_expirationperioduomid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [TimeoutDurationNumber](#timeoutdurationnumber)
- [Type](#type)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the game.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the game availability ends for participants.

### ExpirationPeriod

- **Field API Name:** `ssot__ExpirationPeriod__c`
- **Data Type:** DOUBLE
- **Description:** The number of days or months after which the participant is no longer eigible to play the game.

### ExpirationPeriodUOMId

- **Field API Name:** `ssot__ExpirationPeriodUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit for the expiration period.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GameDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGameAssignmentRequired

- **Field API Name:** `ssot__IsGameAssignmentRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the game has to be assigned to the participant (true) or not (false) before they play it.

### KQ_ExpirationPeriodUOMId

- **Field API Name:** `KQ_ExpirationPeriodUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExpirationPeriodUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the game.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date from which the game is available to participants.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the game definition. For example, Draft, Active, Inactive.

### TimeoutDurationNumber

- **Field API Name:** `ssot__TimeoutDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The duration a game is valid for after a participant starts to play it. The value is specified in seconds.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of game. For example, Scratchcard or Spin the Wheel.
