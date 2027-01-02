---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbe530e347ba770ecc76423115620fa4100648149f5effcc2c481f169880ff5d
title: ServiceChannelStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-servicechannelstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicechannelstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 224d4804a104d0f729e719535dcf2fc915baaa57a3fc8858ccb373aa5031b6d9
products:
  - Salesforce Platform
---
# ServiceChannelStatus

Represents the status that’s associated with a specific service channel.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `query()`, `update()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### ServiceChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the service channel.
- **Relationship name:** ServiceChannel
- **Relationship type:** masterdetail
- **Refers to:** [ServiceChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicechannel.html)

### ServicePresenceStatusId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the presence status that’s associated with the service channel that’s specified by the `ServicePresenceChannelId`.
- **Relationship name:** ServicePresenceStatus
- **Relationship type:** relationship
- **Refers to:** [ServicePresenceStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicepresencestatus.html)

