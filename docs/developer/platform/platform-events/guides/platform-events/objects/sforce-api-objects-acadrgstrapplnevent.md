---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a91a01dda57c21d17ea36d40212c4af876dfae6a358336f4a80a3ba30a78ec71
title: AcadRgstrApplnEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-acadrgstrapplnevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-acadrgstrapplnevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78c8a19d12170841c45fa111fd86ce95a21c98df2fdbaf63725f017a43e6afc7
products:
  - Salesforce Platform
---

# AcadRgstrApplnEvent

Represents the resources required to apply an academic term registration timeline on an academic term enrollment. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### `BatchJob`

**Type:** string

**Properties:** Create

**Description:** The identifier of the batch job for the Academic Registration Timeline Eligibility Criteria Run Event.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

