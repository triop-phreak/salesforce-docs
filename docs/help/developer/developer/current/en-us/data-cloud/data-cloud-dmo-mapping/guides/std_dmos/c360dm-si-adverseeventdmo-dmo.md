---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 451ed3d13767d86bcc23feab554c5cfb0b3dd71e2c9a90d3723457346b425b5c
title: Adverse Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adverseeventdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64c4eaf308ec67adf06a82af82e7bf220af9708595943768b8463ac24dc7161e
products:
  - Data 360
---
# Adverse Event DMO

## Object Properties

**Object API Name:** `ssot__AdverseEvent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubjectId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SiteId** has a FOREIGNKEY relationship with the [Care Program Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramsitedmo-dmo.md) `Id` field.
- **ReportingContextId** has a FOREIGNKEY relationship with the [Research Study DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudydmo-dmo.md) `Id` field.
- **RecordedById** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **EventCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **EventCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **SiteId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **RelatedAdverseEventId** has a FOREIGNKEY relationship with the [Adverse Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventdmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
- [CauseEndDateTime](#causeenddatetime)
- [CauseStartDateTime](#causestartdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetectedDateTime](#detecteddatetime)
- [EventCodeId](#eventcodeid)
- [EventCodeObject](#eventcodeobject)
- [EventEndDateTime](#eventenddatetime)
- [EventStartDateTime](#eventstartdatetime)
- [HasSubjectDiscontinuedStudy](#hassubjectdiscontinuedstudy)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsExpected](#isexpected)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_EventCodeId](#kq_eventcodeid)
- [KQ_Id](#kq_id)
- [KQ_RecordedById](#kq_recordedbyid)
- [KQ_RelatedAdverseEventId](#kq_relatedadverseeventid)
- [KQ_ReportingContextId](#kq_reportingcontextid)
- [KQ_SiteId](#kq_siteid)
- [KQ_SubjectId](#kq_subjectid)
- [RecordedById](#recordedbyid)
- [RecordedByObject](#recordedbyobject)
- [RecordedDateTime](#recordeddatetime)
- [RelatedAdverseEventId](#relatedadverseeventid)
- [ReportingContextId](#reportingcontextid)
- [ReportingContextObject](#reportingcontextobject)
- [Severity](#severity)
- [SiteId](#siteid)
- [SiteObject](#siteobject)
- [Status](#status)
- [SubjectId](#subjectid)
- [SubjectObject](#subjectobject)
- [Type](#type)

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The category of the Adverse Event.

### CauseEndDateTime

- **Field API Name:** `ssot__CauseEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date of the cause for the Adverse Event.

### CauseStartDateTime

- **Field API Name:** `ssot__CauseStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date of the cause for the Adverse Event.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The ID of the clinical encounter associated with the Adverse Event.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetectedDateTime

- **Field API Name:** `ssot__DetectedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Adverse Event was detected.

### EventCodeId

- **Field API Name:** `ssot__EventCodeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the code for the Adverse Event.

### EventCodeObject

- **Field API Name:** `ssot__EventCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Event Code field record for the Adverse Event.

### EventEndDateTime

- **Field API Name:** `ssot__EventEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of the Adverse Event.

### EventStartDateTime

- **Field API Name:** `ssot__EventStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the Adverse Event.

### HasSubjectDiscontinuedStudy

- **Field API Name:** `ssot__HasSubjectDiscontinuedStudy__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the subject discontinued the research study due to the Adverse Event (true) or not (false).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the AdverseEvent record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsExpected

- **Field API Name:** `ssot__IsExpected__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Adverse Event is expected for the research study (true) or not (false).

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_EventCodeId

- **Field API Name:** `KQ_EventCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RecordedById

- **Field API Name:** `KQ_RecordedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecordedById

### KQ_RelatedAdverseEventId

- **Field API Name:** `KQ_RelatedAdverseEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedAdverseEventId

### KQ_ReportingContextId

- **Field API Name:** `KQ_ReportingContextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReportingContextId

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### RecordedById

- **Field API Name:** `ssot__RecordedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the person who recorded the Adverse Event.

### RecordedByObject

- **Field API Name:** `ssot__RecordedByObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Recorded By field for the Adverse Event.

### RecordedDateTime

- **Field API Name:** `ssot__RecordedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Adverse Event was recorded.

### RelatedAdverseEventId

- **Field API Name:** `ssot__RelatedAdverseEventId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Adverse Event entry that's related to this record.

### ReportingContextId

- **Field API Name:** `ssot__ReportingContextId__c`
- **Data Type:** TEXT
- **Description:** The reporting context for the Adverse Event.

### ReportingContextObject

- **Field API Name:** `ssot__ReportingContextObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Reporting Context field record for the Adverse Event.

### Severity

- **Field API Name:** `ssot__Severity__c`
- **Data Type:** TEXT
- **Description:** The severity of the Adverse Event.

### SiteId

- **Field API Name:** `ssot__SiteId__c`
- **Data Type:** TEXT
- **Description:** The ID of the site where the Adverse Event occured.

### SiteObject

- **Field API Name:** `ssot__SiteObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Site field record for the Adverse Event.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the Adverse Event.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** The ID of the subject for the Adverse Event.

### SubjectObject

- **Field API Name:** `ssot__SubjectObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Subject field record for the Adverse Event.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of the Adverse Event.
