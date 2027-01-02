---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8f96c49604fdb4e41ab7beb3c8b834c30fa7ac036925b2d8b2ca27ec1c48d2c
title: ActionableOrchSourceEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-actionableorchsourceevent.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-actionableorchsourceevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 461253c8906de8189a1572c61a0c76527d947c0591fbe05cb6af31a783dbb075
products:
  - Automotive
---

# ActionableOrchSourceEvent

Represents information about an event on which actions are taken by the orchestration process. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### `AdditionalCriteria`

-   **Type**: textarea
-   **Properties**: Create, Nillable
-   **Description**: The additional criteria that customers want to share about an actionable event.

### `Category`

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The category of the actionable event.

### `EventData`

-   **Type**: textarea
-   **Properties**: Create, Nillable
-   **Description**: The data about an actionable event, such as the faults, signals, or other input details.

### `EventUuid`

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universal unique identifier (UUID) that identifies a platform event message. This field is available in API version 62.0 and later.

### `ReplayId`

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `SourceSystemIdentifier`

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The unique identifier of an event in the source system where the event originates.

### `Subtype`

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The subtype of the actionable event.

### `Type`

-   **Type**: string
-   **Properties**: Create
-   **Description**: The type of the actionable event.

