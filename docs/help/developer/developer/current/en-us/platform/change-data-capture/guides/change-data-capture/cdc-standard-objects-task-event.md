---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dfc4f9a851123e8e5d02195e9669c5d80fff5d64a5941fb3612516d99bfd5b3
title: Change Events for Tasks and Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-task-event.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 778de0d33155403b11d234dc98d521935a27dd1cf2874c1c2e67ce135813a8f9
products:
  - Salesforce Platform
---

# Change Events for Tasks and Events

You can receive change events for single and recurring tasks and calendar events, including events with invitees.

-   **[Recurring Activities](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event-recurring.md)**  


    The activity series record is tracked in a single change event. Each occurrence in the series is tracked by an individual change event.

-   **[Event Invitees](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event-invitees.md)**  


    Change events are generated for event invitees in addition to the calendar event record. When a Salesforce user is invited to a calendar event, a child calendar event record is created for the invitee. A child calendar event is an Event record with the IsChild field set to true and OwnerId set to the invitee’s user ID.

-   **[Updating Recurring Calendar Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event-updating.md)**  


    If a critical change is made to a recurring calendar event, such as changing the recurrence pattern or the recurrence start date, the series is deleted and recreated.

-   **[Shared Activities and Parent Records for Tasks and Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event-shared.md)**  


    If Shared Activities is enabled, the relationships between a task and its parent records (for example, contacts and lead), which correspond to TaskRelation objects, are tracked through change events.


