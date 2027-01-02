---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc3d28dfb35282f7b163d97d0387deb1045e2c0e2c39d2e0cbf519bf7c8ada48
title: PartyPhilanthropicOccurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/sforce-api-objects-partyphilanthropicoccurrence.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-partyphilanthropicoccurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f83c6c2d7f93b1fc5b02102a110170d634bf115c5dcd601c0b69be2c82d7dec
products:
  - Nonprofit
---

# PartyPhilanthropicOccurrence

xxx This object is available in API version XX.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The account associated with the occurrence.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### AttributedUserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user the research is attributed to.

  This field is a relationship field.

- **Relationship Name**: AttributedUser
- **Refers To**: User

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The case that delivers the research.

  This field is a relationship field.

- **Relationship Name**: Case
- **Relationship Type**: Lookup
- **Refers To**: Case

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact associated with the occurrence.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Refers To**: Contact

### DateCollected

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date the information about the occurrence was collected.

### EstimatedValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The estimated monetary value of the occurrence.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An auto-generated string or number assigned to the party philanthropic occurrence.

### OccurrenceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The type of occurrence, such as donation history, net worth, volunteer hours, or inheritance.
- **Possible values**:

  - `Donation History`
  - `Inheritance`
  - `Net Worth`
  - `Volunteer Hours`

### OtherSource

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: An occurrence source that isn't a Salesforce record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who owns this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The participant contact involved in collecting the research.

  This field is a relationship field.

- **Relationship Name**: Participant
- **Refers To**: Contact

### PartyPhilanthropicAssessmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The party philanthropic assessment associated with the occurrence.

  This field is a relationship field.

- **Relationship Name**: PartyPhilanthropicAssessment
- **Refers To**: PartyPhilanthropicAssessment

### PartyPhilanthropicRsrchPrflId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The research profile associated with the occurrence.

  This field is a relationship field.

- **Relationship Name**: PartyPhilanthropicRsrchPrfl
- **Relationship Type**: Lookup
- **Refers To**: PartyPhilanthropicRsrchPrfl

### RelatedOrganizationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account of the organization that provided the occurrence.

  This field is a relationship field.

- **Relationship Name**: RelatedOrganization
- **Refers To**: Account

### ResearchEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date of the research, used to measure the duration of the research period and assess the efficiency of the research.

### ResearchHours

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total hours spent researching the occurrence, used to track resource allocation and time spent on researching each prospect.

### ResearchSharedDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the completed research is shared with the relationship officer, used to ensure transparency and track the flow of information in prospect engagement.

### ResearchStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of the research, used to create a timeline for the research process and track the duration of the research phase.

### ResearchType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The classification of research for the occurrence.
- **Possible values**:

  - `Communication`
  - `Engagement`
  - `Media Mention`
  - `Philanthropy`
  - `Volunteerism`
  - `Wealth`

### SourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The business milestone, life event, or interaction summary associated wiith the occurrence.

  This field is a polymorphic relationship field.

- **Relationship Name**: Source
- **Refers To**: BusinessMilestone, InteractionSummary, PersonLifeEvent

### SourceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of source, such as external interaction, internal data, third-party data, or public records.
- **Possible values**:

  - `External Interaction`
  - `Internal Data`
  - `Public Records`
  - `Third-Party Data`

### Summary

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: A description of the occurrence.

### VerificationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies whether the occurrence is known or inferred.
- **Possible values**:

  - `Inferred`
  - `Known`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyPhilanthropicOccurrenceChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [PartyPhilanthropicOccurrenceHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PartyPhilanthropicOccurrenceOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [PartyPhilanthropicOccurrenceShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
