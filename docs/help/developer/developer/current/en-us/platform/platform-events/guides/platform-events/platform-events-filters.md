---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17d8ea624647317154ede589a713f67e84cea35e9ed4a9aa5512c01bef23a671
title: Platform Event Filters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-filters.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b64499908b7844c1d87f7cad1645232296b973ffff27ce6b247ed4af1ae7c1ba
products:
  - Salesforce Platform
---

# Platform Event Filters

Using Tooling API or Metadata API, an administrator with the Customize Application permission can configure a complex filter expression that contains multiple fields.

The filter expression is associated with a custom channel and is included in a channel member. You can add one or more filter expressions via channel members to a custom channel. For more information about channels and their allocations, see [Group Platform Events into One Stream with a Custom Channel](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-custom-channels.md).

-   **[Filter Expression Format](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-expression-format.md)**  


    The filter expression format is based on SOQL and supports a subset of SOQL operators and field types. The filter expression can contain one or more field expressions, joined by a logical operator.

-   **[Field Considerations](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-considerations.md)**  


    Keep these considerations in mind for the fields in a filter expression.

-   **[Event Delivery Usage for Filtered Streams](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-filter-allocations.md)**  


    The event delivery allocation applies to the number of events delivered after the filter is applied and not before filtering. Because a filter can reduce the number of events delivered to a subscriber, using a filter helps lower a subscriber's usage of the event delivery allocation.


