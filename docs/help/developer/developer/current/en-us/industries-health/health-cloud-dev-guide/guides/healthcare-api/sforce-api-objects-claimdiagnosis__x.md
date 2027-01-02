---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4543ec505242228f9ed7e35cd71562d3f974feb7fe46d395fe24c9cb998a4c9d
title: ClaimDiagnosis__x
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-claimdiagnosis__x.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-claimdiagnosis__x.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b9d56d5a11b4b257f9bacc14aacc6d428ef51034fb35dd33f4c0a27dd0e52db
products:
  - Health
---

# ClaimDiagnosis__x

Represents the clinical diagnosis for which the service, equipment, or medication was provided.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), query(), retrieve(), search(), update(), upsert()

## Fields

### ClaimId__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the claim that this record is related to.

### Diagnosis__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Diagnosis code or description.

### DisplayUrl

-   **Type**: url
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**:

### ExternalId

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**:

### LineNumber__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Claim diagnosis ID number.

### Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the claim diagnosis record.

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the system that this record was sourced from.

### SourceSystemIdentifier__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Identifier of the system where this record was sourced from.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the most recent update from the source system.

