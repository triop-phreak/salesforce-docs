---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54553d209f744f70a0d962002b0b8518acb65e54819437be62dd36d66565fdd0
title: EventPublishFailureCallback Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-eventbus/eventpublishfailurecallback/apex-interface-eventbus-eventpublishfailurecallback.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-eventbus-eventpublishfailurecallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7cbae6f0293c09b89832261311e785493a97e1e4770127a6d632e9a4c45e3fa
products:
  - Salesforce Platform
---

# EventPublishFailureCallback Interface

Implement this interface to track platform event messages that failed to publish. The `onFailure()` method in this interface is called when the final result of the asynchronous publish operation becomes available.

## Namespace

[EventBus](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-eventbus.md)

## Usage

For more information, see [Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_callbacks.htm) in the *Platform Events Developer Guide*.

-   **[EventPublishFailureCallback Methods](#eventpublishfailurecallback-methods)**  

-   **[EventPublishFailureCallback Example Implementation](#eventpublishfailurecallback-example-implementation)**  


## EventPublishFailureCallback Methods

The following are methods for `EventPublishFailureCallback`.

-   **[onFailure(result)](#onfailureresult)**  


    The system invokes this method when the final result of `EventBus.publish` is available and the publishing of the platform event message failed.


### `onFailure(result)`

The system invokes this method when the final result of `EventBus.publish` is available and the publishing of the platform event message failed.

#### Signature

`public void onFailure(eventbus.FailureResult result)`



#### Parameters

-   **_result_**:

    Type: [EventBus.FailureResult](https://developer.salesforce.com/docs/platform/apex-ref/references/failureresult/apex-interface-eventbus-failureresult.md#failureresult-interface)

    The final result of `EventBus.publish`.


#### Return Value

Type: void

## EventPublishFailureCallback Example Implementation

For an example implementation and a test class, see [Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_callbacks.htm) in the *Platform Events Developer Guide*.

