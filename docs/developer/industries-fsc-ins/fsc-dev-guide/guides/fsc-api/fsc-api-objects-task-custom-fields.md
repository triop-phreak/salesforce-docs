---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9398b1071907c8c2e140e0c0c9da5f358bce87e8ac5cf39f2bf8732f6c769087
title: FinServ Task Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-objects-task-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-objects-task-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b91fbfe0b110532c43cb04ed59da38f4cc97a2a310b5d458f5f7af338e9bacfd
products:
  - Financial Services
---

# FinServ Task Custom Fields

Represents a task associated with a client. Custom fields extend the standard Task object for use in Financial Services Cloud.

## Fields

### Expectations__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Expectations that this task relates to.

### Household__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the household associated with the individual.

### NextSteps__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Next steps for this task.

### Objectives__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Objectives that this task relates to.

### Regarding__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The nature of this task. Valid values:

    -   Prospecting
    -   Onboarding
    -   Client Retention
    -   Service

