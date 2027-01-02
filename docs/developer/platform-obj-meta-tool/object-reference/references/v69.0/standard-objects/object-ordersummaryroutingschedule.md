---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dbd1faa27504bf9ab49829b607b6a43dfbbf0376ca54c752f2f3a5b1f6877d8
title: OrderSummaryRoutingSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-ordersummaryroutingschedule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummaryroutingschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0510e1a7c5b11d8743ff9dcc4edbd47666f95b8f95656a0a03e07b274e6dfa15
products:
  - Salesforce Platform
---
# OrderSummaryRoutingSchedule

Represents an attempt to route an order summary to one or more inventory locations for fulfillment. You can use it to schedule future attempts and to record completed attempts.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce license is enabled.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the order summary routing schedule.

### OrderDeliveryGroupSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** OrderDeliveryGroupSummary
- **Relationship type:** relationship
- **Refers to:** [OrderDeliveryGroupSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverygroupsummary.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** (Master-Detail) The order summary associated with the routing schedule.
- **Relationship name:** OrderSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### Reason

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** Reason for the routing attempt. You can customize this list.

The list has one default value:
- **Possible values:**
  - **Unknown** — Unknown

### ScheduleStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Identifies whether this routing attempt has already run or is scheduled to run.

Possible values are:

- ABANDONED
- COMPLETED
- SCHEDULED
- **Possible values:**
  - **ABANDONED** — ABANDONED
  - **COMPLETED** — COMPLETED
  - **SCHEDULED** — SCHEDULED

### ScheduledDatetime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** Identifies when this routing attempt was run or is scheduled to run. If the `ScheduleStatus` is ABANDONED or COMPLETED, then you can’t modify this value.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderSummaryRoutingScheduleOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [OrderSummaryRoutingScheduleShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

