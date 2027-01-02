---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b9a14954b0f1a7ac4316b0c8813123cd84ab0f3ee41e11d3f724b926f048a69
title: Shared Activities and Parent Records for Tasks and Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-task-event-shared.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event-shared.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e5683acb21d86279f68d1d37da4485ba0432d92e6a062136f5f9387edc3d6e4
products:
  - Salesforce Platform
---

# Shared Activities and Parent Records for Tasks and Events

If Shared Activities is enabled, the relationships between a task and its parent records (for example, contacts and lead), which correspond to TaskRelation objects, are tracked through change events.

Similarly, the relationships between a calendar event and its parent records, which correspond to EventRelation objects, are tracked. You can receive change events for task relationships on the `/data/TaskRelationChangeEvent` channel, and for event relationships on the `/data/EventRelationChangeEvent` channel.

When Shared Activities is not enabled, EventRelation objects associate a calendar event with invitees only.

**See Also**  


-   [*Salesforce Help*: Enable Shared Activities](https://help.salesforce.com/articleView?id=activities_enable_shared_activities.htm&type=5)
-   [*Object Reference for Salesforce and Force.com*: EventRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventattendee.htm)
-   [*Object Reference for Salesforce and Force.com*: TaskRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taskrelation.htm)

