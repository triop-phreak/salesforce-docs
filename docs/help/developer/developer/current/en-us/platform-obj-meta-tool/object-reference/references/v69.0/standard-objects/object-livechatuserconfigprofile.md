---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2389f256c08c45f474bad7e24a40a1de15390ba3c3062027482138f05582da73
title: LiveChatUserConfigProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-livechatuserconfigprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatuserconfigprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05d20f013fdb75a9e0c773d7693359693acc27922c4f843f3c92506f8c0019e0
products:
  - Salesforce Platform
---
# LiveChatUserConfigProfile

Represents a join between LiveChatUserConfig and Profile.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `delete()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.

## Fields

### LiveChatUserConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The record ID of the agent configuration
- **Relationship name:** LiveChatUserConfig
- **Relationship type:** masterdetail
- **Refers to:** [LiveChatUserConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatuserconfig.html)

### ProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The record ID of the profile
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

## Usage

Use this object to assign specific agent configurations to specific user profiles.

