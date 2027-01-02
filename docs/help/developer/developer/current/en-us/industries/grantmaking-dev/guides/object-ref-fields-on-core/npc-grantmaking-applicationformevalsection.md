---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53686c5b2708b8800c7e10060d49685450f748a56a55a032d25a3b0700b5c384
title: ApplicationFormEvalSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref-fields-on-core/npc-grantmaking-applicationformevalsection.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-applicationformevalsection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 757abd2ba302c79c9805bcf46e879e2049e40ac3179e9bccb0b50f9a9ee89acb
products:
  - Nonprofit
---

# ApplicationFormEvalSection

Represents a section of an Application Form Evaluation. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and Track Applications is turned on.

## Fields

### ApplicationFormEvaluationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The lookup to the related Application Form Evaluation.

  This field is a relationship field.

- **Relationship Name**: ApplicationFormEvaluation
- **Refers To**: ApplicationFormEvaluation

### ApplicationFormId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The lookup to the related Application Form.

  This field is a relationship field.

- **Relationship Name**: ApplicationForm
- **Refers To**: ApplicationForm

### ApplicationStageDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The lookup to the related Application Stage Definition.

  This field is a relationship field.

- **Relationship Name**: ApplicationStageDefinition
- **Refers To**: ApplicationStageDefinition

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Identifies the currency used for the Application Form Evaluation section.
- **Default value**: `USD`
- **Possible values**:

  - `USD`—U.S. Dollar

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The short description of this section.

### DisplayOrder

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the order in which to show this section in the list of all Application Form Evaluation sections.

### DueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date by which this section must be submitted.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date that the evaluator completed review of this section.

### IsRequired

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines whether this evaluation section must be completed.
- **Default value**: `false`

### IsSubmitted

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines whether the section was submitted by the evaluator for review.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate isn’t null, the user accessed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the Application Form Evaluation Section.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object. ID of the creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date that the evaluator started reviewing this section.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The evaluation review status of this section.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [ApplicationFormEvaluationSectionFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationFormEvaluationSectionHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationFormEvaluationSectionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ApplicationFormEvaluationSectionShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
