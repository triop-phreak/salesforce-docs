---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9566b99129bde875978c4d200849154f90f0dc9774ecd9817fc60e9b99323db0
title: Pricebook2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-hc-pricebook2.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-hc-pricebook2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b2d2b30d0f5a476b5941e66b7295116c0a86e44e866a4cfd98dc1c3ab90ddfc
products:
  - Life Sciences
---

# Pricebook2

Represents a price book that contains the list of products that your org sells.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text description of the price book.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the price book is active (`true`) or not (`false`). Inactive price books are hidden in many areas in the user interface. You can change this field’s value as often as necessary. Label is **Active**.

### IsArchived

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the price book has been archived (true) or not (false). This field is read only.

### IsDeleted

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter
-   **Description**: Indicates whether the price book has been moved to the Recycle Bin (`true`) or not (`false`). Label is **Deleted**.

### IsStandard

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the price book is the standard price book for the org (`true`) or not (`false`). Every org has one standard price book—all other price books are custom price books.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Name of this object. This field is read-only for the standard price book. Label is **Price Book Name**.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [Pricebook2History](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

