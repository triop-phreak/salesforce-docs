---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 993e057be39db5eccfef5d3cb70367040a061cf6157d0c7d64ff730345d648c1
title: CarePlanTemplateGoal__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careplantemplategoal__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplategoal__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da1b77d93bd614b2a9a01231743f35a665916c7a37cf67232df7d34c6150c541
products:
  - Health
---

# CarePlanTemplateGoal__c

Represents a goal included in the care plan template.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active or not.

### CarePlanTemplate__c

-   **Type**: reference
-   **Properties**: Create, Filter,Group, Nillable, Sort, Update
-   **Description**: The care plan template that the goal is related to.

### CarePlanTemplateProblem___c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The care plan template problem that the goal is related to.

### Category__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Restricted picklist, Update
-   **Description**: The category of wellness targets a care plan template goal belongs to. Possible values:

    -   Cognition Improvement
    -   Muscle Strength Improvement
    -   Weight Management

### Description__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A description of the goal associated with the problem.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the care plan goal. Limit: 255 characters.

### OwnerId

-   **Type**: reference
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of the goal.

### Priority___c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Restricted picklist, Update
-   **Description**: The priority of the care plan goal such as low, normal, or high.

### SortOrder___c

-   **Type**: picklist, double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates the sort order of goals in the list.

## Usage

Use this object to query and manage goals that are related to problems within a care plan template.

