---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aac6e074b95d617e9b76025d9ee6dda5bd0f18a028204ad260f1e132f18e7287
title: ConditionToHCCCodeMapping__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-conditiontohcccodemapping__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-conditiontohcccodemapping__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08af16e72ce6ce0945f312f0da2661db2c3d7cfe5450e18240aa324a8a00e0bb
products:
  - Health
---

# ConditionToHCCCodeMapping__c

Represents a mapping of patient conditions to Hierarchical Condition Category (HCC) codes.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), search ( ), undelete(), update(), upsert()

## Fields

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this condition to HCC mapping is active and available for use.

### ConditionCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A comma-separated list of conditions that apply to the patient.

### HCCCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: HCC codes that apply to the patient’s condition.

### ValidFrom__c

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The year in which the HCC codes become valid.

### ValidThrough__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last year in which the HCC codes are valid.

### YearConditionCodeHCCCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Unique, Update
-   **Description**: Unique key for the record.

## Usage

Use this object to map the EHR condition (diagnosis) codes to the HCC codes.

