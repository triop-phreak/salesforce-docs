---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7372bbae824b8b193ef6a9b9026d48b68167cbd9a2da24b57ae880d6ce8ab39
title: QuoteLineRateCardEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-quotelineratecardentry.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotelineratecardentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 654ec39c8f7611530f594ea97820061b94cde0c9fd7b50dd33c0e794823105b5
products:
  - Revenue Cloud
---

# QuoteLineRateCardEntry

Represents the catalog and negotiated rates of a usage resource associated with a quote line item that's used to charge overage consumption. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### IsChosenRate

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this rate is the chosen rate for the associated binding target and usage resource (`true`) or not (`false`). The default value is `false`. Available in API version 64.0 and later.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated number assigned to the quote line rate card entry record.

### NegotiatedRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The base negotiated rate used to charge overage consumption.

### QuoteLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent quote line item associated with the quote line rate card entry.

This field is a relationship field.

-   **Relationship Name**: QuoteLineItem
-   **Relationship Type**: Master-detail
-   **Refers To**: QuoteLineItem (the master object)

### RateCardEntryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The rate card entry containing catalog rates that's associated with the quote line rate card entry.

This field is a relationship field.

-   **Relationship Name**: RateCardEntry
-   **Refers To**: RateCardEntry

### RateCardId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The rate card associated with the quote line rate card entry.

This field is a relationship field.

-   **Relationship Name**: RateCard
-   **Refers To**: RateCard

### RateUnitOfMeasureId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The standard unit of measure containing the unit for the negotiated rate that's associated with the quote line rate card entry.

This field is a relationship field.

-   **Relationship Name**: RateUnitOfMeasure
-   **Refers To**: UnitOfMeasure

### UsageResourceId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The usage resource associated with the quote line rate card entry.

This field is a relationship field.

-   **Relationship Name**: UsageResource
-   **Refers To**: UsageResource

