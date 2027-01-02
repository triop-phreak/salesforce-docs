---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b8c75746735d80cf61fc102addfa21096d84ce8ed86b417c1207121411cb7fc
title: FinServ_Alert__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-alert.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc19e627f09a8873b75b355cc246de6b2106415d352d262469f1c753bb8671f8
products:
  - Financial Services
---

# FinServ_Alert__c

Represents notifications to alert advisors about their client accounts.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A lookup field to an account that alerts are related to.

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether an alert is active.

### FinancialAccount__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The financial account that alerts are related to.

### Message__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The main content of an alert.

### MessageDescription__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An optional description for the main content of an alert as specified in the `Message__c` field. This text appears below the main content.

### Priority__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: An indication of the urgency of an alert. Valid values:

    -   High
    -   Low
    -   Medium

### Severity__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of alert. Valid values:

    -   Error
    -   Info
    -   Warning

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of a record from the external system that triggered the alert.

