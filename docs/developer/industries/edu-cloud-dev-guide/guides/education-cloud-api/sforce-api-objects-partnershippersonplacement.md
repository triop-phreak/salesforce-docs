---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cba5fed15f97b5bc0b89bfd11c6a28b8e9f4c16f2fea2520552214c68a84bc2
title: PartnershipPersonPlacement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-partnershippersonplacement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-partnershippersonplacement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f0f634256aaa634afcca4b62b612c2672a4c426603e5159ce5438193a999c0d
products:
  - Education
---

# PartnershipPersonPlacement

Represents an individual's verified placement or participation delivered through a Partnership Agreement, linked to a specific program, and partner organization, including on-campus, research, internship, and employment experiences. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The organization that's associated with the partnership placement.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The learner that's associated with the partnership placement.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the partnership placement.

### Hours

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of hours that the learner spends on the partnership placement.

### IndicatorResultId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The indicator result that's associated with the partnershuip placement.

    This field is a relationship field.

-   **Relationship Name**: IndicatorResult
-   **Refers To**: IndicatorResult

### InvolvementGroupMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The involvement group member that's associated with the partnershuip placement.

    This field is a relationship field.

-   **Relationship Name**: InvolvementGroupMember
-   **Refers To**: InvolvementGroupMember

### IsPlacementCounted

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether to include the partnership placement in institutional outcome metrics.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the partnership placement.

### Notes

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The user-provided notes about the partnership placement.

### OutcomeIndicatorId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The indicator assignment that's associated with the partnershuip placement.

    This field is a relationship field.

-   **Relationship Name**: OutcomeIndicator
-   **Refers To**: IndicatorAssignment

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PartnershipAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The partnership agreement that's associated with the partnership placement.

    This field is a relationship field.

-   **Relationship Name**: PartnershipAgreement
-   **Refers To**: PartnershipAgreement

### PersonEmploymentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person employment that's associated with the partnershuip placement.

    This field is a relationship field.

-   **Relationship Name**: PersonEmployment
-   **Refers To**: PersonEmployment

### PlacementDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date that the partnership placement was created.

### ProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program that's associated with the partnership placement.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Program
-   **Refers To**: LearningProgram, Program

### Source

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the source of the partnership placement, for example, career fair.
-   **Possible values**:

    -   `Campus Recruiting`
    -   `Career Fair`
    -   `Faculty Referral`
    -   `Other`
    -   `Partner Portal`
    -   `Referral`
    -   `Self Reported`

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the partnership placement.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the partnership placement.
-   **Possible values**:

    -   `Active`
    -   `Completed`
    -   `Pending`
    -   `Withdrawn`

### TimePeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The time period that's associated with the partnership placement.

    This field is a relationship field.

-   **Relationship Name**: TimePeriod
-   **Refers To**: TimePeriod

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the partnership placement, for example, internship.
-   **Possible values**:

    -   `Apprenticeship`
    -   `Clinical Rotation`
    -   `Co-op`
    -   `Fellowship`
    -   `Full-Time`
    -   `Internship`
    -   `Part-Time`
    -   `Research Assistantship`
    -   `Service Learning`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartnershipPersonPlacementChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [PartnershipPersonPlacementShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

