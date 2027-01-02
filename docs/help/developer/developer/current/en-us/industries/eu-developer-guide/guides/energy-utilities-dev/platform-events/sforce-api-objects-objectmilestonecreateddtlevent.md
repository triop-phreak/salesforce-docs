---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d57dcaf8f45999a1ac00e1ccfdb4e73165c880708202971c5b20300bc950aec0
title: ObjectMilestoneCreatedDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/platform-events/sforce-api-objects-objectmilestonecreateddtlevent.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-objectmilestonecreateddtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f460f0da6b48ee971a7682167226db654f4de579f8c3c41479e2fc091b9ecf68
products:
  - Energy and Utilities
---

# ObjectMilestoneCreatedDtlEvent

Each row represents information that contains the object milestone created in object milestone created event object.  This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### ObjectMilestoneId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The object milestone that's associated with the record. This field is a relationship field.
-   **Relationship Name**: ObjectMilestone
-   **Refers To**: ObjectMilestone

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

