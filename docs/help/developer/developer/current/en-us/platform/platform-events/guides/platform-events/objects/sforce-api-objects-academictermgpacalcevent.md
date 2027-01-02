---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8915c0c0f05a7dad77a1dbe59d4931ae1d698df551ea1e3cbc9519307f4e5a67
title: AcademicTermGpaCalcEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-academictermgpacalcevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-academictermgpacalcevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b5ac529d5661fef3d2d013d42c6c0403d4c61bc16749aea1adce36735350bb8
products:
  - Salesforce Platform
---

# AcademicTermGpaCalcEvent

Represents the resources required for the execution of the academic term GPA calculation policy rule. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### `AcademicTerm`

**Type:** string

**Properties:** Create

**Description:** Represents the resources required for the execution of the academic term GPA calculation policy rule.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `PolicyRuleApiName`

**Type:** string

**Properties:** Create

**Description:** The developer name of the policy rule used to calculate the academic term grade point average.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

