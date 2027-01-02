---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d707da3fc69ed22a44d451119b669316a4a248b2a3eae237b968ef25e86b5070
title: QuoteLineRecipientPrice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-quotelinerecipientprice.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-quotelinerecipientprice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f96a92d37da34aaed198425af4e415045cfa9b8e3f1d475bc86deeed1f587d2e
products:
  - Energy and Utilities
---

# QuoteLineRecipientPrice

Each row represents site-specific pricing for a single quote line item within a multisite quote group. This object captures the unit price, consumption estimate, and total price for a quote line item. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EstimatedConsumption

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of units of the service estimated to be consumed at the service point.

### ExternalReference

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external reference identifier assigned to the record by an external system.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the quote line item recipient price.

### QuoteLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The quote line item associated with the record. This field is a relationship field.
-   **Relationship Name**: QuoteLineItem
-   **Relationship Type**: Master-detail
-   **Refers To**: QuoteLineItem (the master object)

### QuoteLineItemRecipientId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The quote line item recipient associated with the record. This field is a relationship field.
-   **Relationship Name**: QuoteLineItemRecipient
-   **Refers To**: QuoteLineItemRecipient

### TotalAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total price amount in the transaction currency for the site.

### UnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure for the service associated with the record. This field is a relationship field.
-   **Relationship Name**: UnitOfMeasure
-   **Refers To**: UnitOfMeasure

### UnitPriceAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The unit price amount in the transaction currency for the service consumption at the site.

