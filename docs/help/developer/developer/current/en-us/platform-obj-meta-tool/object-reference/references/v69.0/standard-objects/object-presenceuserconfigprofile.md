---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90ec5b5de333699982552f91948b1beeb3de1133f25022d4af4a4d64b0ef3903
title: PresenceUserConfigProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-presenceuserconfigprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presenceuserconfigprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96d02352a5e19376b9e8ede8e7ca057a853b88903fd4baaf589b8dbdf6fdf34f
products:
  - Salesforce Platform
---
# PresenceUserConfigProfile

Represents a configuration that determines the settings that are assigned to presence users who are assigned to a specific profile. User-level configurations override profile-level configurations.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `query()`, `update()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### PresenceUserConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** If an individual user is also assigned a presence configuration through the PresenceUserConfigProfile, this configuration will override that.
- **Relationship name:** PresenceUserConfig
- **Relationship type:** masterdetail
- **Refers to:** [PresenceUserConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presenceuserconfig.html)

### ProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the profile that’s associated with this presence configuration. A profile can be associated with only one presence configuration.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

