---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 773993a735fc76d4275172c66fcbd3588b9f1b121defc8628ff6a02a51fadc82
title: MngEventParticipantDiscrepancy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-mngeventparticipantdiscrepancy.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-mngeventparticipantdiscrepancy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 587367dcc3d1cfbe3b557194525924cc5997145a2d9bffbb6c509e32621bd5f3
products:
  - Life Sciences
---

# MngEventParticipantDiscrepancy

Captures the list of discrepancies that have been identified for participants when they don't meet the limits or restrictions on the event. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalInformation

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Refers to additional contextual information about the discrepancy.

### DiscrepancyReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. Represents the specific reason that caused the discrepancy.
- **Possible values**:

  - `ManagedEventContainsRestrictedProducts`—Managed Event Contains Restricted Products
  - `SubjectRecentlyHeardByAccount`—Subject Recently Heard By Account
  - `AccountUtilizationLimitReachedBlock`—Account Utilization Limit Reached: Block
  - `AccountUtilizationLimitReachedWarning`—Account Utilization Limit Reached: Warning
  - `MonetaryCapLimitReachedWarningAtUpdateOrRecalculation`—Monetary Cap Limit Reached: Warning at Update or Recalculation
  - `MonetaryCapLimitReachedBlock`—Monetary Cap Limit Reached: Block
  - `MonetaryCapLimitReachedWarningAtCreation`—Monetary Cap Limit Reached: Warning at Creation
  - `DuplicateReconciliation`—Duplicate Reconciliation

### MngEventId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Represents the managed event related to which a discrepancy was identified.

  This field is a relationship field.

- **Relationship Name**: MngEvent
- **Refers To**: MngEvent

### MngEventParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. Represents the participant for whom a discrepancy was identified.

  This field is a relationship field.

- **Relationship Name**: MngEventParticipant
- **Relationship Type**: Master-detail
- **Refers To**: MngEventParticipant (the master object)

### ShouldOverrideDiscrepancy

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the admin overrides the discrepancy flagged by the system.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [MngEventParticipantDiscrepancyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [MngEventParticipantDiscrepancyHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
