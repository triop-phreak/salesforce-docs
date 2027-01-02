---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05af361e073933acf1400564c0090ba74062dc1798b608b3b27c1fce2dafc8cf
title: CustomFieldSets__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-customfieldsets__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-customfieldsets__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fc4686b658d2f1f3b7f530489c31b3906aad806e58bdfecde93b12518b9a5f1
products:
  - Health
---

# CustomFieldSets__c

Represents a custom grouping of fields.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### ExcludedFields__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Fields that aren’t included in the field set.

### FieldSetLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Label for the field set.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the custom field set. Limit: 255 characters.

### SObjectName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the sObject. Limit: 255 characters.

### TwoColumnLayout

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Whether the layout is two-column (`true`) or not (`false`).

