---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27ab2c1a8088bc1ae178c2f3793e444fcbf3966028b96ead92dfec2f4da23227
title: Invoke the Publish Callback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-publish-callback-invoke.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-callback-invoke.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4f83dd9c0fcaa9e89f27e137a56b9245546e66fb81520962eb5de84d628bbf9
products:
  - Salesforce Platform
---

# Invoke the Publish Callback

To have the system invoke the callback when the final publish result is available, pass in an instance of the callback class as the second parameter in the `EventBus.publish` call.

First, create an instance of the callback class. For example, we use the `FailureCallback` class that we implemented earlier.

```apex
FailureCallback cb = new FailureCallback();
```

This publish call publishes a list of events and passes in a callback instance.

```apex
List<Database.SaveResult> results = EventBus.publish(eventList, cb);
```

This publish call publishes one event and passes in a callback instance.

```apex
Database.SaveResult sr = EventBus.publish(myEvent, cb);
```

## Callback Status Code

When you publish an event with a callback instance of `EventBus.EventPublishFailureCallback` or `EventBus.EventPublishSuccessCallback` and the publish call is successful, the returned `Database.SaveResult` contains a status code of `OPERATION_WITH_CALLBACK_ENQUEUED` in the `StatusCode` field of `Database.Error`. Also, the event universally unique identifier (UUID) is returned in the `Message` field.

```apex
Database.SaveResult[getErrors=(
  Database.Error[
  getFields=();
  getMessage=d473406e-0922-432a-9088-b8c95ef8b548;
  getStatusCode=OPERATION_WITH_CALLBACK_ENQUEUED;]
  );
  getId=e02xx0000000001AAA;
  isSuccess=true;]
 
```

If the Apex publish callbacks feature is disabled in your Salesforce org, the `EventBus.publish` calls that use callbacks still execute but don’t invoke the callbacks. Also, the returned status code is `OPERATION_ENQUEUED`.

