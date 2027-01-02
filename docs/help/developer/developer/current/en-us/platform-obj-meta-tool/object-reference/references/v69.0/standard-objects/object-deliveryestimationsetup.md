---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99de3d76edd9c67eef79996e9c1215f47022e44970d19a415e222fa0b3736c3a
title: DeliveryEstimationSetup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-deliveryestimationsetup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-deliveryestimationsetup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aec85b9b43ba6fd0f3e594e7d0536b8293cdfe6de06289786f96258388ea4df
products:
  - Salesforce Platform
---

# DeliveryEstimationSetup

Shows the configuration options for the commerce delivery service offered through a web store or sales channel. Includes settings such as delivery location group, channel, fulfillment types, and default fulfillment time.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The DeliveryEstimationSetup object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### ChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID for the web store or sales channel associated with the delivery estimation configuration.
- **Relationship name:** Channel
- **Relationship type:** polymorphic
- **Refers to:** [SalesChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-saleschannel.html), [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

### DefaultBusinessHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID for the default business hours.

This is a relationship field.
- **Relationship name:** DefaultBusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### DefaultPickupTime

- **Type:** time
- **Properties:** Create, Filter, Sort, Update
- **Description:** Default pickup time.

### DefaultProcessingTime

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Default processing time.

### DefaultProcessingTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Default processing time unit.
- **Possible values:**
  - **Hours** — Hours
  - **Days** — Days
  - **Weeks** — Weeks

### ExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Unique code, reference, or identifier for the delivery estimation configuration record used by external systems. Can be the name of the web store or sales channel associated with the configuration to ensure a unique ID within the organization.

For example, `DefaultWebstore123`.

### FridayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### IsEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the given delivery estimation configuration is active.

The default value is `false`.
- **Default value:** false

### LastSyncedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** User ID of who performed the last sync for this delivery estimation configuration.

This is a relationship field.
- **Relationship name:** LastSyncedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### LastSyncedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Date the delivery estimation configuration was last synced.

### LastSyncedMessage

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 62.0
- **Description:** Message that occurred during the last sync.

### LocationGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Represents a group of Omnichannel Inventory locations.

This is a relationship field.
- **Relationship name:** LocationGroup
- **Relationship type:** relationship
- **Refers to:** [LocationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationgroup.html)

### MondayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the delivery estimation setup configuration.

### ProcessingTimeSpecId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** ProcessingTimeSpec
- **Relationship type:** relationship
- **Refers to:** FulfmtRoutgSpec

### RoutingCriteriaGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** RoutingCriteriaGroup
- **Relationship type:** relationship
- **Refers to:** [FulfmtRoutgCriteriaGrp](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrp.html)

### RoutingType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Determines an order's route and calculates delivery estimations.

The default value is `None`.
- **Possible values:**
  - **DRE** — DRE
  - **None** — None (default)
  - **Standard** — Standard
- **Default value:** None

### SaturdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ServiceRegion

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** An org's commerce delivery service provisioning region (North America, Europe, or Asia) that's set when Delivery Estimation is enabled in the Order Management app. It can't be changed. If the field is empty, provisioning hasn't occurred yet.

### SundayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### SyncStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** Sync status of the delivery estimation setup configuration.

The default value is `NONE`.
- **Possible values:**
  - **Deleting** — Deleting
  - **Deprovisioned** — Deprovisioned
  - **Error** — Error
  - **None** — None
  - **Synced** — Synced
  - **Syncing** — Syncing

### ThursdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### TuesdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### WednesdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DeliveryEstimationSetupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DeliveryEstimationSetupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

