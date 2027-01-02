---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 818d6d6f056516eea0568de659dd3ec11a0a46431124a8dfaa494f230fd99d3f
title: ActionPlanBaseTemplateAsgn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-actionplanbasetemplateasgn.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-actionplanbasetemplateasgn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79ab510600d01d62a701c5b5be7e6cf707fcd2e1f95cd29172ed4c99c7e54fc9
products:
  - Public Sector
---

# ActionPlanBaseTemplateAsgn

Represents a junction between an action plan template and a related record. An action plan template can be assigned to a job position, position, or a recruitment requisition. This object is available in API version 62.0 only.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the action plan template that's associated with the reference record.

    This field is a relationship field.

-   **Relationship Name**: ActionPlanTemplate
-   **Relationship Type**: Master-detail
-   **Refers To**: ActionPlanTemplate (the master object)

### IsApplicable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the action plan base template assignment applies to the reference record (true) or not (false).
-   **Default value**: `false`

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the action plan base template assignment is required (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the action plan base template assignment.

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the record that's associated with the action plan template.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Refers To**: JobPosition, Position, RecruitmentRequisition

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the assignment.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

### TemplateDisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The display order of the action plan template within the context of the reference record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.





- [ActionPlanBaseTemplateAsgnHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





