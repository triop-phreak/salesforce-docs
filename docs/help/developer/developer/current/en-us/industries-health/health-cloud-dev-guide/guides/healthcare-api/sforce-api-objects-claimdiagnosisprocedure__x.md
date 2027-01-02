---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa5e1f537adf22615bd4edbe66acdcd7c2186c8c599925ec83418242065b98a3
title: ClaimDiagnosisProcedure__x
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-claimdiagnosisprocedure__x.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-claimdiagnosisprocedure__x.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d453e1f10a9221fdc8b2ee7d3af96d1f02e87804c6d4e9f8ce2faaf8a6977cd2
products:
  - Health
---

# ClaimDiagnosisProcedure__x

Represents a clinical procedure for which a provider is submitting a claim.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), query(), retrieve(), search(), update(), upsert()

## Fields

### ClaimDiagnosisId__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the diagnosis from the claim that this record is related to.

### ClaimProcedureId__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the procedure from this claim that this record is related to.

### DisplayUrl

-   **Type**: url
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**:

### ExternalId

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**:

### Name__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the claim diagnosis procedure record.

### SequenceNumber__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Diagnosis sequence for the claim line item indicating whether diagnosis is primary, secondary, tertiary, and so on.

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An identifier of the system where this record was sourced from.

### SourceSystemIdentifier__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the system where this record was sourced from.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the most recent update from the source system

