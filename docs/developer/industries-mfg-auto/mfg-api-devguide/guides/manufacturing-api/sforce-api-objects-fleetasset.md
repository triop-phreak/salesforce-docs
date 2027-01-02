---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 155ed134a829bf995a6ff78a9254ed2587bec6458044568b7cf077696a8676a6
title: FleetAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-fleetasset.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-fleetasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b88b9196059be311e7afa7cae48a93dec9772202d83437d9e751c52e79972b7
products:
  - Manufacturing
---

# FleetAsset

Represents the relationship between an asset and the fleet to which it belongs. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Asset associated with the Fleet Asset record.

    This field is a relationship field.

-   **Relationship Name**: Asset
-   **Relationship Type**: Lookup
-   **Refers To**: Asset

### AssetUsage

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total usage of an asset such as the number of hours for which a machine runs.

### AssetUsageUomId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure for the total usage of an asset.

    This field is a relationship field.

-   **Relationship Name**: AssetUsageUom
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when an asset is part of the fleet.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date from when an asset is part of the fleet.

### FleetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The fleet associated with the Fleet Asset record.

    This field is a relationship field.

-   **Relationship Name**: Fleet
-   **Relationship Type**: Lookup
-   **Refers To**: Fleet

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The autopopulated name of a Fleet Asset record.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the status of the asset in the associated fleet.
-   **Possible values**:

    -   `Active`
    -   `Assigned`
    -   `Inactive`
    -   `Out of Service`
    -   `Registered`
    -   `Under Maintenance`

