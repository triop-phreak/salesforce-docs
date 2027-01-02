---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0545410e127fc7be4eec7e527bfb80bb0569be3a8361f46f25024f7256e3d36
title: Updating Recurring Calendar Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-task-event-updating.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event-updating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60251e729df5b987088d3ee4b8c217fe8be8460efd92c26d32c15577520aadc5
products:
  - Salesforce Platform
---

# Updating Recurring Calendar Events

If a critical change is made to a recurring calendar event, such as changing the recurrence pattern or the recurrence start date, the series is deleted and recreated.

If a recurring calendar event contains many invitees and many occurrences, a critical change can lead to many change events. For example, updating the recurrence start date of a calendar event with 100 occurrences and 100 invitees results in deleting and recreating 10,000 child Event records (100 records x 100 occurrences) and 10,000 EventRelation records. A high volume of changes in a single transaction could generate overflow events. For more information, see [Overflow Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events-overflow.md).

**See Also**  


-   [*Object Reference for Salesforce and Force.com*: EventRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventattendee.htm)

