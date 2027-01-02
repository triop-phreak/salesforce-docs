---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fb060862af03df35a0edf79e6a572055f7e419c0020f3d84fec73906cd68550
title: ForecastingShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-forecastingshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9dbe22241704e880616a6176103ceba93b0cced5e1ebac3ad8b8617dcdb57b1
products:
  - Salesforce Platform
---
# ForecastingShare

Represents forecasts shared between a forecast manager and a user.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts or Allow Forecasting permission or delegated forecast manager status can access this object.

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Whether the user you’re sharing your forecasts with can view and adjust the forecasts or view only. This field is new since the pilot.

Picklist values:
- **Possible values:**
  - **ViewAndEdit** — ViewAndEdit
  - **ViewOnly** — ViewOnly

### RoleType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 45.0
- **Description:** The type of hierarchy associated with the forecast share.
- **Possible values:**
  - **R** — R — Role-based
  - **T** — T — Territory-based
  - **Y** — Y — Territory2-based

### SharedForecastManagerRoleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of either:

- The role of the manager whose forecasts you want to share.
- The territory whose forecasts you want to share.
- **Relationship name:** SharedForecastManagerRole
- **Relationship type:** polymorphic
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html), [UserRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userrole.html)

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the user with whom the forecast is shared.
- **Relationship name:** UserOrGroup
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object to let any stakeholder at your company view and adjust forecast managers’ forecasts.

