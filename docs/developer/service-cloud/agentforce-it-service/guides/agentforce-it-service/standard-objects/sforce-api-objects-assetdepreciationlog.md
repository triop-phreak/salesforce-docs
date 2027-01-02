---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d32bd379671f2e3f2801285b96e15cf4230e33b8347ed31ccf79f39225d7624
title: AssetDepreciationLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-assetdepreciationlog.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-assetdepreciationlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe359b7e500dcf896e72e6b6e67cfd621875cb1f31dbe7a3115d1a96a1bd3ae8
products:
  - Agentforce IT Service
---

# AssetDepreciationLog

Records activity, status updates, and errors generated during the asset depreciation process. This object is available in API version 67.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AssetDepreciationId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The asset associated with the log entry. This field is a relationship field.
-   **Relationship Name**: AssetDepreciation
-   **Refers To**: AssetDepreciation

### LogDescription

-   **Type**: textarea
-   **Description**: The details of the log entry.

### LogTimestamp

-   **Type**: dateTime
-   **Properties**: Filter, Sort
-   **Description**: The date and time when the log entry occurred.

### LogTitle

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: The title of the log entry.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The title of the log entry.

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The status of the asset depreciation log entry, with possible values including Success, Warning, Error, or ActionRequired.
-   **Possible values**:

    -   `FAILED`
    -   `SUCCESSFUL`

