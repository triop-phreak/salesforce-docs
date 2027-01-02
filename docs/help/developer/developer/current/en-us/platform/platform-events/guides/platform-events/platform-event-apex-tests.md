---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa63f66c86fa2c1a7f9567b7ec5138501d2a38da4b5b33c6ac7920e47f3dc923
title: Testing Your Platform Event in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-event-apex-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-event-apex-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4713bc759da10678ef548cb8d99612d62de7ef067bd32bb8ba12d356ec201b18
products:
  - Salesforce Platform
---

# Testing Your Platform Event in Apex

Add Apex tests to test platform event subscribers. Before you can package or deploy Apex code, including triggers, to production, it must have tests and sufficient code coverage. Add Apex tests to provide code coverage for your triggers.

-   **[Event and Event Bus Properties in Test Context](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-test-events.md)**  


    In test context, event messages and the event bus have different properties. State information of events and subscribers is reset and isn’t persisted.

-   **[Deliver Test Event Messages](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-test-deliver.md)**  


    Deliver test event messages after the `Test.stopTest()` statement. Alternatively, deliver test event messages at any time with the `Test.getEventBus().deliver()` method. Fail test event messages with the `Test.getEventBus().fail()` method.

-   **[Test Retried Event Messages](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-test-retry.md)**  


    An Apex trigger can retry processing of an event message by throwing `EventBus.RetryableException`. In API version 43.0 and later, you can test retried event messages by calling `Test.EventBus.deliver()` and inspecting `EventBusSubscriber` fields.


**See Also**  


-   [*Apex Developer Guide* : Testing and Code Coverage](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_code_coverage_intro.htm)

