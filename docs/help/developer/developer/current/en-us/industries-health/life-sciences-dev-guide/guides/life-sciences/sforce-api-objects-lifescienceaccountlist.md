---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea56162d51563cb8d0f0819f88ec30d2422c52b6435b1dd4f6879f1c3ea17d24
title: LifeScienceAccountList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescienceaccountlist.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescienceaccountlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66cc2b5752c76e6a4e320f07adae3b59466d80775ec69592079ddd7b21a65176
products:
  - Life Sciences
---

# LifeScienceAccountList

Represents the type of account lists, such as filter, static list, and routine. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

LifeScienceAccountList isn't available in the Object Manager and can't be customized.

## Fields

### CurrentTimeZone

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The timezone of the user who creates or updates a route.

### IsMultiDayRoute

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the end date of the route is later than the start date, and the duration is more than a day (`true`) or not (`false`).
-   **Default value**: `false`

### IsRoute

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a set of visits for the provider accounts is a Route to be reused to quickly reschedule visits (`true`) or not (`false`).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Life Science Account list.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReportIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the report associated with the advanced filter.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which the data is loaded into the object.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Type of the Life Science account list.
-   **Possible values**:

    -   `AdvancedFilter`—Advanced Filter
    -   `Filter`
    -   `List`

## Associated Object

This object has the following associated object. If the API version isn’t specified, it's available in the same API versions as this object. Otherwise, it's available in the specified API version and later.

- LifeScienceAccountListShare

    - : Sharing is available for the object.

