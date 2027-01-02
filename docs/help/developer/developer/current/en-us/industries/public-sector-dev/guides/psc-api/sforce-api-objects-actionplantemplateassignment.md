---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e40ec6eec0ad210157c3a8678fcd53c0826be12188b0554bfd53d73fb720b2c5
title: ActionPlanTemplateAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-actionplantemplateassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-actionplantemplateassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e09c74baf24872f98be2a73e2dffa666ae364390c9504037c674029c8b22b91
products:
  - Public Sector
---

# ActionPlanTemplateAssignment

Represents a junction between an action plant template's version and the target object associated with them. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateVersionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The ActionPlanTemplateVersion associated with the TargetObject.

    This field is a relationship field.

-   **Relationship Name**: ActionPlanTemplateVersion
-   **Relationship Type**: Lookup
-   **Refers To**: ActionPlanTemplateVersion

### AssociatedObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Represents the relation between an object associated with the action plan template version record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: AssociatedObject
-   **Relationship Type**: Lookup
-   **Refers To**: Benefit, CarePlanTemplate, GoalDefinition, JobPosition, Position, Program, RecruitmentRequisition, RegulatoryCode

### IsApplicable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the action plan template assignment applies to the reference record (true) or not (false).

    Available in API version 63.0 and later. Talent Recruitment Management must be enabled.

-   **Default value**: `false`

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the action plan template assignment is required (true) or not (false).

    Available in API version 63.0 and later. Talent Recruitment Management must be enabled.

-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The unique ID of the Action Plan Template Assignment.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the action plan template assignment.

    Available in API version 63.0 and later. Talent Recruitment Management must be enabled.

-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

### TemplateDisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The display order of the action plan template within the context of the reference record.

    Available in API version 63.0 and later. Talent Recruitment Management must be enabled.


## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ActionPlanTemplateAssignmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ActionPlanTemplateAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





