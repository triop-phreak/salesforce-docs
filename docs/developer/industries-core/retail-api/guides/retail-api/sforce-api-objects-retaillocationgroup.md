---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6867afa7f5e0adfb151bee63b64e25d4f553f54260bc624f0e7e5cb57262e437
title: RetailLocationGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-retaillocationgroup.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-retaillocationgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5f531b7038e412fb934a8d8fe00c8c24a8def8b88c67771c4fa89eea50c73d5
products:
  - Consumer Goods
---

# RetailLocationGroup

Group retail stores based on shared features, such as size, location, part of a retail chain. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: User-defined description of the store group.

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: User-defined name of the store group.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the retail store group record owner.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[RetailLocationGroupFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed are available for the object.
-   **[RetailLocationGroupHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.
-   **[RetailLocationGroupShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

