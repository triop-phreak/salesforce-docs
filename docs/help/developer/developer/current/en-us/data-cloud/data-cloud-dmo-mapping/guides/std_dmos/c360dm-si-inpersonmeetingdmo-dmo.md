---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b755812c356f2e46eeb96ea7d763a9adc013eae2f8564155a4dc702c67a065f
title: In Person Meeting DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inpersonmeetingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inpersonmeetingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c616345bf6a5b44288978a05f2907dc9360b0db36f149b3ef5fff8cfee8b1181
products:
  - Data 360
---
# In Person Meeting DMO

## Object Properties

**Object API Name:** `ssot__InPersonMeeting__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesRepId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LocationID** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ChannelEngagementId** has a FOREIGNKEY relationship with the [Channel Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-channelengagementdmo-dmo.md) `Id` field.
- **VisitId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.


## Fields

- [AppointmentDate](#appointmentdate)
- [AppointmentEndTime](#appointmentendtime)
- [AppointmentStartTime](#appointmentstarttime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ChannelEngagementId](#kq_channelengagementid)
- [KQ_Id](#kq_id)
- [KQ_LocationID](#kq_locationid)
- [KQ_SalesRepId](#kq_salesrepid)
- [KQ_VisitId](#kq_visitid)
- [LocationID](#locationid)
- [MobileStoreId](#mobilestoreid)
- [Name](#name)
- [RetailStoreId](#retailstoreid)
- [SalesRepId](#salesrepid)
- [SalesStoreId](#salesstoreid)
- [StatusRemarksText](#statusremarkstext)
- [VisitId](#visitid)
- [WebStoreId](#webstoreid)

### AppointmentDate

- **Field API Name:** `ssot__AppointmentDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date when the appointment took place.

### AppointmentEndTime

- **Field API Name:** `ssot__AppointmentEndTime__c`
- **Data Type:** DATETIME
- **Description:** When the meeting ended.

### AppointmentStartTime

- **Field API Name:** `ssot__AppointmentStartTime__c`
- **Data Type:** DATETIME
- **Description:** When the meeting began.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ssot__ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** The channel engagement associated with the in person meeting.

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
- **Description:** Detailed description of an in-person appointment.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InPersonMeeting record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ChannelEngagementId

- **Field API Name:** `KQ_ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChannelEngagementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationID

- **Field API Name:** `KQ_LocationID__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationID

### KQ_SalesRepId

- **Field API Name:** `KQ_SalesRepId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesRepId

### KQ_VisitId

- **Field API Name:** `KQ_VisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VisitId

### LocationID

- **Field API Name:** `ssot__LocationID__c`
- **Data Type:** TEXT
- **Description:** Where the meeting took place.

### MobileStoreId

- **Field API Name:** `ssot__MobileStoreId__c`
- **Data Type:** TEXT
- **Description:** A company location associated with the in-person meeting.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Description of an In Person Appointment.

### RetailStoreId

- **Field API Name:** `ssot__RetailStoreId__c`
- **Data Type:** TEXT
- **Description:** A company location associated with the in-person meeting.

### SalesRepId

- **Field API Name:** `ssot__SalesRepId__c`
- **Data Type:** TEXT
- **Description:** A company representative who participated in the in-person meeting.

### SalesStoreId

- **Field API Name:** `ssot__SalesStoreId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StatusRemarksText

- **Field API Name:** `ssot__StatusRemarksText__c`
- **Data Type:** TEXT
- **Description:** A description of the status of the in-person meeting.

### VisitId

- **Field API Name:** `ssot__VisitId__c`
- **Data Type:** TEXT
- **Description:** A meeting with a visitor.

### WebStoreId

- **Field API Name:** `ssot__WebStoreId__c`
- **Data Type:** TEXT
- **Description:** A company location associated with the in-person meeting.
