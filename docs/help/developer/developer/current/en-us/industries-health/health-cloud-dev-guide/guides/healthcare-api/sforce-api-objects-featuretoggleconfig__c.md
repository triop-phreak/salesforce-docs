---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c24605243b17c8db7782efa26abf2ddc27fac6ee46e27ba69904428723d40e87
title: FeatureToggleConfig__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-featuretoggleconfig__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-featuretoggleconfig__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1880bfa9f5cd8c6839f6e52dff9b7eb2719ff3ae42b081195abdc741729987c
products:
  - Health
---

# FeatureToggleConfig__c

## Supported Calls

create(), delete() ,describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Active

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Whether feature toggling is active (`true`) or not (`false`).

### DependantFeatures__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: \<Get description\>

### Description__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A long text description of [...]\<Get description\>

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Sort, Update
-   **Description**: Limit: 255 characters.

### SetupOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: \<Get description\>

