---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8274bdebada2fa697cba4febbd2d78c6f9b01e4999656738e11f0e6340362da
title: ApplicationFormEvaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref-fields-on-core/npc-grantmaking-applicationformevaluation.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-applicationformevaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8509c0ed9a154cc86de9e098f989762516de78647e89f5843484173270a0b776
products:
  - Nonprofit
---

# ApplicationFormEvaluation

Represents the details of the evaluation performed for an application form. This object is available in Grantmaking API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and Track Applications is turned on.

## Fields

### AssignedDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the application form evaluation was assigned to the evaluator.

### DueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the application form evaluation is due.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the application form evaluation was completed.

### RelationReferenceRecordId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the record that's referenced in the application form relation object that's associated with this application form evaluation.

  This field is a polymorphic relationship field.

- **Relationship Name**: RelationReferenceRecord
- **Refers To**: Benefit, BenefitAssignment, Case, FundingOpportunity, JobPosition, Program, ProgramEnrollment, RecruitmentRequisition

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the application form evaluation was started.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the application form evaluation.
- **Possible values**:

  - `Eligible`
  - `Need more information`
  - `Not Eligible`

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the application form evaluation.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [ApplicationFormEvaluationFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationFormEvaluationHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationFormEvaluationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ApplicationFormEvaluationShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
