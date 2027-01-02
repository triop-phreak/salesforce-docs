---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f4887cb1f25d4d92e59c06a5d3031063d0960f6ed0cae18a578780b89658c73
title: AgentQltyEvalEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-agentqltyevalevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-agentqltyevalevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 706881d5afe317f0d2f20d94c36ee26808f6af184681559b75fc14bc9f597d41
products:
  - Salesforce Platform
---

# AgentQltyEvalEvent

Notifies subscribers of quality evaluations for agents that occur during voice calls, messaging sessions, and case interactions. This object is available in API version 68.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

To access this object, you must be assigned QualityManagementEnabled org perm.

## Fields

### `AgentId`

**Type:** reference

**Description:** User ID of the agent quality evaluation event. This field is a relationship field.

**Relationship Name:** Agent

**Refers To:** User

### `AssessmentId`

**Type:** reference

**Description:** Assessment ID of the quality evaluation event for the agent. This field is a relationship field.

**Relationship Name:** Assessment

**Refers To:** Assessment

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies the agent quality evaluation event.

### `InteractionId`

**Type:** reference

**Properties:** Nillable

**Description:** Interaction ID of the agent quality evaluation event. This field is a polymorphic relationship field.

**Relationship Name:** Interaction

**Refers To:** Case, MessagingSession, VoiceCall

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `Type`

**Type:** picklist

**Properties:** Restricted picklist

**Description:** Type of the Platform event that triggered the quality evaluation for the agent.

