---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6d80268d4217279b5c3cdc9d402101bd0cf4b799c5938826f3c0b63d75a5b29
title: AuthApplicationPlace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-authapplicationplace.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-authapplicationplace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed3f556cb28ab4ac73295967ac1744177f1aaffca75d01b38fadbe5f8af322c2
products:
  - Public Sector
---

# AuthApplicationPlace

Information related to the association between a location and its application for the license of the location. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AuthorizationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the authorization application place association.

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
-   **Description**: The name of the authorization application asset.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the authorization application asset record owner.

### PlaceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the associated place.

### RgltyAuthApplicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The associated regulatory authorization application.

