---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d176eae423e612abb8a1fea93e9090ee67172520c402078c05d206ffa8601899
title: PresenceConfigDeclineReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-presenceconfigdeclinereason.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presenceconfigdeclinereason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d687662ada35ab0dfef064a61458614aee6d50e1d7036988befe55cd800d798f
products:
  - Salesforce Platform
---
# PresenceConfigDeclineReason

Represents the settings for a decline reason that a presence user provides when declining work.

## Version

Introduced in API version 37.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `update()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### PresenceDeclineReasonId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the [PresenceDeclineReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presencedeclinereason.md) record.
- **Relationship name:** PresenceDeclineReason
- **Relationship type:** relationship
- **Refers to:** [PresenceDeclineReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presencedeclinereason.html)

### PresenceUserConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the [PresenceUserConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presenceuserconfig.md) record where the decline reasons are added.
- **Relationship name:** PresenceUserConfig
- **Relationship type:** masterdetail
- **Refers to:** [PresenceUserConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presenceuserconfig.html)

