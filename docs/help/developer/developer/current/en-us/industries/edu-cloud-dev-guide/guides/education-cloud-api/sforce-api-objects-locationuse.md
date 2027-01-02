---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 357c87b817543200f113d16e9a212667b3f3bc202d1add8a89da343882614c97
title: LocationUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-locationuse.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-locationuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 921dd875da0a23690c7edabcd289da3060dbd1219b0b0351650e562a3b540f8d
products:
  - Education
---

# LocationUse

Records the general purpose of the Location. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the developer of the location.

### IsBookable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if the location is bookable.
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the language in use at the location.
-   **Possible values**:

    -   `da - Danish`
    -   `de - German`
    -   `en_US - English`
    -   `es - Spanish`
    -   `es_MX - Spanish (Mexico)`
    -   `fi - Finnish`
    -   `fr - French`
    -   `it - Italian`
    -   `ja - Japanese`
    -   `ko - Korean`
    -   `nl_NL - Dutch`
    -   `no - Norwegian`
    -   `pt_BR - Portuguese (Brazil)`
    -   `ru - Russian`
    -   `sv - Swedish`
    -   `th - Thai`
    -   `zh_CN - Chinese (Simplified)`
    -   `zh_CN - Chinese (Traditional)`

### LocationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of the location.
-   **Possible values**:

    -   `Building`
    -   `Campus`
    -   `Other`
    -   `Room`

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label that identifies this record throughout the user interface.

### Use

-   **Type**: string
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies what the location is used for.

