---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0212a8c77aa6fc8b53c739ff5256038d379945712019ab6213768b98f9a89134
title: ActionPlanTemplateAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-actionplantemplateassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-actionplantemplateassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5ca2701a1d622bc92a012cc6cd661f0a0a4cef161aa0695a7a0ff1c51fa9bcc
products:
  - Education
---

# ActionPlanTemplateAssignment

Represents a junction between an action plant template's version and the target object (Care Plan Template, Benefit, and Goal Definition) associated with them. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignmentQueueName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the queue with ownership of the action plan records generated from the action plan template assignment.

### AssignmentSize

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of records to create for the assignment.

### AssignmentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of workflow to use for the assignment.

### AssociatedObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Required. Represents the relation between an object associated with the action plan template version record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: AssociatedObject
-   **Relationship Type**: Lookup
-   **Refers To**: Benefit, CarePlanTemplate, GoalDefinition

### AssociatedRecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record type associated with the action plan template assignment.

    This field is a relationship field.

-   **Relationship Name**: AssociatedRecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

For more information, see [ActionPlanTemplateAssignment in Public Sector Solutions](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_actionplantemplateassignment.htm).

