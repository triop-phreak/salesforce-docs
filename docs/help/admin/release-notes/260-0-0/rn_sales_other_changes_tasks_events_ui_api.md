---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75054a2d154328acad1b7cb910b781d988f217c6c9edfd29a84714f126cbd131
title: Update Tasks and Events in Lightning Web Components with the User Interface API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_other_changes_tasks_events_ui_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_other_changes_tasks_events_ui_api.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c017663497bc4fbba15b59a0682cc8b5cfd7e0a610b227760fabcc2c08835b1
description: Bring activities into your custom Lightning Web Components (LWC) by leveraging the User Interface API’s support for Task and Event objects. Now, instead of manually coding layouts, security settings, and other metadata from scratch, quickly build a custom LWC that automatically syncs with your existing configurations. With User Interface API support for Task and Event objects, you can also include activities in screen flow record fields.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Update Tasks and Events in Lightning Web Components with the User Interface API

Bring activities into your custom Lightning Web Components (LWC) by leveraging the User Interface API’s support for Task and Event objects. Now, instead of manually coding layouts, security settings, and other metadata from scratch, quickly build a custom LWC that automatically syncs with your existing configurations. With User Interface API support for Task and Event objects, you can also include activities in screen flow record fields.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions and in Professional Edition with API access enabled.

**Why:** We delivered this feature due to your idea on IdeaExchange. Although the Task and Event objects have full support within screen flows, these objects aren’t yet available for Dynamic Forms, list views, or standard flows. And, the `IsRecurringSet` and `IsReminderSet` fields on the Task object aren’t supported in the User Interface API.

**When:** This feature was rolled out to customer sandboxes in February 2026. The rollout to production begins on April 13, 2026 and is expected to be completed by mid-May, 2026.

#### See Also

- [_Idea Exchange:_ Support Task and Event Objects in UI API with LWC](https://ideas.salesforce.com/s/idea/a0B8W00000GdXHsUAN/support-task-and-event-objects-in-ui-api-with-lwc)
- [_User Interface API Developer Guide:_ Get Started with User Interface API](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started.htm)