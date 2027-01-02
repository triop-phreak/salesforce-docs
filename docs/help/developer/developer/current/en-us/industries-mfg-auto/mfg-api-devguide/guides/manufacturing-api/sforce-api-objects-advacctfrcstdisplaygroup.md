---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bd1dc37f009642ff60570486c5523bbf449957f4fe5a09e23a5e0a354953989
title: AdvAcctFrcstDisplayGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctfrcstdisplaygroup.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctfrcstdisplaygroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a5e682aec077c3cea45dc91394a87ea065f7581efffc84ddcb6bdf853eaf81b
products:
  - Manufacturing
---

# AdvAcctFrcstDisplayGroup

Represents information about the groups for the advanced account forecast set measures or dimensions. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AdvAccountForecastSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The forecast set associated with the advanced account forecast display group.

    This is a relationship field.

-   **Relationship Name**: AdvAccountForecastSet
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAccountForecastSet

### AdvAcctFrcstDisplayGroupName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the advanced account forecast display group.

### GroupType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the category for the display group.
-   **Possible values**:

    -   `MEASURE`—Measure

### IsDefault

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the display group is the default group.
-   **Default value**: `false`

### UserProfileId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The profile for which the display group is applicable.

    This is a relationship field.

-   **Relationship Name**: UserProfile
-   **Relationship Type**: Lookup
-   **Refers To**: Profile

