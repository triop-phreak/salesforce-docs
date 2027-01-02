---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a8d3ea6794226b443cc2252dde92202fcae1a0feaa3ff300436dc52e0e89692
title: CodeSetBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-codesetbundle.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-codesetbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: befbb524a5ab14e826651c4a9b57bac3fdbd5cf8223cc8310079df50d8eb7b8a
products:
  - Public Sector
---

# CodeSetBundle

Represents a group of code sets across multiple systems and versions. All of these code sets refer to the same conceptual entity. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Provider Management or care plans are enabled in your org.

To access the object, you need one of these permission sets or permission set licenses.

-   Care Plans Access permission set or the Care Plans permission set license
-   Provider Management Access permission set or the Provider Management permission set license

Partner users need the Provider Management for Partner permission set or permission set license.

## Fields

### CodeSet10Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet11Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet12Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet13Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet14Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet15Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet1Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet3Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet4Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet5Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet6Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet7Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet8Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet9Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A code set that represents the conceptual entity represented by the code set bundle.

### CodeSetBundleKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: A unique key that represents the concept referenced by the bundled code sets. This value is unique, but not case sensitive.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The last date that the record was referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The last date that the record was viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of a conceptual entity referenced by the different code sets grouped together in the bundle.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: References the user who owns the code set bundle record.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of the code set bundle. This field can be used to group together code set bundles of similar types. Add values to this picklist as needed for your business functions.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CodeSetBundleChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 59.0)

    - : Change events are available for the object.

- [CodeSetBundleFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CodeSetBundleHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CodeSetBundleShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

