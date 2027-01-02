---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 380874b76dcce9e31448ad996dde330461312e02ec5d4bd3ac05354022ce4ce2
title: FilterColumn__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-filtercolumn__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-filtercolumn__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc845838e83c8d63ef71c4957fa6b89a68c3212353a97b616be06cc5de04b139
products:
  - Health
---

# FilterColumn__c

Represents the column used by filter criteria for the patient segmentation functionality.

## Supported Calls

create(), delete() ,describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### FieldApi__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The selected field.

### FieldLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Label of the selected field.

### FilterCriterion__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The field criterion.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The filter column name. Limit: 255 characters.

### ObjectName__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A long text description of the name of the object.

### Order__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Order in which the field appears.

