---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82768c1d15c423b7e8c8b170437c0c552053cb4f523d7c372331b954ec611ad1
title: Event and Event Bus Properties in Test Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-test-events.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-test-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a92608c8e91206f4cee45d940d0e5cefc5461977c010305a312440f724d3e000
products:
  - Salesforce Platform
---

# Event and Event Bus Properties in Test Context

In test context, event messages and the event bus have different properties. State information of events and subscribers is reset and isn’t persisted.

## Test Events and the Test Event Bus

When an Apex test publishes an event message, it’s published to a test event bus that is separate from the Salesforce event bus. In an Apex test, state information of events and subscribers is reset, as follows.

-   The event replay ID value is reset to 0 and starts from 1 for the first test event message.
-   Event state information in EventBusSubscriber is reset. The last processed replay ID (`EventBusSubscriber.Position`) and the last published replay ID (`EventBusSubscriber.Tip`) are reset to 0.
-   When test events are published and processed in subscribers, event state information is updated.
-   Subscriber status is reset to `Running` (`EventBusSubscriber.Status`).
-   You can query EventBusSubscriber to get event state. For example, the following SOQL query gets some information about all trigger subscribers to the Order_Event__e event.

    ```nolang
    SELECT Name, Position, Retries, LastError 
    FROM EventBusSubscriber 
    WHERE Topic='Order_Event__e' AND Type='ApexTrigger'
    
    ```


After an Apex test finishes executing, state information of events and subscribers reverts to the non-test values.

## Test Events and Limits

Event allocations don’t apply to test events, which have their own publishing limit of 500 event messages in a test method. If the number of event messages published from an Apex test context exceeds the limit, an error is returned with the `LIMIT_EXCEEDED` status code. The error is in the `SaveResult` that the `EventBus.publish` Apex method returns.

## Testing Event Subscribers

Use an Apex test to test publishing and subscribing to a platform event. When you publish an event message in an Apex test, event subscribers are notified and start execution, including:

-   Apex triggers
-   Processes (when using an Apex test class saved with API version 43.0 or later)
-   Flows (when using in an Apex test class saved with API version 43.0 or later)

Apex tests don't cause CometD-based or Pub/Sub API subscribers to run.

**See Also**  


-   [Event-Driven Software Architecture](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-intro-architecture.md)
-   [*Object Reference for the Salesforce Platform*: EventBusSubscriber](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventbussubscriber.htm)

