---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 894f521a23b5ba21a0e2568efd2bd18d65c8b8e6c0446b340487dab696058ff7
title: CodeSetBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-codesetbundle.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-r4-api-objects-codesetbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27ed21ef29f2a228a2144bcec3d6f545d6f1222a750d656dea82ba51a980b19c
products:
  - Life Sciences
---

# CodeSetBundle

Represents a group of code sets across multiple systems and versions. All of these code sets refer to the same conceptual entity. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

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

## Usage

The different code sets that represent the same conceptual entity are referenced using the different `CodeSetId` fields, and then given a unique `CodeSetBundleKey`. This object can’t have more than one record referencing the same group of code sets. Though the industry defines code set bundles as supporting infinite references to code sets, the Salesforce implementation supports a maximum of fifteen code set references in a bundle.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CodeSetBundleChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-change-event.md) (API version 59.0)

    - : Change events are available for the object.

