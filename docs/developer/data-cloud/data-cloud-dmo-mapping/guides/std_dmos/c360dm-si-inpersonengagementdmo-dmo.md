---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a8310bdc005b3fc60d7c5cdb920397968b152b4acb3217d4ecaa5854a40eacd
title: In Person Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inpersonengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inpersonengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b50b0e1961d120864f5afb9205b57c39595b4dd152b8294e20326194a44e7621
products:
  - Data 360
---
# In Person Engagement DMO

## Object Properties

**Object API Name:** `ssot__InPersonEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **InPersonMeetingId** has a FOREIGNKEY relationship with the [In Person Meeting DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inpersonmeetingdmo-dmo.md) `Id` field.
- **EngagementActionId** has a FOREIGNKEY relationship with the [Engagement Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementactiondmo-dmo.md) `Id` field.


## Fields

- [AttendanceStatus](#attendancestatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementActionId](#engagementactionid)
- [Id](#id)
- [InPersonMeetingId](#inpersonmeetingid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementActionId](#kq_engagementactionid)
- [KQ_Id](#kq_id)
- [KQ_InPersonMeetingId](#kq_inpersonmeetingid)

### AttendanceStatus

- **Field API Name:** `ssot__AttendanceStatus__c`
- **Data Type:** TEXT
- **Description:** The attendance status of the in person engagement.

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

### EngagementActionId

- **Field API Name:** `ssot__EngagementActionId__c`
- **Data Type:** TEXT
- **Description:** The engagement action associated with the in person engagement.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this InPersonEngagement record. Maximum size is 15 characters.

### InPersonMeetingId

- **Field API Name:** `ssot__InPersonMeetingId__c`
- **Data Type:** TEXT
- **Description:** The in person meeting associated with the in person engagement.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementActionId

- **Field API Name:** `KQ_EngagementActionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementActionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InPersonMeetingId

- **Field API Name:** `KQ_InPersonMeetingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InPersonMeetingId
