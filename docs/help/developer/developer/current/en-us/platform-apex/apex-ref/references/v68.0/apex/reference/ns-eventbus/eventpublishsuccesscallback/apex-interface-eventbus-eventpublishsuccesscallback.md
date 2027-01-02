---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebc3053ab5cf3cf2017a29aee4525479388cd79cfce1ba50a00f7cb4e251393b
title: EventPublishSuccessCallback Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-eventbus/eventpublishsuccesscallback/apex-interface-eventbus-eventpublishsuccesscallback.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-eventbus-eventpublishsuccesscallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3acf12ebf7321ae804a5769117fdf7e69d1cbb0f7da527de2d23741c01739632
products:
  - Salesforce Platform
---

# EventPublishSuccessCallback Interface

Implement this interface to track platform event messages that were published successfully. The `onSuccess()` method in this interface is called when the final result of the asynchronous publish operation becomes available.

## Namespace

[EventBus](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-eventbus.md)

## Usage

For more information, see [Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_callbacks.htm) in the *Platform Events Developer Guide*.

-   **[EventPublishSuccessCallback Methods](#eventpublishsuccesscallback-methods)**  

-   **[EventPublishSuccessCallback Example Implementation](#eventpublishsuccesscallback-example-implementation)**  


## EventPublishSuccessCallback Methods

The following are methods for `EventPublishSuccessCallback`.

-   **[onSuccess(result)](#onsuccessresult)**  


    The system invokes this method when the final result of `EventBus.publish` is available and the publishing of the platform event message succeeded.


### `onSuccess(result)`

The system invokes this method when the final result of `EventBus.publish` is available and the publishing of the platform event message succeeded.

#### Signature

`public void onSuccess(eventbus.SuccessResult result)`



#### Parameters

-   **_result_**:

    Type: [EventBus.SuccessResult](https://developer.salesforce.com/docs/platform/apex-ref/references/successresult/apex-interface-eventbus-successresult.md#successresult-interface)

    The final result of `EventBus.publish`.


#### Return Value

Type: void

## EventPublishSuccessCallback Example Implementation

For an example implementation and a test class, see [Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_callbacks.htm) in the *Platform Events Developer Guide*.

