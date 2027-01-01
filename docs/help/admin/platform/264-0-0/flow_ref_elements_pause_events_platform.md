---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dac14f92e292cef55a59a904b74ef18bc76d0d14d07d66fe74b8705fdf06713
title: Platform Event Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_pause_events_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_pause_events_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23262713b9ad129f4a146faf4f3ad6312a4f877eb9322ff160b7421e44414563
description: Resume the flow interview when it receives a platform event message.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Platform Event Message

Resume the flow interview when it receives a platform event message.

Make sure to familiarize yourself with [Paused Flow Interview Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_pause.htm&release=264.0.0&type=5 "Before you design flows that contain one or more Wait elements, understand the behavior and guidelines.").

## Filter Platform Event Messages

If you leave the condition requirements set to **No Conditions**, the flow interview resumes when it receives any platform event message, regardless of field values. The fields are defined in the platform event definition.

## Store Output Values in Variables

When a platform event message resumes a flow, the message provides one output value. The output value includes the values for every field on the platform event message that resumed the flow. To use values from the message, store Platform Event Message in a record variable. Make sure that the record variable’s object matches the platform event.

For example, to reference Expected Delivery Date from a Vendor Response platform event, store Platform Event Message in the `{!vendorResponse}` record variable. Then reference `{!vendorResponse.Expected_Delivery_Date__c}` to get the specific field value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note To create a record variable to store values from the platform event message, you must have the Customize Application permission.

#### See Also

- [Define and Manage Platform Events](https://help.salesforce.com/s/articleView?id=platform.platform_events.htm&language=en_US)
- [Flow Resume Events](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_pause_events.htm&release=264.0.0&type=5 "Define the event to wait for if the wait conditions are met. When an event occurs, the flow resumes and takes the path associated with this wait configuration.")