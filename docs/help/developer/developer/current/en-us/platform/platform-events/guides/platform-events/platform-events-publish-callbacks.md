---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec6c729eb3f307c187c9bbd3f1d7e3faca6cb5c7f94385a52049b6475960e602
title: Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-publish-callbacks.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callbacks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d40a8f05d09cddc3c017dcdbd9529676c7178ff69cd944ad9e91af3b3f9cc9ba
products:
  - Salesforce Platform
---

# Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks

Get the final result of an `EventBus.publish` call through an Apex publish callback that you implement. Without the callback, you can get only the intermediate queueing result in `Database.SaveResult` of an `EventBus.publish` call, not the final result.

Event publishing is asynchronous, and the immediate result returned in `SaveResult` is the result of queuing the publish operation in Salesforce. Sometimes immediate errors are returned, for example, due to a missing required field in the event message. If no immediate errors are returned and when resources become available, the system carries out the queued publish call, and the final result is sent in an Apex publish callback.

**note:** Apex publish callbacks are available for high-volume platform events. Legacy standard-volume events aren’t supported.

**note:** To walk through the steps of creating and using Apex publish callbacks, see "Get Asynchronous Publish Results with Apex Publish Callbacks" in the [Platform Events Debugging](https://trailhead.salesforce.com/content/learn/modules/platform-events-debugging) Trailhead module.

-   **[Apex Publish Callback Class](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-class.md)**  


    An Apex publish callback contains the result of an asynchronous publish operation in Apex. After the publish operation completes and the final result is ready, the system returns a callback. You can implement one of these two interfaces: `EventBus.EventPublishFailureCallback` for failed publishes and `EventBus.EventPublishSuccessCallback` for successful publishes.

-   **[Callback Running User and Debug Logs](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-user.md)**  


    A publish callback runs under the Automated Process user. As a result, all records that are created in a callback have their system user fields, such as `CreatedById` and `OwnerId`, set to `Automated Process`.

-   **[Create an Event with an EventUuid Field](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-event-uuid.md)**  


    The `EventUuid` field uniquely identifies an event message and is used to match the events returned in the callback result with the events in the publish call. To have the system generate an `EventUuid` field value in each event object, use the `SObjectType.newSObject(recordTypeId, loadDefaults)` Apex method to create the event object.

-   **[Invoke the Publish Callback](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-invoke.md)**  


    To have the system invoke the callback when the final publish result is available, pass in an instance of the callback class as the second parameter in the `EventBus.publish` call.

-   **[Publish Callback Best Practices](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-practices.md)**  


    Keep in mind these best practices for publish callbacks when implementing this feature.

-   **[Example: Publish Callback Class That Creates Follow-Up Tasks for Failed Publishes](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-example-failure.md)**  


    This publish callback class creates a task when event publishing fails in the `onFailure` method. The inserted task includes the number of failed events and the event UUIDs.

-   **[Example: Publish Events with a Callback Instance](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-publish.md)**  


    To invoke the callback, perform an `EventBus.publish` call by passing it an instance of the `FailureCallback` class. You can publish one event or a batch of events with the callback.

-   **[Example: Publish Callback Class That Creates Follow-Up Tasks for Failed and Successful Publishes](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-example-success.md)**  


    This publish callback class is a modification of the previous example—it also implements the `EventBus.EventPublishSuccessCallback` interface and processes both success and failure cases. It creates a task when event publishing fails or succeeds. The inserted task includes the number of failed events and the event UUIDs.

-   **[Example: Publish Callback Class That Correlates Callback Results with Event Messages](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-example-correlate.md)**  


    This example callback class implementation shows how to retry publishing failed events. It’s based on a trigger on the Order object.

-   **[Test Apex Publish Callbacks](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-test.md)**  


    To test your Apex publish callback class, add an Apex test class. You must provide Apex tests before you can package or deploy an Apex class to production and meet code coverage requirements.

-   **[Apex Publish Callback Limits](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-limits.md)**  


    Keep in mind this limit for Apex publish callbacks.


