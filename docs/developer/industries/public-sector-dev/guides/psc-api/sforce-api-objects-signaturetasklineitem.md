---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ce9b0ca921e18bb5622c86b16d379603b598bff1ebd24c36dec9a8747fff6e2
title: SignatureTaskLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-signaturetasklineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-signaturetasklineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98192310a1c6c99a19e862c68e8efc9cdeed6ce88743b55e2e39a06509aa5634
products:
  - Public Sector
---

# SignatureTaskLineItem

Represents a junction between a signature task and a digital signature captured in a visit.  This object is available in API version 50.0 and later.



## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DigitalSignatureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the digital signature collected in a visit.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the signature task line item.

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Assessment task or signature task associated with this line item.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [SignatureTaskLineItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object.

- [SignatureTaskLineItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

