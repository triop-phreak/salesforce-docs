---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6a79330595955b995b6bc0a1ec8b70685f13d7110b2d33dcfb7b9bef742eef1
title: ValTfrmGrp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-valtfrmgrp.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-valtfrmgrp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d19fad493a80b58ab53e3e23414169a8bf9d1d0c6cd11dde9596100daf9087e
products:
  - Revenue Cloud
---

# ValTfrmGrp

Represents a rule that determines how an order is broken into sub-orders with specific technical details that help in order fulfillment. The rule can be applied to a commercial or a technical product. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DestinationPrimitiveType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The data type of the output value.

Valid values are:

-   `Boolean`
-   `Currency`
-   `Date`
-   `Datetime`
-   `Number`
-   `Percent`—Picklist Value
-   `Text`

### IsDestinationEnumerated

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the output is a list of values (`true`) or not (`false`).

The default value is `false`.

### IsSourceEnumerated

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the input is from a list of values (`true`) or not (`false`).

The default value is `false`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the list mapping.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SourcePrimitiveType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The data type of the input value.

Valid values are:

-   `Boolean`
-   `Currency`
-   `Date`
-   `Datetime`
-   `Number`
-   `Percent`—Picklist Value
-   `Text`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The data mapping feature that uses this value transformation group.

Valid value is `DFOListMapping`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ValTfrmGrpShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

