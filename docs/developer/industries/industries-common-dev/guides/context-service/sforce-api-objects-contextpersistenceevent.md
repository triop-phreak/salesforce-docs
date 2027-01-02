---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 072a95829478e222ae5faced5e036b22fa06b031761472c25baa7ae1aacd927e
title: ContextPersistenceEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/sforce-api-objects-contextpersistenceevent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-contextpersistenceevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83b8d200efb7b920e4d78832953cb4baca05bafaef59f1655483f8bf3c074949
products:
  - Industry Solutions
---

# ContextPersistenceEvent

Notifies subscribers when the Context Persistence event, initiated by the Context Persistence API has completed its execution. This event is designed to inform customers/clients about the success or failure of their Context Persistence request. This object is available in API version 59.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

| Subscriber             | Supported? |
| ---------------------- | ---------- |
| Apex Triggers          | Yes        |
| Flows                  | Yes        |
| Processes              | Yes        |
| Streaming API (CometD) | Yes        |

## Streaming API Subscription Channel

`/event/ContextPersistenceEvent`

## Special Access Rules

The ContextPersistenceEvent is available when IndustriesContextService Org permission is enabled.

## Fields

### Correlation Id

- **Type**: string
- **Properties**: Nillable
- **Description**: The unique identifier of the parent request that this request belongs to.

### EventUuid

- **Type**: string
- **Properties**: Create
- **Description**: Required. A universally unique identifier (UUID) that identifies a platform event message.

### HasErrors

- **Type**: boolean
- **Properties**: Nillable
- **Description**: Indicates whether the context persistence service is a failure (`true`) or a success (`false`).

### ReplayId

- **Type**: string
- **Properties**: Nillable
- **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### Request Identifier

- **Type**: string
- **Properties**: Nillable
- **Description**: The identifier of asynchronous or synchronous request associated with the event.
