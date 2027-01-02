---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35a95c901cdd1dd73084f78481641393aa325b8aa32dd22b1f2b515cb16331dc
title: EntityMilestone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-entitymilestone.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-entitymilestone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55b9511bff20ce63bbaefb8678862d469b010b89e5ff9f0abf63eb32abef8b48
products:
  - Energy and Utilities
---

# EntityMilestone

Each row represents a required step in a customer support process on a work order. The Salesforce user interface uses the term object milestone.  This object is available in API version 67.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules

This object is available with EAndU Cloud Program Access permission set.

**See Also**  


-   [EntityMilestone](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitymilestone.htm)

## Fields

### AssignedToId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user or queue assigned that's associated with the entity milestone.
-   **Refers To**: User, Queue

### ParentEntityId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the record—for example, a work order—that contains the milestone. This field is a polymorphic relationship field.
-   **Relationship Name**: ParentEntity
-   **Refers To**: ChangeRequest, Incident, IndividualApplication, Problem, WorkOrder

