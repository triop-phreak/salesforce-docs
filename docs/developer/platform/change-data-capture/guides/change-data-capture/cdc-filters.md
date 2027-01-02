---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8827a477226a073aa1835a00aa194cbc6915f6a2d5c3faadf5a5047092fc692b
title: Change Event Filters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-filters.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 945cb75e2be4ca1e617f5245dd58308f2842e5d67c5c6ef14fa0b14450560c40
products:
  - Salesforce Platform
---

# Change Event Filters

Filter a stream of change events by adding a filter expression on a channel member. A filter expression can contain Salesforce entity fields and event header fields, which are part of ChangeEventHeader. A change data capture channel can have one or more channel members, and each channel member can have its own filter.

The filter can still be evaluated even if the subscriber has no view access to the fields in the filter expression. For more information, see field-level security in [Field Considerations](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-considerations.md).

## Auto-Enrichment of Filtered Fields

Each Salesforce entity field referenced in a filter expression is automatically enriched, which means that the change event message always contains the filtered field. Without enrichment, change events contain only new and changed fields of Salesforce records. With a filter and auto-enrichment, fields referenced in the filter expression are included in the change event message, provided that they’re not empty and the subscriber has view access to them. For more information about event enrichment, see [Enrich Change Events with Extra Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-enrich-intro.md).

## Change Event Header Fields

You can add ChangeEventHeader fields in a filter expression, except for fields that are arrays. For a list of header fields, see [ChangeEventHeader Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-event-fields-header.md).

The unsupported array fields are:

-   `recordIds`
-   `nulledfields`
-   `diffFields`
-   `changedFields`

ChangeEventHeader fields contain information about the change, such as the change type and the ID of the user who made the change. For example, you can use the `ChangeEventHeader.changeType` field in a filter expression to receive events only for record updates.

-   **[Filter Expression Format](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-expression-format.md)**  


    The filter expression format is based on SOQL and supports a subset of SOQL operators and field types. The filter expression can contain one or more field expressions, joined by a logical operator.

-   **[Field Considerations](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-considerations.md)**  


    Keep these considerations in mind for the fields in a filter expression.

-   **[Event Delivery Usage for Filtered Streams](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-event-allocations.md)**  


    The event delivery allocation applies to the number of events delivered after the filter is applied and not before filtering. Because a filter can reduce the number of events delivered to a subscriber, using a filter helps lower a subscriber's usage of the event delivery allocation.


