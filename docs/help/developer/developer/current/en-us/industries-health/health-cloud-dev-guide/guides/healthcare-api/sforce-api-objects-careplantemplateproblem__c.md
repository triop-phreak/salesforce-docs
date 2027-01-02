---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a879f4e35f9be2cc808f851ceb9f8570100cb36be2aae7b8aca263adf552afb2
title: CarePlanTemplateProblem__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careplantemplateproblem__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplateproblem__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffcf7e89ac88f51d054b7d92b1393d1a39dbbea0bd93f8dc06b11a2c63424765
products:
  - Health
---

# CarePlanTemplateProblem__c

Represents a problem included in the care plan template.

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
-   **Description**: The care plan template that the problem is related to.

### Category__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Restricted picklist, Update
-   **Description**: The category of ailments a care plan template problem belongs to. Possible values:

    -   Cognition
    -   Pain Monitoring or Management
    -   Respiratory Impairment

### Description__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A description of the problem associated with the template.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the care plan problem. Limit: 255 characters.

### OwnerId

-   **Type**: reference
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of the problem.

### Priority___c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Restricted picklist, Update
-   **Description**: The priority of the care plan problem such as low, normal, or high.

### SortOrder___c

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates the sort order of problems in the list.

## Usage

Use this object to query and manage problems associated with a care plan template.

