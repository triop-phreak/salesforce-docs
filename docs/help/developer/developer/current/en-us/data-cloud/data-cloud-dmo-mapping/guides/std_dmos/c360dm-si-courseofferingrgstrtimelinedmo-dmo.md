---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b35dcffcf9e8ffc2c4b30b66e1ae286cde0bc3ff0c079a87218d3d22caf06aa
title: Course Offering Rgstr Timeline DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingrgstrtimelinedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingrgstrtimelinedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e5bb1aae9178a1a5ca54525c2f6679d9a38bc3053126c1f1ea4c1999b338fd2
products:
  - Data 360
---
# Course Offering Rgstr Timeline DMO

Represents a junction between Course Offering and Academic Term Registration Timeline objects.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CourseOfferingRgstrTimeline_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicTermRegstrnTimelineId** has a FOREIGNKEY relationship with the [Academic Term Registration Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermregstrntimelinedmo-dmo.md) `Id` field.
- **CourseOfferingId** has a FOREIGNKEY relationship with the [Course Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermRegstrnTimelineId](#academictermregstrntimelineid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CourseOfferingId](#courseofferingid)
- [CourseOfferingRegistrationTimelineNm](#courseofferingregistrationtimelinenm)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrolleeCount](#enrolleecount)
- [EnrollmentCapacityQuantity](#enrollmentcapacityquantity)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermRegstrnTimelineId](#kq_academictermregstrntimelineid)
- [KQ_CourseOfferingId](#kq_courseofferingid)
- [KQ_Id](#kq_id)
- [WaitlistCapacityQuantity](#waitlistcapacityquantity)
- [WaitlistCount](#waitlistcount)

### AcademicTermRegstrnTimelineId

- **Field API Name:** `AcademicTermRegstrnTimelineId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term Registration Timeline associated with the Course Offering Registration Timeline.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CourseOfferingId

- **Field API Name:** `CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** The parent Course Offering associated with the Course Offering Registration Timeline.

### CourseOfferingRegistrationTimelineNm

- **Field API Name:** `CourseOfferingRegistrationTimelineNm__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the course offering registration timeline.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnrolleeCount

- **Field API Name:** `EnrolleeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of students currently enrolled in the Course Offering in the Academic Term Registration Timeline.

### EnrollmentCapacityQuantity

- **Field API Name:** `EnrollmentCapacityQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of students that can enroll for the Course Offering in the Academic Term Registration Timeline.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicTermRegstrnTimelineId

- **Field API Name:** `KQ_AcademicTermRegstrnTimelineId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermRegstrnTimelineId

### KQ_CourseOfferingId

- **Field API Name:** `KQ_CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### WaitlistCapacityQuantity

- **Field API Name:** `WaitlistCapacityQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of students that can be waitlisted for the Course Offering in the Academic Term Registration Timeline.

### WaitlistCount

- **Field API Name:** `WaitlistCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of students currently waitlsted for the Course Offering in the Academic Term Registration Timeline.
