---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26b8a036fee79d4354fad68c3f35c0c93d187639d825096382e1b989a807a937
title: PendingServiceRoutingInteractionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pendingserviceroutinginteractioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pendingserviceroutinginteractioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a720c829baa13b4087faad067d2f57ba4116c59a9c1d03509c38b6c4263b9066
products:
  - Salesforce Platform
---
# PendingServiceRoutingInteractionInfo

Represents PendingServiceRouting interaction information that’s used when work is routed to an agent. For a screen pop, it specifies which records to open when work is routed to an agent from a specific channel. PendingServiceRoutingInteractionInfo is read-only.

## Version

Introduced in API version 53.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled. To view this object, you must have the “Manage Flow” user permission.

## Fields

### IsFocused

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this record shows on the agent’s screen when multiple records open at the same time.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the PendingServiceRoutingInteractionInfo.

### PendingServiceRoutingId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the [PendingServiceRouting](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pendingservicerouting.md) from which the [AgentWork](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentwork.md) is created.

This is a relationship field.
- **Relationship name:** PendingServiceRouting
- **Relationship type:** relationship
- **Refers to:** [PendingServiceRouting](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pendingservicerouting.html)

### PrimaryRecordId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the object that’s routed to the agent through Omni-Channel.
- **Relationship name:** PrimaryRecord
- **Relationship type:** relationship

### TargetFlowName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The API name and namespace prefix, if any, of the screen flow to open when work is routed to the agent. This field and the `TargetFlowId` field can't be populated at the same time.

### TargetObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The record to open when work is routed to the agent. This field is required in API version 56.0 and earlier. In API version 57.0 and later, this field is optional and can’t be populated at the same time as the `TargetFlowName` field.
- **Relationship name:** TargetObject
- **Relationship type:** relationship

