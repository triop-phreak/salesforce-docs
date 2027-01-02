---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a727cced25037eafa4d4daca113ae8f7b45224030ccd602bfd14532fb9163774
title: EventBus Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-eventbus/apex-namespace-eventbus.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-eventbus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b721f4338704143c67f158e9481aac7e4a5f7c40d30a1b8ba04bb7f760213293
products:
  - Salesforce Platform
---

# EventBus Namespace

The `EventBus` namespace provides classes and methods for platform events and Change Data Capture events.

The following are the classes in the `EventBus` namespace.

-   **[ChangeEventHeader Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/changeeventheader/apex-class-eventbus-changeeventheader.md#changeeventheader-class)**  


    Contains header fields of Change Data Capture events.

-   **[EventPublishFailureCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/eventpublishfailurecallback/apex-interface-eventbus-eventpublishfailurecallback.md#eventpublishfailurecallback-interface)**  


    Implement this interface to track platform event messages that failed to publish. The `onFailure()` method in this interface is called when the final result of the asynchronous publish operation becomes available.

-   **[EventPublishSuccessCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/eventpublishsuccesscallback/apex-interface-eventbus-eventpublishsuccesscallback.md#eventpublishsuccesscallback-interface)**  


    Implement this interface to track platform event messages that were published successfully. The `onSuccess()` method in this interface is called when the final result of the asynchronous publish operation becomes available.

-   **[FailureResult Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/failureresult/apex-interface-eventbus-failureresult.md#failureresult-interface)**  


    Contains the result of an Apex publish callback when the event publishing failed. This interface is used as a parameter in the `onFailure` method of the `EventPublishFailureCallback` interface.

-   **[SuccessResult Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/successresult/apex-interface-eventbus-successresult.md#successresult-interface)**  


    Contains the result of an Apex publish callback when the event publishing succeeded. This interface is used as a parameter in the `onSuccess` method of the `EventPublishSuccessCallback` interface.

-   **[TestBroker Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/testbroker/apex-class-eventbus-testbroker.md#testbroker-class)**  


    Contains methods that simulate the successful delivery or failed publishing of platform event or change event messages in an Apex test.

-   **[TriggerContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/triggercontext/apex-class-eventbus-triggercontext.md#triggercontext-class)**  


    Provides information about the platform event or change event trigger that’s currently executing, such as how many times the trigger was retried due to the `EventBus.RetryableException`. Also, provides a method to resume trigger executions.


**See Also**  


-   [*Platform Events Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)

