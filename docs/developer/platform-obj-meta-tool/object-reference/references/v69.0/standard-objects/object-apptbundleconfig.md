---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73be4493b38963ebbaa72d67b9105f1da38097eb105267e024c8fa0953210cee
title: ApptBundleConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apptbundleconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d7edea87599fe8cfb589433ac25b48d3e8d3dc782a32734109a8c46504f9f47
products:
  - Salesforce Platform
---

# ApptBundleConfig

Represents the general parameters that define the behavior of the bundle.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Bundling must be enabled in the Field Service Settings.
- The Field Service Admin, Field Service Bundle for Dispatcher, and Field Service Integration permission sets must be enabled.

## Fields

### AddToBundleStatuses

- **Type:** multipicklist
- **Properties:** Create, Defaulted on create, Filter, Nillable, Update
- **Description:** The statuses of service appointment that are allowed to be bundled.

The default value is None.
- **Possible values:**
  - **Accepted** — Accepted
  - **Canceled** — Canceled
  - **Cannot Complete** — Cannot Complete
  - **Completed** — Completed
  - **Dispatched** — Dispatched
  - **In Progress** — In Progress
  - **None** — None
  - **Rejected** — Rejected
  - **Scheduled** — Scheduled

### BundleStatusesToPropagate

- **Type:** multipicklist
- **Properties:** Create, Defaulted on create, Filter, Nillable, Update
- **Description:** The bundle statuses that when updated are inherited by the bundle members.

The default value is None.
- **Possible values:**
  - **Accepted** — Accepted
  - **Canceled** — Canceled
  - **Cannot Complete** — Cannot Complete
  - **Completed** — Completed
  - **Dispatched** — Dispatched
  - **In Progress** — In Progress
  - **None** — None
  - **Rejected** — Rejected
  - **Scheduled** — Scheduled

### CriteriaForAutoUnbundlingId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The criteria that causes a bundle service appointment to be unbundled.

This is a relationship field.
- **Relationship name:** CriteriaForAutoUnbundling
- **Relationship type:** relationship
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

### DoesAddTravelTime

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 57.0
- **Description:** If the bundle members aren’t in the same location, add travel time between them to the bundle’s duration according to their sort order. The default value is false.
- **Default value:** false

### DoesDeleteEmptyBundles

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 63.0
- **Description:** If the bundle has no remaining bundle members, the bundle is deleted.
- **Default value:** false

### EmptyBundleStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The status from the Canceled category that a bundle service appointment changes to if it has no remaining bundle members, but still appears in the appointment list.

Possible values are determined by the org’s statuses.

The default value is None.

### MemberStatusesNotToPropagate

- **Type:** multipicklist
- **Properties:** Create, Defaulted on create, Filter, Nillable, Update
- **Description:** The bundle member statuses that aren’t overridden when the bundle's status is updated.

The default value is None.
- **Possible values:**
  - **Accepted** — Accepted
  - **Canceled** — Canceled
  - **Cannot Complete** — Cannot Complete
  - **Completed** — Completed
  - **Dispatched** — Dispatched
  - **In Progress** — In Progress
  - **None** — None
  - **Rejected** — Rejected
  - **Scheduled** — Scheduled

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Appointment Bundle Config.

### RemoveFromBundleStatuses

- **Type:** multipicklist
- **Properties:** Create, Defaulted on create, Filter, Nillable, Update
- **Description:** The statuses of service appointments that are allowed to be removed from a bundle.

The default value is None.
- **Possible values:**
  - **Accepted** — Accepted
  - **Canceled** — Canceled
  - **Cannot Complete** — Cannot Complete
  - **Completed** — Completed
  - **Dispatched** — Dispatched
  - **In Progress** — In Progress
  - **None** — None
  - **Rejected** — Rejected
  - **Scheduled** — Scheduled

### StatusOnRemovalFromBundle

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The status that a service appointment is given when it’s removed from a bundle.

The default value is None.
- **Possible values:**
  - **Accepted** — Accepted
  - **Canceled** — Canceled
  - **Cannot Complete** — Cannot Complete
  - **Completed** — Completed
  - **Dispatched** — Dispatched
  - **In Progress** — In Progress
  - **None** — None
  - **Rejected** — Rejected
  - **Scheduled** — Scheduled

### StatusesNotToUpdateOnUnbundle

- **Type:** multipicklist
- **Properties:** Create, Defaulted on create, Filter, Nillable, Update
- **Description:** The statuses that aren’t updated when a bundle is unbundled.

The default value is None.
- **Possible values:**
  - **Accepted** — Accepted
  - **Canceled** — Canceled
  - **Cannot Complete** — Cannot Complete
  - **Completed** — Completed
  - **Dispatched** — Dispatched
  - **In Progress** — In Progress
  - **None** — None
  - **Rejected** — Rejected
  - **Scheduled** — Scheduled

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApptBundleConfigHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ApptBundleConfigFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

