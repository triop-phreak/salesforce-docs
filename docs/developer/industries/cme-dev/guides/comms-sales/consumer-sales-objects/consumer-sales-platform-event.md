---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a52e7457c561681b688debb2898299182d2c5a417c90420111c6dece84039a5c
title: Platform Event Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/consumer-sales-objects/consumer-sales-platform-event.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/consumer-sales-platform-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57bf94a9596e4c7be5d4a34135d4a0283ffe53dbd3aaedc095f58071c4084b28
products:
  - Industry Solutions
---

# Platform Event Objects

CME Clouds publish standard platform events in response to an action that occurred in the org or to report errors. You can subscribe to a standard platform event using the subscription mechanism that the event supports.

-   **[CartToOrderCompletedEvent](https://developer.salesforce.com/docs/industries/cme-dev/guide/platform-event-object/sforce-api-objects-carttoordercompletedevent.md)**  


    Each row represents information that notifies subscribers when the `/actions/standard/createOrderFromCart` REST request is complete. If the request is successful, use this event to learn about the Order record. If the request isn’t successful, use this event to learn about the errors associated with the request. This object is available in API version 66.0 and later.


