---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8941db5f25442afaae85e1def49905eeff07c2924c5f196911adefa54023e4f
title: AdverseEventEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-adverseevententry.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-adverseevententry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35beebfc7185f2a1c3744b29a066112146f81e5ae43bef18dfa2108d6bd58b47
products:
  - Life Sciences
---

# AdverseEventEntry

Represents the event related to unintended/anticipated effects on research participants. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdverseEventNarrative

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Captures the event description, including the clinical course, measures taken, and outcome. This field is available in API version 69.0 and later.

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The case that the adverse event is associated with.

  This field is a relationship field.

- **Relationship Name**: Case
- **Refers To**: Case

### CaseProductQualityComplaintId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the product quality complaint associated with the adverse event. This field is available in API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: CaseProductQualityComplaint
- **Refers To**: CaseProductQualityComplaint

### Category

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Specifies the category of the adverse event.
- **Possible values**:

  - `Wrong Patient`
  - `Procedure Incident`
  - `Medication Incident`
  - `Device Malfunction`
  - `Unsafe Physical Environment`
  - `Hospital Acquired Infection`
  - `Wrong Body Site`

### CauseEndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The end date and time of the cause.

### CauseStartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The start date and time of the cause.

### ClinicalEncounterId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The clinical encounter associated with the adverse incident.

  This field is a relationship field.

- **Relationship Name**: ClinicalEncounter
- **Refers To**: ClinicalEncounter

### DetectedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the adverse event was detected.

### EventCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The code of the adverse incident.

  This field is a polymorphic relationship field.

- **Relationship Name**: EventCode
- **Refers To**: CodeSet, CodeSetBundle

### EventEndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The end date and time of the incident.

### EventStartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The start date and time of the incident.

### HasSubjectDiscontinuedStudy

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the subject has discontinued from the research study due to the adverse incident.
- **Default value**: `false`

### InquiryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the inquiry associated with the adverse event. This field is available in API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: Inquiry
- **Refers To**: Inquiry

### InquiryQuestionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the inquiry question associated with the adverse event. This field is available in API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: InquiryQuestion
- **Refers To**: InquiryQuestion

### IsExpected

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the adverse incident is expected for the research study.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The site where the adverse event occured.

  This field is a polymorphic relationship field.

- **Relationship Name**: Location
- **Refers To**: CareProgramSite, HealthcareFacility

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the adverse event.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### RecordedById

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account or person who recorded the adverse incident.

  This field is a polymorphic relationship field.

- **Relationship Name**: RecordedBy
- **Refers To**: Account, CareProgramEnrollee

### RecordedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the adverse event was recorded.

### RelatedAdverseEventEntryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The adverse event entry that's associated with this record.

  This field is a relationship field.

- **Relationship Name**: RelatedAdverseEventEntry
- **Refers To**: AdverseEventEntry

### ReportedProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the reportable product associated with the adverse event. This field is available in API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: ReportedProduct
- **Refers To**: 

### ReportedProductName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Name of the reported product. This field is available in API version 69.0 and later.

### ReporterComments

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Captures the reporter's comments on diagnosis or causality. This field is available in API version 69.0 and later.

### ReportingContextId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context for which the adverse incident has been reported.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReportingContext
- **Refers To**: ResearchStudy

### ResearchStudyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the research study associated with the adverse event. This field is available in API version 69.0 and later.

  This field is a relationship field.

- **Relationship Name**: ResearchStudy
- **Refers To**: ResearchStudy

### Severity

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the severity of the adverse event.
- **Possible values**:

  - `Mild`
  - `Moderate`
  - `Serious`
  - `Life Threatening or Disabling`
  - `Death`
  - `Unserious`

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external system that generated the record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external system.

### SourceSystemModified

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date on which this item was last changed in the source system

### SponsorStudyNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures the sponsor's study number. This field is available in API version 69.0 and later.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the adverse incident.
- **Possible values**:

  - `In Progress`
  - `Completed`
  - `Entered-in-Error`
  - `Unknown`

### StudyName

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Captures the study name as registered in the applicable jurisdiction. This field is available in API version 69.0 and later.

### SubjectAge

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures the subject's age at the onset of the reaction or event. This field is available in API version 69.0 and later.

### SubjectGender

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures the gender of the subject. This field is available in API version 69.0 and later.
- **Possible values**:

  

### SubjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The subject of the adverse incident.

  This field is a polymorphic relationship field.

- **Relationship Name**: Subject
- **Refers To**: Account, CareProgramEnrollee, HealthcareProvider

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the type of adverse incident.
- **Possible values**:

  - `Actual Adverse Event`
  - `Potential Adverse Event`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdverseEventEntryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AdverseEventEntryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AdverseEventEntryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [AdverseEventEntryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
