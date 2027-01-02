---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a325a537eda0996f6481479e4b168836a43cbbee994035dbd1bffb56b8736ec2
title: ServiceChannelStatusField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-servicechannelstatusfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicechannelstatusfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63230f3828088e95080f6076f58e3614da164bef865e5a3670d880f003912cd9
products:
  - Salesforce Platform
---
# ServiceChannelStatusField

Represents the values that you use to indicate completed and in-progress work item status for the status field in the Status-Based Capacity routing model.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) and Status-Based Capacity Model must be enabled.

## Fields

### ServiceChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the service channel.
- **Relationship name:** ServiceChannel
- **Relationship type:** masterdetail
- **Refers to:** [ServiceChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicechannel.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** For the field that you use to track work status, specifies whether the values are for completed or in-progress work.

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Specifies the values that you use to indicate completed and in-progress work status. Valid values are `Completed`, `InProgress`, and `Paused`.

