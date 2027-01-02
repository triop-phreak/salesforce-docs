---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62b705e47512bf8b2f031570e6ca4385dfb6abbb3a0c5dc1a735cc311c4f91cc
title: Gift Stewardship Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftstewardshipactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftstewardshipactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f04e0b81538b4cd1f6c236d9ab9b74193f17cd6eed64aaa7426862586ec7aa6
products:
  - Data 360
---
# Gift Stewardship Activity DMO

Represents an activity carried out as part of gift stewardship.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GiftStewardshipActivity_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssignedToId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **GiftStewardshipId** has a FOREIGNKEY relationship with the [Gift Stewardship DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftstewardshipdmo-dmo.md) `Id` field.


## Fields

- [ActivityDate](#activitydate)
- [ActivityDescription](#activitydescription)
- [ActivityType](#activitytype)
- [AssignedToId](#assignedtoid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GiftStewardshipActivityName](#giftstewardshipactivityname)
- [GiftStewardshipId](#giftstewardshipid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssignedToId](#kq_assignedtoid)
- [KQ_GiftStewardshipId](#kq_giftstewardshipid)
- [KQ_Id](#kq_id)
- [Status](#status)

### ActivityDate

- **Field API Name:** `ActivityDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the stewardship activity.

### ActivityDescription

- **Field API Name:** `ActivityDescription__c`
- **Data Type:** TEXT
- **Description:** A description of the stewardship activity.

### ActivityType

- **Field API Name:** `ActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of stewardship activity.

### AssignedToId

- **Field API Name:** `AssignedToId__c`
- **Data Type:** TEXT
- **Description:** The team member responsible for the stewardship activity.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GiftStewardshipActivityName

- **Field API Name:** `GiftStewardshipActivityName__c`
- **Data Type:** TEXT
- **Description:** The name of the Gift Stewardship Activity

### GiftStewardshipId

- **Field API Name:** `GiftStewardshipId__c`
- **Data Type:** TEXT
- **Description:** The gift stewardship associated with the activity.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssignedToId

- **Field API Name:** `KQ_AssignedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedToId

### KQ_GiftStewardshipId

- **Field API Name:** `KQ_GiftStewardshipId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftStewardshipId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the stewardship activity.
