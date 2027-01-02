---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2f912d516e746faabc2f030a7f47886ff662b5ca2d495fb479ac0b3fd6192bb
title: CarePlanTemplateTask__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careplantemplatetask__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplatetask__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08fbcce72707aebea9d3e400063a22ec95330689199f2ec63799356d1ed8fdd8
products:
  - Health
---

# CarePlanTemplateTask__c

Represents a task that’s included in the care plan template.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active or not.

### AssignedTo__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable,Restricted picklist, Sort, Update
-   **Description**: Name of the person who’s assigned to the task.

### CarePlanTemplate__c

-   **Type**: reference
-   **Properties**: Create, Filter,Group, Nillable, Sort, Update
-   **Description**: The care plan template that the task is related to.

### CarePlanTemplateGoal__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The care plan template goal that the task is related to.

### CarePlanTemplateProblem___c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The care plan template problem that the task is related to.

### Description__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A description of the task.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the care plan problem. Limit: 255 characters.

### Offset___c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Adds an offsetDate to the date selected for a task in the care plan. Tasks that have an offset date add the assigned offset to the task start date. For example, if the care plan start date is December 9 and a task offset is +7 days, the task’s due date is December 16.

### Priority___c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Restricted picklist, Update
-   **Description**: The priority of the care plan task such as low, normal, or high.

### SortOrder___c

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates the sort order of tasks in the list.

### Status___c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the care plan task such as in progress, complete, or new.

### Subject___c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The subject or name of the task.

### Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of task.

## Usage

Use this object to query and manage tasks associated with a care plan template.

