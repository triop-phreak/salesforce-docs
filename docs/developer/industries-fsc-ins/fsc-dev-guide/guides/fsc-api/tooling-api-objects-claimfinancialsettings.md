---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63121f9931fcf80fc112cafcda0c65c5f8ff139208cd26ebc5e9efd76f3c1569
title: ClaimFinancialSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/tooling-api-objects-claimfinancialsettings.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/tooling-api-objects-claimfinancialsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55d7800b38ab6fc08b7dbd42284a574032ae7bb900686d0d1ac2b9ee554b3698
products:
  - Financial Services
---

# ClaimFinancialSettings

Represents the configuration settings for Insurance Claim Financial Services. This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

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

### ManageableState

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Indicates the manageable state of the specified component that is contained in a package.
-   **Possible values**:

    -   `beta`—Managed-Beta
    -   `deleted`—Managed-Proposed-Deleted
    -   `deprecated`—Managed-Proposed-Deprecated
    -   `deprecatedEditable`—SecondGen-Installed-Deprecated
    -   `installed`—Managed-Installed
    -   `installedEditable`—SecondGen-Installed-Editable
    -   `released`—Managed-Released
    -   `unmanaged`—Unmanaged

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Tne unique label that identifies the claim finanical settings throughout the Salesforce user interface.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace prefix associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix.

