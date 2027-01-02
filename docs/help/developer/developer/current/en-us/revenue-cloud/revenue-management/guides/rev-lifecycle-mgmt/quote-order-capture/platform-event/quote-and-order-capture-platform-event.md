---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9441d9bc58d1032e9fcd92cdcfab01cd08e34738dd07cb722a8b736b694734a3
title: Transaction Management Platform Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/platform-event/quote-and-order-capture-platform-event.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-platform-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3f5faf72157b5b9ce250dff73d0e4360eae344bbc4ca60bebf36228a7de54ba
products:
  - Revenue Cloud
---

# Transaction Management Platform Event

Use the QuoteSaveEvent event to notify subscribers after saving of a quote is processed.

|Required Editions|
|-----------------|
|Available in: Lightning Experience|
|Available in all Salesforce orgs where the admin settings for products related to the use case are enabled. The Salesforce org must have a Revenue Management or Subscription Management license.|

These events are documented in the [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm).

-   [CreateAssetOrderEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_createassetorderevent.htm)
-   [CreateAssetOrderDtlEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_createassetorderdtlevent.htm)
-   [PlaceOrderCompletedEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_placeordercompletedevent.htm)
-   [QuoteToOrderCompletedEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_quotetoordercompletedevent.htm)

-   **[QuoteSaveEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotesaveevent.md)**  


    Notifies subscribers that the process started by the Place Quote or Place Sales Transaction API request is complete. If the process is successful, use this event to learn about the updated quote. If the request isn't successful, use this event to learn about the errors and how to fix them. This object is available in API version 60.0 and later.


