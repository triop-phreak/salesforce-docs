---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5fca2f46d10271d1c4a15bc53027262acd56735cd42e6eadbf7d97533d71689
title: TestBroker Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-eventbus/testbroker/apex-class-eventbus-testbroker.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-eventbus-testbroker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e87de756c0e20ad50c67a8e96fb8110aff21aba5224c29472793cd259a7d415c
products:
  - Salesforce Platform
---

# TestBroker Class

Contains methods that simulate the successful delivery or failed publishing of platform event or change event messages in an Apex test.

## Namespace

[EventBus](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-eventbus.md)

-   **[TestBroker Methods](#testbroker-methods)**  


## TestBroker Methods

The following are methods for `TestBroker`.

-   **[deliver()](#deliver)**  


    Delivers platform event messages to the test event bus. Use this method to deliver test event messages multiple times and verify that event subscribers have processed the test events each step of the way.

-   **[fail()](#fail)**  


    Causes the publishing of platform event messages to fail in the test event bus. Use this method to test Apex publish callbacks.


### deliver()

Delivers platform event messages to the test event bus. Use this method to deliver test event messages multiple times and verify that event subscribers have processed the test events each step of the way.

#### Signature

`public void deliver()`



#### Return Value

Type: void

#### Usage

Enclose `Test.getEventBus().deliver()` within the `Test.startTest()` and `Test.stopTest()` statement block.


```apex
Test.startTest();
// Create test events
// ...
// Publish test events with EventBus.publish()
// ...
// Deliver test events
Test.getEventBus().deliver();
// Perform validation 
// ...
Test.stopTest();

```

**See Also**  


-   [*Platform Events Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)

### `fail()`

Causes the publishing of platform event messages to fail in the test event bus. Use this method to test Apex publish callbacks.

#### Signature

`public void fail()`



#### Return Value

Type: void

#### Usage


```apex
// Create test events
// ...
// Publish test events with EventBus.publish()
// ...
// Fail publishing of test events
Test.getEventBus().fail();
// Perform validation 
// ...


```

For more information, see \<link>Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks\<link/> in the *Platform Events Developer Guide*.

