---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcd1d3f5891de8763579a3cd93364116a06d73f5f639e08851a216111e08ab7b
title: AdvAcctFrcstDplyGroupItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctfrcstdplygroupitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctfrcstdplygroupitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a740819dfc6996e03a52a1fe9fba543423292af223fe6abdb9cb96e5ff18130
products:
  - Manufacturing
---

# AdvAcctFrcstDplyGroupItem

Represents information about the items associated with a display group for an advanced account forecast set. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AdvAcctFrcstDisplayGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The advanced account forecast display group that’s associated with the group item.

    This is a relationship field.

-   **Relationship Name**: AdvAcctFrcstDisplayGroup
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAcctFrcstDisplayGroup

### AdvAcctFrcstDplyGroupItemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the advanced account forecast display group item.

### DisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The display order of the display group item.

### MeasureReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the measure associated with the display group item.

    This is a relationship field.

-   **Relationship Name**: MeasureReference
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAcctForecastMeasureDef

