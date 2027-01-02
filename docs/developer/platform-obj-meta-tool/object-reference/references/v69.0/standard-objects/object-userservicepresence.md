---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b44b7e734f1e539b40423e9fc2130803093f27edf4cc8d894edac3ad3614109e
title: UserServicePresence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userservicepresence.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userservicepresence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2340b12869cb0d0b780aad00d820cf202395b1c3afbf735a668413280fee4127
products:
  - Salesforce Platform
---
# UserServicePresence

Represents a presence user’s real-time presence status.

## Version

Introduced in API version 30.0.

## Supported Calls

`delete()`, `query()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.

## Fields

### AtCapacityDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** The duration that the user is at full capacity. This field is updated when the agent’s capacity changes, such as when the agent is assigned, declines, or closes a work item.

### AverageCapacity

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** The user’s average capacity. This field is updated when the agent’s capacity changes, such as when the agent is assigned, declines, or closes a work item.

### ConfiguredCapacity

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** The user’s total configured primary capacity.

### ConfiguredInterruptCapacity

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The user’s total configured interruptible capacity. Available in version 57.0 and later when the Interruptible Capacity feature is enabled.

### IdleDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** The duration that the user is idle. This field is updated when the agent’s capacity changes, such as when the agent is assigned, declines, or closes a work item.

### IsAway

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 34.0
- **Description:** Indicates whether the user’s status is `Away`.

The default value is `false`.
- **Default value:** false

### IsCurrentState

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 34.0
- **Description:** Indicates whether a presence status is the user’s current state. If `true`, the agent is in that presence status.

The default value is `false`.
- **Default value:** false

### IsSlackOnlyUserStatus

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 58.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An automatically generated ID number that identifies the record.

### ServicePresenceStatusId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the presence status that’s associated with the presence user that’s specified by the `UserId`.
- **Relationship name:** ServicePresenceStatus
- **Relationship type:** relationship
- **Refers to:** [ServicePresenceStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicepresencestatus.html)

### StatusDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** The duration of the user service presence status. This field is set only when the current user service presence status ends, such as when the agent changes to another presence status or logs out.

This field is a calculated field: StatusEndDate - StatusStartDate.

### StatusEndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** The end date of the user service presence status. This field is set only when the current user service presence status ends, such as when the agent changes to another presence status or logs out.

### StatusStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** The start date of the user service presence status.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Omni-Channel user.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Apex triggers aren’t supported with `UserServicePresence`.

In API version 41.0 or later, `UserServicePresence` records can be deleted programmatically. The Customize Application permission is required.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserServicePresenceChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [UserServicePresenceOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [UserServicePresenceShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

