---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb39a93cf68aafe0cb481f7f8cc009417d150014fefcfd5f684e08683b485a44
title: Create an Event with an EventUuid Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-publish-event-uuid.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-publish-event-uuid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad003f088919ee66f64f7716bc01ca919cbf6ddbafb3b2dee508bb0d3efef6fc
products:
  - Salesforce Platform
---

# Create an Event with an EventUuid Field

The `EventUuid` field uniquely identifies an event message and is used to match the events returned in the callback result with the events in the publish call. To have the system generate an `EventUuid` field value in each event object, use the `SObjectType.newSObject(recordTypeId, loadDefaults)` Apex method to create the event object.

```apex
Order_Event__e event = (Order_Event__e)Order_Event__e.sObjectType.newSObject(null, true);

// The EventUuid value is returned after object creation
System.debug('EventUuid: ' + event.EventUuid);

// Debug output
// EventUuid: 19bd382e-8964-43de-ac01-d5d82dd0bf78

```

**note:** If you aren’t interested in correlating the events in the publish call with the publish results, you don’t need the `EventUuid` value in the created event. In this case, you can create the event by using the event API name directly, which doesn’t include the `EventUuid` value in the event object. For example: `Order_Event__e event = new Order_Event__e();`.

