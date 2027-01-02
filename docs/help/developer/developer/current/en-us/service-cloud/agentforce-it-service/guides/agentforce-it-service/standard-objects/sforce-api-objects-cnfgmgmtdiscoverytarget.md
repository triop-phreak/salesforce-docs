---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c8bcb7c7a3092b30c76ad1249d4372971bf2ad25ac2021a3b2d19d8cdd5cbac
title: CnfgMgmtDiscoveryTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtdiscoverytarget.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoverytarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 387da0f393a2fedeb8bbab392d4d0625ec5ea3d09f9ca172170809f86bebc6d0
products:
  - Agentforce IT Service
---

# CnfgMgmtDiscoveryTarget

Represents the definition of a logical grouping of endpoints or environments to be scanned during IT infrastructure or asset discovery. For example, New York datacenter, Washington office ground floor, or AWS Staging. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The API name for the discovery target.

### CnfgMgmtDiscoveryAppId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference to the discovery application used to run scans on the target. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtDiscoveryApp
-   **Refers To**: CnfgMgmtDiscoveryApp

### CnfgMgmtDiscoveryProbeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the probe type or category associated with the target. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtDiscoveryProbe
-   **Refers To**: CnfgMgmtDiscoveryProbe

### CnfgMgmtDiscoverySchdId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference to the schedule that determines when scans run for the target. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtDiscoverySchd
-   **Refers To**: CnfgMgmtDiscoverySchd

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the discovery target.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the target is active and eligible for scans (true) or not (false).
-   **Default value**: `false`

### IsScheduled

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the target is linked to a scheduled scan (true) or not (false).
-   **Default value**: `false`

### Label

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the discovery target.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the date an object was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Specifies the date an object was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the discovery target.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Refers to a unique identifier that designates the user. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### TargetLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the identifier for the target location of an operation. This field is a relationship field.
-   **Relationship Name**: TargetLocation
-   **Refers To**: Location

