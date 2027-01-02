---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2048ef88e4b999bd4f2ebb6fde9acb0881d6f3b9220a67e920b05ff6c996a95
title: Person Life Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personlifeeventdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personlifeeventdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab4c3d731e66cc466213ca32374d56de36dc78f024444f3cd9c9dff50e031a6d
products:
  - Data 360
---
# Person Life Event DMO

## Object Properties

**Object API Name:** `ssot__PersonLifeEvent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.


## Fields

- [AddressId](#addressid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EventExpiryDate](#eventexpirydate)
- [ExpirationDescription](#expirationdescription)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsEventExpired](#iseventexpired)
- [isNextMajorLifeEvent](#isnextmajorlifeevent)
- [IsTentative](#istentative)
- [KQ_AddressId](#kq_addressid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [PersonLifeEventDateTime](#personlifeeventdatetime)
- [PersonLifeEventType](#personlifeeventtype)

### AddressId

- **Field API Name:** `ssot__AddressId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the related Address record. Maximum size is 15 characters.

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
- **Description:** Description of the event.

### EventExpiryDate

- **Field API Name:** `ssot__EventExpiryDate__c`
- **Data Type:** DATETIME
- **Description:** The date when event expired.

### ExpirationDescription

- **Field API Name:** `ssot__ExpirationDescription__c`
- **Data Type:** TEXT
- **Description:** Desribes the reason why the event has expired.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonLifeEvent record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to party that have a life event happened.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsEventExpired

- **Field API Name:** `ssot__IsEventExpired__c`
- **Data Type:** TEXT
- **Description:** Indicator to check if the event is expired.

### isNextMajorLifeEvent

- **Field API Name:** `ssot__isNextMajorLifeEvent__c`
- **Data Type:** TEXT
- **Description:** Indicator if the it is the next major life event.

### IsTentative

- **Field API Name:** `ssot__IsTentative__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates the tentativeness of the event date.

### KQ_AddressId

- **Field API Name:** `KQ_AddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AddressId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### PersonLifeEventDateTime

- **Field API Name:** `ssot__PersonLifeEventDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the life event is know to have happened.

### PersonLifeEventType

- **Field API Name:** `ssot__PersonLifeEventType__c`
- **Data Type:** TEXT
- **Description:** Reference to the life event taking place. For example, got married, new car.
