---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2772a5d2d9c566d066b531185d050427117c897fbdab14ae1b99ca875c023db3
title: FilterCondition__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-filtercondition__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-filtercondition__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dec2d3fe00ef69e7660b6700f20a82a13d360376496ee04ff747d66935dac91e
products:
  - Health
---

# FilterCondition__c

Represents the condition used by filter criteria for the patient segmentation functionality.

## Supported Calls

create(), delete() ,describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### FieldName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the field.

### FieldCriterion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The field criterion.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the filter condition. Limit: 255 characters.

### ObjectName__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the object.

### Operator__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The filter criteria operator.

### RowNumber__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Number of rows.

### SRowNumber__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The number of rows to display.

### Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of filter condition.

### Value__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A value entered in the filter condition.

