---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d66640146370708e01cc1208c85abe7e3f666900278ef527487d796a28e84c21
title: Event Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-eventplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cb959530187a6e7c1b2e3f040727861a4b3c1f4a615c0d3ab479e24d9faf647
products:
  - Data 360
---
# Event Plan DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EventPlan_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CountryId** has a FOREIGNKEY relationship with the [Country DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-countrydmo-dmo.md) `Id` field.
- **PrimaryOwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryId](#countryid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CountryId](#kq_countryid)
- [KQ_Id](#kq_id)
- [KQ_PrimaryOwnerId](#kq_primaryownerid)
- [PrimaryOwnerId](#primaryownerid)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [UsageType](#usagetype)
- [VersionNumber](#versionnumber)

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** Specifies the category of event plan.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountryId

- **Field API Name:** `CountryId__c`
- **Data Type:** TEXT
- **Description:** The country that the event plan is for.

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
- **Description:** The description of the event plan, including the objectives for the plan.

### EndDateTime

- **Field API Name:** `EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of the event plan.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the event plan.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CountryId

- **Field API Name:** `KQ_CountryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CountryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PrimaryOwnerId

- **Field API Name:** `KQ_PrimaryOwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryOwnerId

### PrimaryOwnerId

- **Field API Name:** `PrimaryOwnerId__c`
- **Data Type:** TEXT
- **Description:** The user who is the primary owner of the event plan.

### StartDateTime

- **Field API Name:** `StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the event plan.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the event plan.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Defines how the Event Plan is intended to be used.

### VersionNumber

- **Field API Name:** `VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The version number of the event plan.
