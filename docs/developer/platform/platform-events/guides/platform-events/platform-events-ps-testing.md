---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf054f5f8df5cb634086091d017714961df9c52ae7c06b95b7cf70a0f729f5ac
title: Testing an Apex Trigger Configured with Parallel Subscriptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-ps-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bf08258dff774bf3e51f63a0a42e1792ac36d16890d193d58f653cffe7678f6
products:
  - Salesforce Platform
---

# Testing an Apex Trigger Configured with Parallel Subscriptions

You can test an Apex platform event trigger that’s configured with parallel subscriptions the same way that you test a regular Apex platform event trigger.

See [Testing Your Platform Event in Apex](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-event-apex-tests.md).

To verify that a trigger is configured for parallel subscriptions, run a query on EventBusSubscriber and select the `IsPartitioned` field. A value of `true` means that the trigger uses parallel subscriptions.

This example shows a sample query that gets all Apex trigger subscribers that are subscribed to the Order_Event__e platform event. The `IsPartitioned` field is one of the fields returned.

```nolang
SELECT ExternalId, Name, Position, Status, IsPartitioned FROM EventBusSubscriber 
WHERE Topic='Order_Event__e' AND Type='ApexTrigger'
```

Sample query result:

**ExternalID:** 01qZ70000008PWi

**Name:** MyOrderEventTrigger

**Position:** 179

**Status:** Running

**IsPartitioned:** true

See [EventBusSubscriber](https://developer.salesforce.com/docs/atlas.en-us.250.0.object_reference.meta/object_reference/sforce_api_objects_eventbussubscriber.htm) in the *Object Reference for the Salesforce Platform*.

