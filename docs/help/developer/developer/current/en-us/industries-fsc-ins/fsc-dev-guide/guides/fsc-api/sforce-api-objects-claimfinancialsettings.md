---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0179806b7d164aca47c79fa8cc851470539973d238746d9c659aa4f0e017e607
title: ClaimFinancialSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimfinancialsettings.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimfinancialsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd9bc9ffbfd1f355c6e49442a8fc800a0cffb9731831e7c9ac52f146caa0e2cd
products:
  - Financial Services
---

# ClaimFinancialSettings

Represents the configuration settings for Insurance Claim Financial Services. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ClaimCovPendingAuthStatus

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The status of pending financial authority for claim coverage.

### ClaimPendingAuthorityStatus

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The status of pending financial authority for claim.

### ClmCovPymtDtlPendAuthSts

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The status of pending financial authority for claim coverage payment detail.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name for the claim financial settings object.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language of the claim finanical settings.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Tne unique label that identifies the claim finanical settings throughout the Salesforce user interface.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace prefix associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix.

