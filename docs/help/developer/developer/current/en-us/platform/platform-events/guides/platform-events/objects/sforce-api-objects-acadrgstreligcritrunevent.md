---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff649e81ae53516eead83e707e907e99abef17e6434b155350ddbe3ad04eb864
title: AcadRgstrEligCritRunEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-acadrgstreligcritrunevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-acadrgstreligcritrunevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a567b4572c9a7c4325b87a7fcffd5b3e67df8c5ae3c5525bc1ff558bdd6680a
products:
  - Salesforce Platform
---

# AcadRgstrEligCritRunEvent

Represents the resources required to run an eligibility criteria (expression set) calculation on an academic term enrollment for an academic term registration timeline. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### `AcademicTerm`

**Type:** string

**Properties:** Create

**Description:** The identifier of the academic term on which the eligibility criteria calculation is run.

### `AcademicTermRegstrnTimeline`

**Type:** string

**Properties:** Create

**Description:** The identifier of the Academic Term Registration Timeline for which the eligibility criteria calculation is run.

### `EligibilityCriteriaApiName`

**Type:** string

**Properties:** Create

**Description:** The developer name of the eligibility criteria (expression set) used to calculate the academic term registration timeline for students.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

