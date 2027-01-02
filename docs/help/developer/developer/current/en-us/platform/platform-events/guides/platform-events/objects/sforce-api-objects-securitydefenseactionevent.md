---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a546d01438389b16179f55d6bc4ac334075ff809a96c7590d729e22252262d42
title: SecurityDefenseActionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-securitydefenseactionevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-securitydefenseactionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89eef685ba22c93c86b56073f1ec35dba834a11bb8064e20523e0642bd92628d
products:
  - Salesforce Platform
---

# SecurityDefenseActionEvent

Tracks events when an automated containment action runs in response to a security anomaly. This object is available in API version 69.0 and later.

## Supported Calls

`describeSObjects()`

## Fields

### `ActionName`

**Type:** string

**Properties:** Nillable

**Description:** The name of the action.

### `DetectedAt`

**Type:** string

**Properties:** Nillable

**Description:** When the event was originally detected.

### `EntityIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The unique identifier for each record.

### `EventIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID of the event, which is shared with the corresponding storage object.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `ExecutedAt`

**Type:** string

**Properties:** Nillable

**Description:** When the action was executed.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `Status`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** A picklist of values that indicate the event status.
