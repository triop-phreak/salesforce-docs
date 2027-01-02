---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e690925c2894fa6169469ff5e89fa451507deff53cc81633255345f45dbb14bc
title: PrvdManagedEventVldEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-prvdmanagedeventvldevent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-prvdmanagedeventvldevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1af6165a8f5ec90d17749f17dff5e9cdce9228e38f93bed975edc6d1e5eb2535
products:
  - Life Sciences
---

# PrvdManagedEventVldEvent

Represents an event that's generated when a provider-related managed event fails or breaches its validation limits. This triggers notifications to users to take prompt action to rectify the breach. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules

This object is available to users with the Life Sciences Commercial Admin permission set.

## Fields

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### MngEventId

-   **Type**: reference
-   **Properties**: Create, Nillable
-   **Description**: Represents the related managed event.

    This field is a relationship field.

-   **Relationship Name**: MngEvent
-   **Refers To**: MngEvent

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### ValidationMessage

-   **Type**: textarea
-   **Properties**: Create, Nillable
-   **Description**: Represents a string that contains the validation message displayed for the event.

### ValidationType

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: Represents the type of validation message that's displayed for the event.

