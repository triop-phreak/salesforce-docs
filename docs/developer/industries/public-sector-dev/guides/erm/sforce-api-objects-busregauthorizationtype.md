---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8ae18c436d3a0b02489cdadbcf66ec95aff5e289b4003937416e0197402634b
title: BusRegAuthorizationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/erm/sforce-api-objects-busregauthorizationtype.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-busregauthorizationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42091babcb626645011293d799fde09dfc377f9255cf5b0d4a70ebaf57e8961f
products:
  - Public Sector
---

# BusRegAuthorizationType

Represents the association between authorization activity and license or permit type.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessTypeIdentifierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the business type that this requirement applies to.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of this business emergency service type.

### RegAuthTypeIdentifierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the emergency service type that this permit or license applies to.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [BusRegAuthorizationTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object. This object is available in API version 51.0 and later.

- [BusRegAuthorizationTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object. This object is available in API version 51.0 and later.

