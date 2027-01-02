---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be2768ad473dce384f33d99c0a4f7fae02c747392b6903ccdb11628a7d8ed101
title: BusRegAuthTypeDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-busregauthtypedependency.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-busregauthtypedependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d514041d75dfedb0739bdbfe0ed25b407e36b85ad79336f41fa838c2724b0de7
products:
  - Public Sector
---

# BusRegAuthTypeDependency

Information related to the association of permit to permit dependency in a given business context.  This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`, `search()`

## Fields

### DependentBusRegAuthId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The regulatory authorization type that requires the parent regulatory authorization type.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the examination taken by the person.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this record.

### ParentBusRegAuthId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The regulatory authorization type that is a requirement for the child regulatory authorization type.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [BusRegAuthTypeDependencyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object. This object is available in API version 51.0 and later.

- [BusRegAuthTypeDependencyHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object. This object is available in API version 51.0 and later.

- [BusRegAuthTypeDependencyOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [BusRegAuthTypeDependencyShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

