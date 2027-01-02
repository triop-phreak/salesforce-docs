---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 432bacf26dc43fe654e9808c6ffbb7fd7d6e27f50481d35d820e19a3ddc09a43
title: Customer Alerts Platform Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-customer-alerts-event.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d10298ff229bd905ab43a49c95cf502feef7990fc58953faef2144716f35941c
products:
  - Service Cloud Voice
---

# Customer Alerts Platform Event

The RealtimeAlertEvent platform event notifies subscribers about triggered alarms in your Amazon Connect instance.

This event is a standard Salesforce [platform event](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm) and can be accessed from the following endpoint: `/event/RealtimeAlertEvent`. You can handle this event from within Apex code, or by using a Salesforce flow. For example, you can create a flow that is triggered by the platform event and then posts a message to Chatter.

![Sample flow for customer alerts](https://developer.salesforce.com/media/voice-dev-guide/voice_customer_alerts_flow.png)

To learn more about this platform event and to view some sample code, see [RealtimeAlertEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_realtimealertevent.htm) in the Platform Events Developer Guide.

**See Also**  


-   [*Platform Events Developer Guide:* RealtimeAlertEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_realtimealertevent.htm)
-   [Customer Alerts Alarms](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-alarms.md)

