---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 969be2774763f5eaa14718c3084c2b25a163f6fa7ea9fee76d5aff2782a6f038
title: Platform Events for External Calendars
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/salesforce-scheduler-platform-events.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/salesforce-scheduler-platform-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6b193fcffed8c524c2b907e0bc75e9f7a0fd9d9292394ec8f0bebc556001570
products:
  - Scheduler
---

# Platform Events for External Calendars

Use the AppointmentSchedulingEvent to notify subscribers when an appointment schedule is added, updated, or deleted.

The following is the platform event object available within the Salesforce Scheduler platform.

## Platform Event Objects

-   [AppointmentSchedulingEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_appointmentschedulingevent.htm) — Notifies subscribers when an appointment schedule is added, updated, or deleted.
-   [AsgnRsrcApptSchdEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_asgnrsrcapptschdevent.htm) — Represents the assigned resources that are part of various platform events. This object is included in a streamed notification received on the channels for the parent platform events. You can’t subscribe to the AsgnRsrcApptSchdEvent channel directly.
-   [SvcApptSchdEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_svcapptschdevent.htm) — Represents the service appointment event. This object is included in a streamed notification received on the channels for the parent platform events. You can’t subscribe to the SvcApptSchdEvent channel directly.

**See Also**  


-   [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)

