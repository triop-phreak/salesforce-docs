---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5c059f73331a50ffe311a15ddc69865f5a2b8fade240be0aa1d4609d1e5352e
title: ObjectMilestoneCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/platform-events/sforce-api-objects-objectmilestonecreatedevent.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-objectmilestonecreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c014dd7c1597341532493c54b98999a7c7ec3e4a1d1dec209bcd2438703a0215
products:
  - Energy and Utilities
---

# ObjectMilestoneCreatedEvent

Each row represents information that contains collection of object milestone created details event records for object milestone. Use this event to iterate the list to react per milestone for subscribers.  This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### MilestoneParentId

-   **Type**: reference
-   **Properties**: Create, Nillable
-   **Description**: The ID of the parent object type for object milestone that's associated with the record. This field is a relationship field.
-   **Relationship Name**: MilestoneParent
-   **Refers To**: IndividualApplication

### ObjectMilestoneDetails

-   **Type**: complexvalue
-   **Properties**: Create, Nillable
-   **Description**: The details of the object milestone that's created for the event.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### SlaProcessId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The SLA process that's associated with the record. This field is a relationship field.
-   **Relationship Name**: SlaProcess
-   **Refers To**: SlaProcess

