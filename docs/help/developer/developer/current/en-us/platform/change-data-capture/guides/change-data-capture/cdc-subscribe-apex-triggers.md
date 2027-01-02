---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fc066c1c383dce3dce9ecd4b41e107aa7de24313cbf37e1e601caf36936c010
title: Subscribe with Apex Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-subscribe-apex-triggers.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-apex-triggers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99785b3aeb7e062979025f64941565b61eb9d67faa87e52fcbef7b1e337606dd
products:
  - Salesforce Platform
---

# Subscribe with Apex Triggers

With Apex triggers, you can capture and process change events on the Lightning Platform. Change event triggers run asynchronously after the database transaction is completed. Perform resource-intensive business logic asynchronously in the change event trigger, and implement transaction-based logic in the Apex object trigger. By decoupling the processing of changes, change event triggers can help reduce transaction processing time.

-   **[Change Event Triggers](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-trigger-intro.md)**  


    Because change events are based on platform events, they share characteristics for subscription with Apex platform event triggers. Also, change event messages in triggers contain header and record fields, and some additional fields not present in JSON event messages.

-   **[Apex Trigger Quick Start](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-trigger-quick-start.md)**  


    Create an Apex trigger that captures change event messages.

-   **[Apex Trigger Example](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-trigger-example.md)**  


    This sample trigger demonstrates a common use for change event triggers and provides a more complex trigger example than the quick start.

-   **[Test Change Event Triggers](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-trigger-testing.md)**  


    Before you can package or deploy Apex change event triggers to production, you must provide Apex tests and sufficient code coverage.

-   **[Change Event Trigger Considerations](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-trigger-considerations.md)**  


    Keep these considerations in mind when working with change events in Apex triggers.

-   **[Obtain Apex Trigger Subscribers](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-get-trigger-subscribers.md)**  


    To get information about the triggers that are subscribed to change events, query the EventBusSubscriber standard object using SOQL. EventBusSubscriber contains information about Apex triggers but not CometD or Pub/Sub API subscribers.


